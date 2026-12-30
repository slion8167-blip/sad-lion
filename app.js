(() => {
  const STORAGE_WORKS = 'sad_lion_custom_works_v1';
  const STORAGE_PROFILE = 'sad_lion_profile_v1';

  const CATEGORY_LABELS = {
    all: 'الكل',
    dark: 'داكن فاخر',
    warm: 'دافئ كلاسيكي',
    special: 'إصدار عربي ومزدوج',
  };

  const DEFAULT_PROFILE = {
    brandName: 'Sad lion',
    brandRole: 'استوديو التصميم والصور',
    aboutBio:
      'أنا صاحب صفحة Sad lion، شغفي هو تحويل الأفكار البسيطة إلى صور وتصاميم دافئة تترك أثراً حقيقياً لدى المتلقي. أركز على جودة التفاصيل، تناسق الألوان، والالتزام بالمواعيد لضمان تجربة سلسة ونتيجة تفوق توقعاتك.',
    whatsapp: '201099068982',
    facebookUrl: 'https://www.facebook.com/share/1HJLnxMm1V/',
  };

  const BUILTIN_WORKS = [
    {
      id: 'work-dania-2027',
      title: 'Dania 2027',
      category: 'dark',
      desc: 'عام جديد يحمل معه كل الخير والبهجة — تصميم ثلاثي الأبعاد مع تاج ذهبي وخلفية فحمية داكنة.',
      src: 'images/dania-2027.jpg',
      source: 'real',
    },
    {
      id: 'work-razan-2027',
      title: 'Razan 2027',
      category: 'dark',
      desc: 'أتمنى لكِ عاماً مليئاً بالحب والبهجة والتحقيق — خط مائل لامع بتفاصيل ذهبية فاخرة.',
      src: 'images/razan-2027.jpg',
      source: 'real',
    },
    {
      id: 'work-salma-2027',
      title: 'SALMA 2027',
      category: 'dark',
      desc: 'أتمنى لكِ عاماً مليئاً بالحب والسلام والنجاح — حروف ثلاثية الأبعاد مع تاج ملكي مرصع باللؤلؤ.',
      src: 'images/salma-2027.jpg',
      source: 'real',
    },
    {
      id: 'work-refq-2027',
      title: 'رفق 2027',
      category: 'special',
      desc: 'عام جديد مليء بالحب والسلام والرفق — تصميم عربي ثلاثي الأبعاد بتاج ذهبي وشخصية احتفالية.',
      src: 'images/refq-2027.jpg',
      source: 'real',
    },
    {
      id: 'work-waad-2027',
      title: 'WAAD • وعد 2027',
      category: 'special',
      desc: 'إصدار مزدوج بالعربية والإنجليزية — جعلها الله سنة خير وبركة وتحقيق للأمنيات.',
      src: 'images/waad-2027.jpg',
      source: 'real',
    },
    {
      id: 'work-salma-eltabakh-2027',
      title: 'SALMA ELTABAKH 2027',
      category: 'special',
      desc: 'تصميم باسم ثنائي كامل — عام جديد يحمل لكِ أجمل الأماني والمسرات.',
      src: 'images/salma-eltabakh-2027.jpg',
      source: 'real',
    },
    {
      id: 'work-manasik-2027',
      title: 'MANASIK 2027',
      category: 'warm',
      desc: 'عسى أن تكون سنة خير وبركة وتحقيق للأمنيات — خلفية دافئة متناسقة مع تاج ذهبي.',
      src: 'images/manasik-2027.jpg',
      source: 'real',
    },
    {
      id: 'work-masaajid-2027',
      title: 'MASAAJID 2027',
      category: 'warm',
      desc: 'جعلها الله سنة خير وبركة وتحقيق للأمنيات — تاج ملكي لؤلؤي ولمسات احتفالية ناعمة.',
      src: 'images/masaajid-2027.jpg',
      source: 'real',
    },
    {
      id: 'work-ikram-2027',
      title: 'IKRAM 2027',
      category: 'warm',
      desc: 'كل عام وأنتم بخير.. عام جديد مليء بالحب والسلام والخير بتفاصيل متلألئة.',
      src: 'images/ikram-2027.jpg',
      source: 'real',
    },
    {
      id: 'work-rafgha-2027',
      title: 'Rafgha 2027',
      category: 'warm',
      desc: 'عسى أن يكون عاماً يحمل معه الخير والسلام وتحقيق الأمنيات — خط انسيابي مع خلفية دافئة.',
      src: 'images/rafgha-2027.jpg',
      source: 'real',
    },
    {
      id: 'work-dania-classic-2027',
      title: 'Dania 2027 • كلاسيك',
      category: 'warm',
      desc: 'عام جديد مليء بالخير والمسرات، دمتم بكل حب وسعادة — نسخة ثانية بخلفية دافئة كلاسيكية.',
      src: 'images/dania-classic-2027.jpg',
      source: 'real',
    },
  ];

  let profile = loadProfile();
  let customWorks = loadCustomWorks();
  let activeFilter = 'all';
  let currentLightboxIndex = 0;
  let pendingUploadDataUrl = '';
  let lastOrderText = '';

  const els = {
    galleryGrid: document.getElementById('gallery-grid'),
    worksCount: document.getElementById('works-count'),
    filterBtns: document.querySelectorAll('.filter-btn'),
    menuToggle: document.getElementById('menu-toggle-btn'),
    mainNav: document.getElementById('main-nav'),
    year: document.getElementById('current-year'),
    toast: document.getElementById('toast'),
    // Lightbox
    lightboxModal: document.getElementById('lightbox-modal'),
    lightboxImg: document.getElementById('lightbox-img'),
    lightboxCat: document.getElementById('lightbox-cat'),
    lightboxTitle: document.getElementById('lightbox-title'),
    lightboxDesc: document.getElementById('lightbox-desc'),
    lightboxDelete: document.getElementById('lightbox-delete-btn'),
    lightboxOrder: document.getElementById('lightbox-order-btn'),
    // Upload
    uploadModal: document.getElementById('upload-modal'),
    uploadForm: document.getElementById('upload-form'),
    uploadInput: document.getElementById('upload-file-input'),
    uploadPreview: document.getElementById('upload-preview-img'),
    uploadPlaceholder: document.getElementById('upload-placeholder'),
    // Settings
    settingsModal: document.getElementById('settings-modal'),
    settingsForm: document.getElementById('settings-form'),
    setBrand: document.getElementById('set-brand'),
    setRole: document.getElementById('set-role'),
    setBio: document.getElementById('set-bio'),
    setWhatsapp: document.getElementById('set-whatsapp'),
    setFacebook: document.getElementById('set-facebook'),
    // Order
    orderForm: document.getElementById('order-form'),
    orderName: document.getElementById('order-name'),
    orderService: document.getElementById('order-service'),
    orderDetails: document.getElementById('order-details'),
    orderResult: document.getElementById('order-result'),
    orderPreview: document.getElementById('order-preview-text'),
    sendWaLink: document.getElementById('send-wa-link'),
  };

  function loadProfile() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_PROFILE) || 'null');
      return saved
        ? {
            ...DEFAULT_PROFILE,
            ...saved,
            whatsapp: saved.whatsapp || DEFAULT_PROFILE.whatsapp,
            facebookUrl: saved.facebookUrl || DEFAULT_PROFILE.facebookUrl,
          }
        : { ...DEFAULT_PROFILE };
    } catch {
      return { ...DEFAULT_PROFILE };
    }
  }

  function loadCustomWorks() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_WORKS) || '[]');
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  }

  function getAllWorks() {
    return [...customWorks, ...BUILTIN_WORKS];
  }

  function getFilteredWorks() {
    const all = getAllWorks();
    return activeFilter === 'all' ? all : all.filter((w) => w.category === activeFilter);
  }

  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.add('show');
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => els.toast.classList.remove('show'), 2600);
  }

  function applyProfile() {
    document.querySelectorAll('[data-bind="brandName"]').forEach((el) => {
      el.textContent = profile.brandName;
    });
    document.querySelectorAll('[data-bind="brandRole"]').forEach((el) => {
      el.textContent = profile.brandRole;
    });
    document.querySelectorAll('[data-bind="aboutBio"]').forEach((el) => {
      el.textContent = profile.aboutBio;
    });
    document.title = `${profile.brandName} | مصمم صور وتصاميم احترافية`;

    const waDisplay = document.getElementById('about-wa-display');
    if (profile.whatsapp) {
      const cleanWa = profile.whatsapp.replace(/^\+/, '');
      waDisplay.innerHTML = `<a href="https://wa.me/${cleanWa}" target="_blank" rel="noopener noreferrer" dir="ltr">+${cleanWa}</a>`;
    } else {
      waDisplay.textContent = 'أضف رقمك من الإعدادات';
    }
    const waContact = document.getElementById('contact-wa-btn');
    if (waContact) {
      waContact.href = profile.whatsapp ? `https://wa.me/${profile.whatsapp.replace(/^\+/, '')}` : '#contact';
    }

    const fbAbout = document.getElementById('about-fb-link');
    const fbContact = document.getElementById('contact-fb-btn');
    fbAbout.textContent = `صفحة ${profile.brandName}`;
    if (profile.facebookUrl) {
      fbAbout.href = profile.facebookUrl;
      fbContact.href = profile.facebookUrl;
    } else {
      fbAbout.href = '#contact';
      fbContact.href = '#contact';
    }
  }

  function renderGallery() {
    const all = getAllWorks();
    const list = getFilteredWorks();
    els.worksCount.textContent = all.length;

    els.galleryGrid.innerHTML = '';
    list.forEach((work) => {
      const card = document.createElement('article');
      card.className = 'work-card';
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', `عرض ${work.title}`);

      const thumb = document.createElement('div');
      thumb.className = 'work-thumb';

      const img = document.createElement('img');
      img.src = work.src;
      img.alt = work.title;
      img.loading = 'lazy';
      thumb.appendChild(img);

      if (work.isCustom && work.badge) {
        const badge = document.createElement('span');
        badge.className = 'work-badge real';
        badge.textContent = work.badge;
        thumb.appendChild(badge);
      }

      const body = document.createElement('div');
      body.className = 'work-body';

      const cat = document.createElement('span');
      cat.className = 'work-cat';
      cat.textContent = CATEGORY_LABELS[work.category] || 'تصميم';

      const title = document.createElement('h3');
      title.className = 'work-title';
      title.textContent = work.title;

      const desc = document.createElement('p');
      desc.className = 'work-desc';
      desc.textContent = work.desc || 'تصميم احترافي عالي الدقة.';

      body.append(cat, title, desc);
      card.append(thumb, body);

      const openHandler = () => openLightboxById(work.id);
      card.addEventListener('click', openHandler);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openHandler();
        }
      });

      els.galleryGrid.appendChild(card);
    });
  }

  function openLightboxById(id) {
    const list = getFilteredWorks();
    const idx = list.findIndex((item) => item.id === id);
    if (idx === -1) return;
    currentLightboxIndex = idx;
    updateLightbox();
    els.lightboxModal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function updateLightbox() {
    const list = getFilteredWorks();
    const item = list[currentLightboxIndex];
    if (!item) return;
    els.lightboxImg.src = item.src;
    els.lightboxImg.alt = item.title;
    els.lightboxCat.textContent = CATEGORY_LABELS[item.category] || 'تصميم';
    els.lightboxTitle.textContent = item.title;
    els.lightboxDesc.textContent = item.desc || '';
    els.lightboxDelete.hidden = !item.isCustom;
    els.lightboxDelete.dataset.workId = item.id;
  }

  function closeModal(modal) {
    modal.hidden = true;
    document.body.style.overflow = '';
  }

  function navigateLightbox(dir) {
    const list = getFilteredWorks();
    if (!list.length) return;
    currentLightboxIndex = (currentLightboxIndex + dir + list.length) % list.length;
    updateLightbox();
  }

  // Events
  els.filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter;
      els.filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      renderGallery();
    });
  });

  document.getElementById('hero-featured-trigger').addEventListener('click', () => {
    activeFilter = 'all';
    els.filterBtns.forEach((b) => {
      const isAll = b.dataset.filter === 'all';
      b.classList.toggle('active', isAll);
      b.setAttribute('aria-selected', String(isAll));
    });
    renderGallery();
    openLightboxById('work-dania-2027');
  });

  document.getElementById('lightbox-close-btn').addEventListener('click', () => closeModal(els.lightboxModal));
  document.getElementById('lightbox-prev-btn').addEventListener('click', () => navigateLightbox(-1));
  document.getElementById('lightbox-next-btn').addEventListener('click', () => navigateLightbox(1));

  els.lightboxOrder.addEventListener('click', () => {
    const title = els.lightboxTitle.textContent;
    closeModal(els.lightboxModal);
    els.orderDetails.value = `أرغب في تصميم مشابه لـ: ${title}\nالاسم / العبارة المطلوبة: `;
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    els.orderName.focus();
  });

  els.lightboxDelete.addEventListener('click', () => {
    const id = els.lightboxDelete.dataset.workId;
    customWorks = customWorks.filter((w) => w.id !== id);
    localStorage.setItem(STORAGE_WORKS, JSON.stringify(customWorks));
    closeModal(els.lightboxModal);
    renderGallery();
    showToast('تم حذف الصورة من المعرض');
  });

  // Upload
  document.getElementById('open-upload-btn').addEventListener('click', () => {
    els.uploadModal.hidden = false;
    document.body.style.overflow = 'hidden';
  });
  document.getElementById('upload-close-btn').addEventListener('click', () => closeModal(els.uploadModal));

  els.uploadInput.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      pendingUploadDataUrl = String(reader.result || '');
      els.uploadPreview.src = pendingUploadDataUrl;
      els.uploadPreview.hidden = false;
      els.uploadPlaceholder.hidden = true;
    };
    reader.readAsDataURL(file);
  });

  els.uploadForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!pendingUploadDataUrl) {
      showToast('من فضلك اختر صورة أولاً');
      return;
    }
    const newWork = {
      id: `custom-${Date.now()}`,
      title: document.getElementById('upload-title').value.trim(),
      category: document.getElementById('upload-category').value,
      desc: document.getElementById('upload-desc').value.trim() || 'تصميم مضاف إلى المعرض.',
      src: pendingUploadDataUrl,
      isCustom: true,
      badge: 'أضفته للتو',
    };
    customWorks.unshift(newWork);
    try {
      localStorage.setItem(STORAGE_WORKS, JSON.stringify(customWorks));
    } catch {
      showToast('حجم الصورة كبير جداً للحفظ الدائم، ستظهر في الجلسة الحالية فقط');
    }
    els.uploadForm.reset();
    pendingUploadDataUrl = '';
    els.uploadPreview.hidden = true;
    els.uploadPlaceholder.hidden = false;
    closeModal(els.uploadModal);
    renderGallery();
    showToast('تمت إضافة تصميمك بنجاح');
  });

  // Settings
  function openSettings() {
    els.setBrand.value = profile.brandName;
    els.setRole.value = profile.brandRole;
    els.setBio.value = profile.aboutBio;
    els.setWhatsapp.value = profile.whatsapp;
    els.setFacebook.value = profile.facebookUrl;
    els.settingsModal.hidden = false;
    document.body.style.overflow = 'hidden';
  }
  document.getElementById('open-settings-btn').addEventListener('click', openSettings);
  document.getElementById('about-edit-btn').addEventListener('click', openSettings);
  document.getElementById('settings-close-btn').addEventListener('click', () => closeModal(els.settingsModal));

  els.settingsForm.addEventListener('submit', (e) => {
    e.preventDefault();
    profile = {
      brandName: els.setBrand.value.trim() || DEFAULT_PROFILE.brandName,
      brandRole: els.setRole.value.trim() || DEFAULT_PROFILE.brandRole,
      aboutBio: els.setBio.value.trim() || DEFAULT_PROFILE.aboutBio,
      whatsapp: els.setWhatsapp.value.replace(/[^\d]/g, ''),
      facebookUrl: els.setFacebook.value.trim(),
    };
    localStorage.setItem(STORAGE_PROFILE, JSON.stringify(profile));
    applyProfile();
    closeModal(els.settingsModal);
    showToast('تم حفظ بيانات موقعك');
  });

  document.getElementById('settings-reset-btn').addEventListener('click', () => {
    profile = { ...DEFAULT_PROFILE };
    localStorage.removeItem(STORAGE_PROFILE);
    applyProfile();
    closeModal(els.settingsModal);
    showToast('تمت استعادة البيانات الافتراضية');
  });

  // Service shortcuts
  document.querySelectorAll('[data-select-service]').forEach((btn) => {
    btn.addEventListener('click', () => {
      els.orderService.value = btn.dataset.selectService;
      document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
      els.orderName.focus();
    });
  });

  // Order form
  els.orderForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = els.orderName.value.trim();
    const service = els.orderService.value;
    const details = els.orderDetails.value.trim();
    lastOrderText = `مرحباً ${profile.brandName}،\nأرغب في طلب تصميم جديد:\n- الاسم: ${name}\n- نوع الخدمة: ${service}\n- التفاصيل: ${details}`;
    els.orderPreview.textContent = lastOrderText;
    els.orderResult.hidden = false;

    const encoded = encodeURIComponent(lastOrderText);
    if (profile.whatsapp) {
      els.sendWaLink.href = `https://wa.me/${profile.whatsapp}?text=${encoded}`;
      els.sendWaLink.textContent = 'إرسال عبر واتساب';
    } else {
      els.sendWaLink.href = `https://wa.me/?text=${encoded}`;
      els.sendWaLink.textContent = 'مشاركة عبر واتساب';
    }
    showToast('تم تجهيز رسالة الطلب');
  });

  document.getElementById('copy-order-btn').addEventListener('click', () => {
    if (!lastOrderText) return;
    navigator.clipboard?.writeText(lastOrderText).then(() => showToast('تم نسخ الرسالة بنجاح'));
  });

  document.getElementById('copy-page-info-btn').addEventListener('click', () => {
    const snippet = `طلب تصميم من ${profile.brandName}\nالاسم:\nنوع التصميم:\nالعبارة أو التفاصيل:\nموعد التسليم المطلوب:`;
    navigator.clipboard?.writeText(snippet).then(() => showToast('تم نسخ نموذج الطلب السريع'));
  });

  // Mobile nav
  els.menuToggle.addEventListener('click', () => {
    const isOpen = els.mainNav.classList.toggle('open');
    els.menuToggle.setAttribute('aria-expanded', String(isOpen));
  });
  els.mainNav.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      els.mainNav.classList.remove('open');
      els.menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // Backdrop click + keyboard close
  [els.lightboxModal, els.uploadModal, els.settingsModal].forEach((modal) => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal(modal);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (!els.lightboxModal.hidden) {
      if (e.key === 'Escape') closeModal(els.lightboxModal);
      if (e.key === 'ArrowRight') navigateLightbox(-1);
      if (e.key === 'ArrowLeft') navigateLightbox(1);
    } else if (e.key === 'Escape') {
      if (!els.uploadModal.hidden) closeModal(els.uploadModal);
      if (!els.settingsModal.hidden) closeModal(els.settingsModal);
    }
  });

  els.year.textContent = new Date().getFullYear();
  applyProfile();
  renderGallery();
})();
