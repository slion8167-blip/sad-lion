(() => {
  const REPO_OWNER = 'slion8167-blip';
  const REPO_NAME = 'sad-lion';
  const BRANCH = 'main';
  const DATA_PATH = 'site-data.json';
  const TOKEN_KEY = 'sad_lion_admin_token_v1';

  let token = '';
  let siteData = null;
  let dataSha = '';
  let pendingImageBase64 = '';
  let pendingPreviewUrl = '';

  const $ = (id) => document.getElementById(id);

  // UTF-8 safe base64 helpers
  function utf8ToBase64(str) {
    const bytes = new TextEncoder().encode(str);
    let binary = '';
    const chunkSize = 0x8000;
    for (let i = 0; i < bytes.length; i += chunkSize) {
      binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
    }
    return btoa(binary);
  }

  function base64ToUtf8(b64) {
    const clean = b64.replace(/\s+/g, '');
    const binary = atob(clean);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return new TextDecoder().decode(bytes);
  }

  function showToast(msg) {
    const t = $('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => t.classList.remove('show'), 4500);
  }

  function showStatusBanner(msg) {
    $('status-banner-text').textContent = msg;
    $('status-banner').hidden = false;
  }

  function getSavedToken() {
    return sessionStorage.getItem(TOKEN_KEY) || localStorage.getItem(TOKEN_KEY) || '';
  }

  function saveToken(val, remember) {
    sessionStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(TOKEN_KEY);
    if (remember) localStorage.setItem(TOKEN_KEY, val);
    else sessionStorage.setItem(TOKEN_KEY, val);
  }

  function clearToken() {
    token = '';
    sessionStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(TOKEN_KEY);
  }

  async function ghRequest(path, options = {}) {
    const res = await fetch(`https://api.github.com${path}`, {
      ...options,
      headers: {
        Accept: 'application/vnd.github+json',
        Authorization: `Bearer ${token}`,
        ...(options.body ? { 'Content-Type': 'application/json' } : {}),
        ...(options.headers || {}),
      },
    });
    if (!res.ok) {
      let detail = '';
      try {
        const err = await res.json();
        detail = err.message || '';
      } catch {
        // ignore
      }
      const error = new Error(detail || `HTTP ${res.status}`);
      error.status = res.status;
      throw error;
    }
    return res.status === 204 ? null : res.json();
  }

  async function verifyAndLogin(rawToken, remember) {
    token = rawToken.trim();
    const [user, repo] = await Promise.all([
      ghRequest('/user'),
      ghRequest(`/repos/${REPO_OWNER}/${REPO_NAME}`),
    ]);

    if (!repo.permissions || !repo.permissions.push) {
      throw new Error('هذا الرمز لا يملك صلاحية التعديل (Contents: Read and write) على مستودع sad-lion.');
    }

    saveToken(token, remember);
    const userLabel = $('dash-user-label');
    userLabel.textContent = 'مسجل دخول: ';
    const loginSpan = document.createElement('span');
    loginSpan.dir = 'ltr';
    loginSpan.style.display = 'inline-block';
    loginSpan.textContent = `@${user.login}`;
    userLabel.appendChild(loginSpan);
    await loadRemoteData();
    $('auth-screen').hidden = true;
    $('dashboard-screen').hidden = false;
  }

  function formatGhError(err) {
    if (err.status === 401) {
      return 'رمز الدخول غير صحيح أو منتهي الصلاحية.';
    }
    if (err.status === 403 || String(err.message || '').includes('Resource not accessible by personal access token')) {
      return 'رمز الدخول ينقصه صلاحية الكتابة. افتح إعدادات التوكن في GitHub وغيّر Contents إلى Read and write ثم اضغط Save changes.';
    }
    return err.message || 'حدث خطأ غير متوقع.';
  }

  async function loadRemoteData() {
    const file = await ghRequest(`/repos/${REPO_OWNER}/${REPO_NAME}/contents/${DATA_PATH}?ref=${BRANCH}&_=${Date.now()}`);
    dataSha = file.sha;
    siteData = JSON.parse(base64ToUtf8(file.content));
    renderAll();
  }

  async function saveRemoteData(message) {
    // Re-fetch sha right before write to prevent 409 conflicts
    const current = await ghRequest(`/repos/${REPO_OWNER}/${REPO_NAME}/contents/${DATA_PATH}?ref=${BRANCH}&_=${Date.now()}`);
    const payload = JSON.stringify(siteData, null, 2) + '\n';
    const updated = await ghRequest(`/repos/${REPO_OWNER}/${REPO_NAME}/contents/${DATA_PATH}`, {
      method: 'PUT',
      body: JSON.stringify({
        message,
        content: utf8ToBase64(payload),
        sha: current.sha,
        branch: BRANCH,
      }),
    });
    dataSha = updated.content.sha;
    showStatusBanner('تم الحفظ والنشر على GitHub! يظهر التحديث لكل زوار الموقع خلال 30–60 ثانية.');
  }

  async function compressImageToBase64(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('تعذرت قراءة الصورة'));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error('الملف المختار ليس صورة صالحة'));
        img.onload = () => {
          const maxSide = 1200;
          let { width, height } = img;
          if (width > maxSide || height > maxSide) {
            const scale = maxSide / Math.max(width, height);
            width = Math.round(width * scale);
            height = Math.round(height * scale);
          }
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);
          const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
          resolve({
            dataUrl,
            base64: dataUrl.split(',')[1],
          });
        };
        img.src = String(reader.result || '');
      };
      reader.readAsDataURL(file);
    });
  }

  function populateCategorySelects() {
    const cats = siteData.categories || {};
    [$('new-category'), $('edit-category')].forEach((sel) => {
      const prev = sel.value;
      sel.innerHTML = '';
      Object.entries(cats).forEach(([key, label]) => {
        const opt = document.createElement('option');
        opt.value = key;
        opt.textContent = label;
        sel.appendChild(opt);
      });
      if (prev && cats[prev]) sel.value = prev;
    });
  }

  function renderStats() {
    const works = siteData.works || [];
    $('stat-total').textContent = works.length;
    $('stat-dark').textContent = works.filter((w) => w.category === 'dark').length;
    $('stat-warm').textContent = works.filter((w) => w.category === 'warm').length;
    $('stat-special').textContent = works.filter((w) => w.category === 'special').length;
  }

  function renderWorks() {
    const grid = $('works-admin-grid');
    const cats = siteData.categories || {};
    const works = siteData.works || [];
    const featuredId = siteData.profile?.featuredId;
    grid.innerHTML = '';

    works.forEach((work, idx) => {
      const isFeatured = work.id === featuredId;
      const card = document.createElement('article');
      card.className = `admin-work-card${isFeatured ? ' is-featured' : ''}`;

      const thumb = document.createElement('div');
      thumb.className = 'admin-work-thumb';
      const img = document.createElement('img');
      img.src = `${work.src}?v=${Date.now()}`;
      img.alt = work.title;
      img.loading = 'lazy';
      thumb.appendChild(img);

      if (isFeatured) {
        const pill = document.createElement('span');
        pill.className = 'featured-pill';
        pill.textContent = 'رئيسي في الواجهة';
        thumb.appendChild(pill);
      }

      const body = document.createElement('div');
      body.className = 'admin-work-body';
      const cat = document.createElement('span');
      cat.className = 'admin-work-cat';
      cat.textContent = cats[work.category] || 'تصميم';
      const h3 = document.createElement('h3');
      h3.textContent = work.title;
      const p = document.createElement('p');
      p.textContent = work.desc || '';
      body.append(cat, h3, p);

      const actions = document.createElement('div');
      actions.className = 'admin-work-actions';

      const editBtn = document.createElement('button');
      editBtn.type = 'button';
      editBtn.className = 'btn btn-outline btn-sm';
      editBtn.textContent = 'تعديل';
      editBtn.addEventListener('click', () => openEditModal(work));

      const featBtn = document.createElement('button');
      featBtn.type = 'button';
      featBtn.className = 'btn btn-outline btn-sm';
      featBtn.textContent = isFeatured ? '★ مميز' : 'تثبيت رئيسي';
      featBtn.disabled = isFeatured;
      featBtn.addEventListener('click', async () => {
        try {
          featBtn.disabled = true;
          siteData.profile.featuredId = work.id;
          await saveRemoteData(`Set featured work: ${work.title}`);
          renderWorks();
          showToast('تم تعيين التصميم في الواجهة الرئيسية');
        } catch (err) {
          showToast(formatGhError(err));
          featBtn.disabled = false;
        }
      });

      const upBtn = document.createElement('button');
      upBtn.type = 'button';
      upBtn.className = 'btn btn-outline btn-sm';
      upBtn.textContent = 'نقل لأعلى';
      upBtn.disabled = idx === 0;
      upBtn.addEventListener('click', async () => {
        try {
          upBtn.disabled = true;
          const [moved] = siteData.works.splice(idx, 1);
          siteData.works.unshift(moved);
          await saveRemoteData(`Move work to top: ${work.title}`);
          renderWorks();
          showToast('تم نقل التصميم للأعلى');
        } catch (err) {
          showToast(formatGhError(err));
        }
      });

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'btn btn-danger btn-sm';
      delBtn.textContent = 'حذف';
      delBtn.addEventListener('click', () => handleDeleteWork(work, delBtn));

      actions.append(editBtn, featBtn, upBtn, delBtn);
      card.append(thumb, body, actions);
      grid.appendChild(card);
    });
  }

  async function handleDeleteWork(work, btn) {
    if (!confirm(`هل أنت متأكد من حذف «${work.title}» من الموقع العام؟`)) return;
    try {
      btn.disabled = true;
      btn.textContent = 'جارٍ الحذف...';
      siteData.works = siteData.works.filter((w) => w.id !== work.id);
      if (siteData.profile.featuredId === work.id) {
        siteData.profile.featuredId = siteData.works[0]?.id || '';
      }
      await saveRemoteData(`Delete work: ${work.title}`);

      // Best-effort remove image file from repo if inside images/
      if (work.src && work.src.startsWith('images/')) {
        try {
          const imgMeta = await ghRequest(`/repos/${REPO_OWNER}/${REPO_NAME}/contents/${work.src}?ref=${BRANCH}`);
          await ghRequest(`/repos/${REPO_OWNER}/${REPO_NAME}/contents/${work.src}`, {
            method: 'DELETE',
            body: JSON.stringify({
              message: `Remove image file: ${work.src}`,
              sha: imgMeta.sha,
              branch: BRANCH,
            }),
          });
        } catch {
          // Non-fatal if file was already removed or shared
        }
      }

      renderStats();
      renderWorks();
      showToast('تم حذف التصميم من الموقع');
    } catch (err) {
      showToast(formatGhError(err));
      btn.disabled = false;
      btn.textContent = 'حذف';
    }
  }

  function fillProfileForm() {
    const p = siteData.profile || {};
    $('dash-brand-name').textContent = p.brandName || 'Sad lion';
    $('p-brandName').value = p.brandName || '';
    $('p-brandRole').value = p.brandRole || '';
    $('p-heroEyebrow').value = p.heroEyebrow || '';
    $('p-heroTitle').value = p.heroTitle || '';
    $('p-heroDesc').value = p.heroDesc || '';
    $('p-aboutTitle').value = p.aboutTitle || '';
    $('p-aboutBio').value = p.aboutBio || '';
    $('p-whatsapp').value = p.whatsapp || '';
    $('p-facebookUrl').value = p.facebookUrl || '';
  }

  function renderServicesForm() {
    const list = $('services-admin-list');
    list.innerHTML = '';
    (siteData.services || []).forEach((svc, i) => {
      const box = document.createElement('div');
      box.className = 'service-edit-card';
      box.innerHTML = `
        <h3>الخدمة ${i + 1}</h3>
        <div class="field">
          <label>عنوان الخدمة</label>
          <input type="text" data-svc-idx="${i}" data-svc-field="title" required />
        </div>
        <div class="field">
          <label>وصف الخدمة</label>
          <textarea rows="2" data-svc-idx="${i}" data-svc-field="desc"></textarea>
        </div>
      `;
      box.querySelector('[data-svc-field="title"]').value = svc.title || '';
      box.querySelector('[data-svc-field="desc"]').value = svc.desc || '';
      list.appendChild(box);
    });
  }

  function renderAll() {
    populateCategorySelects();
    renderStats();
    renderWorks();
    fillProfileForm();
    renderServicesForm();
  }

  function openEditModal(work) {
    $('edit-id').value = work.id;
    $('edit-title').value = work.title || '';
    $('edit-category').value = work.category || 'dark';
    $('edit-desc').value = work.desc || '';
    $('edit-modal').hidden = false;
  }

  // Events: Login
  $('toggle-token-btn').addEventListener('click', () => {
    const input = $('token-input');
    const isPass = input.type === 'password';
    input.type = isPass ? 'text' : 'password';
    $('toggle-token-btn').textContent = isPass ? 'إخفاء' : 'إظهار';
  });

  $('login-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const errBox = $('login-error');
    const btn = $('login-submit-btn');
    errBox.hidden = true;
    const raw = $('token-input').value.trim();
    if (!raw) return;

    try {
      btn.disabled = true;
      btn.textContent = 'جارٍ التحقق...';
      await verifyAndLogin(raw, $('remember-me').checked);
      showToast('تم تسجيل الدخول بنجاح');
    } catch (err) {
      clearToken();
      errBox.textContent =
        err.status === 401
          ? 'رمز الدخول غير صحيح أو منتهي الصلاحية. تأكد من نسخه بشكل كامل.'
          : err.message || 'تعذّر تسجيل الدخول، حاول مرة أخرى.';
      errBox.hidden = false;
    } finally {
      btn.disabled = false;
      btn.textContent = 'تسجيل الدخول';
    }
  });

  $('logout-btn').addEventListener('click', () => {
    clearToken();
    $('token-input').value = '';
    $('dashboard-screen').hidden = true;
    $('auth-screen').hidden = false;
    $('status-banner').hidden = true;
    showToast('تم تسجيل الخروج');
  });

  $('refresh-btn').addEventListener('click', async () => {
    try {
      $('refresh-btn').disabled = true;
      await loadRemoteData();
      showToast('تم تحديث البيانات من GitHub');
    } catch (err) {
      showToast(formatGhError(err));
    } finally {
      $('refresh-btn').disabled = false;
    }
  });

  // Tabs
  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      document.querySelectorAll('.tab-btn').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      ['works', 'profile', 'services'].forEach((name) => {
        $(`panel-${name}`).hidden = name !== target;
      });
    });
  });

  // Upload
  $('upload-file').addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const compressed = await compressImageToBase64(file);
      pendingImageBase64 = compressed.base64;
      pendingPreviewUrl = compressed.dataUrl;
      $('upload-preview').src = pendingPreviewUrl;
      $('upload-preview').hidden = false;
      $('upload-placeholder').hidden = true;
    } catch (err) {
      showToast(err.message);
    }
  });

  $('upload-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!pendingImageBase64) {
      showToast('اختر صورة من جهازك أولاً');
      return;
    }
    const btn = $('upload-submit-btn');
    try {
      btn.disabled = true;
      btn.textContent = 'جارٍ رفع الصورة...';

      const stamp = Date.now();
      const imagePath = `images/design-${stamp}.jpg`;
      await ghRequest(`/repos/${REPO_OWNER}/${REPO_NAME}/contents/${imagePath}`, {
        method: 'PUT',
        body: JSON.stringify({
          message: `Upload new artwork: ${$('new-title').value.trim()}`,
          content: pendingImageBase64,
          branch: BRANCH,
        }),
      });

      const newWork = {
        id: `work-${stamp}`,
        title: $('new-title').value.trim(),
        category: $('new-category').value,
        desc: $('new-desc').value.trim() || 'تصميم احترافي عالي الدقة من تنفيذ Sad lion.',
        src: imagePath,
      };
      siteData.works.unshift(newWork);
      if ($('new-featured').checked) {
        siteData.profile.featuredId = newWork.id;
      }

      btn.textContent = 'جارٍ تحديث المعرض...';
      await saveRemoteData(`Add work to gallery: ${newWork.title}`);

      $('upload-form').reset();
      pendingImageBase64 = '';
      pendingPreviewUrl = '';
      $('upload-preview').hidden = true;
      $('upload-placeholder').hidden = false;
      renderStats();
      renderWorks();
      showToast('تم رفع ونشر التصميم بنجاح!');
    } catch (err) {
      showToast(formatGhError(err));
    } finally {
      btn.disabled = false;
      btn.textContent = 'رفع ونشر التصميم';
    }
  });

  // Edit Work Modal
  const closeEdit = () => ($('edit-modal').hidden = true);
  $('edit-close-btn').addEventListener('click', closeEdit);
  $('edit-cancel-btn').addEventListener('click', closeEdit);
  $('edit-modal').addEventListener('click', (e) => {
    if (e.target === $('edit-modal')) closeEdit();
  });

  $('edit-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = $('edit-id').value;
    const work = siteData.works.find((w) => w.id === id);
    if (!work) return;
    const btn = $('edit-save-btn');
    try {
      btn.disabled = true;
      btn.textContent = 'جارٍ الحفظ...';
      work.title = $('edit-title').value.trim();
      work.category = $('edit-category').value;
      work.desc = $('edit-desc').value.trim();
      await saveRemoteData(`Update work: ${work.title}`);
      closeEdit();
      renderStats();
      renderWorks();
      showToast('تم حفظ تعديلات التصميم');
    } catch (err) {
      showToast(formatGhError(err));
    } finally {
      btn.disabled = false;
      btn.textContent = 'حفظ التعديلات';
    }
  });

  // Save Profile
  $('profile-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = $('save-profile-btn');
    try {
      btn.disabled = true;
      btn.textContent = 'جارٍ الحفظ والنشر...';
      siteData.profile = {
        ...siteData.profile,
        brandName: $('p-brandName').value.trim(),
        brandRole: $('p-brandRole').value.trim(),
        heroEyebrow: $('p-heroEyebrow').value.trim(),
        heroTitle: $('p-heroTitle').value.trim(),
        heroDesc: $('p-heroDesc').value.trim(),
        aboutTitle: $('p-aboutTitle').value.trim(),
        aboutBio: $('p-aboutBio').value.trim(),
        whatsapp: $('p-whatsapp').value.replace(/[^\d]/g, ''),
        facebookUrl: $('p-facebookUrl').value.trim(),
      };
      await saveRemoteData('Update site profile and contact info');
      $('dash-brand-name').textContent = siteData.profile.brandName;
      showToast('تم حفظ ونشر بيانات الموقع');
    } catch (err) {
      showToast(formatGhError(err));
    } finally {
      btn.disabled = false;
      btn.textContent = 'حفظ ونشر بيانات الموقع';
    }
  });

  // Save Services
  $('services-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = $('save-services-btn');
    try {
      btn.disabled = true;
      btn.textContent = 'جارٍ الحفظ والنشر...';
      document.querySelectorAll('[data-svc-idx]').forEach((el) => {
        const i = Number(el.dataset.svcIdx);
        const field = el.dataset.svcField;
        if (siteData.services[i]) {
          siteData.services[i][field] = el.value.trim();
        }
      });
      await saveRemoteData('Update services descriptions');
      showToast('تم حفظ ونشر الخدمات');
    } catch (err) {
      showToast(formatGhError(err));
    } finally {
      btn.disabled = false;
      btn.textContent = 'حفظ ونشر الخدمات';
    }
  });

  // Auto-login if token exists in browser
  const existing = getSavedToken();
  if (existing) {
    verifyAndLogin(existing, Boolean(localStorage.getItem(TOKEN_KEY))).catch(() => {
      clearToken();
    });
  }
})();
