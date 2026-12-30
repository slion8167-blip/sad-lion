(() => {
  const FALLBACK_DATA = {
    profile: {
      brandName: 'Sad lion',
      brandRole: 'استوديو التصميم والصور',
      heroEyebrow: 'تصميم احترافي • تفاصيل فاخرة • تسليم سريع',
      heroTitle: 'تصاميم تحفظ اللحظة وتلفت الأنظار من أول نظرة',
      heroDesc:
        'أصمم صور أسماء ثلاثية الأبعاد، كروت تهاني للمناسبات الخاصة، وبوسترات سوشيال ميديا بأسلوب بصري دافئ ودقة عالية تليق باسمك أو مشروعك.',
      aboutTitle: 'لمسة فنية خاصة في كل تصميم',
      aboutBio:
        'أنا صاحب صفحة Sad lion، شغفي هو تحويل الأفكار البسيطة إلى صور وتصاميم دافئة تترك أثراً حقيقياً لدى المتلقي. أركز على جودة التفاصيل، تناسق الألوان، والالتزام بالمواعيد لضمان تجربة سلسة ونتيجة تفوق توقعاتك.',
      whatsapp: '201099068982',
      facebookUrl: 'https://www.facebook.com/share/1HJLnxMm1V/',
      featuredId: 'work-dania-2027',
    },
    categories: {
      dark: 'داكن فاخر',
      warm: 'دافئ كلاسيكي',
      special: 'إصدار عربي ومزدوج',
    },
    services: [
      {
        id: 'svc-names',
        title: 'تصاميم أسماء 3D',
        desc: 'تنفيذ الأسماء والحروف بأسلوب ثلاثي الأبعاد مع إضاءة ذهبية وإكسسوارات مخصصة تناسب البروفايل والهدايا.',
        selectValue: 'تصميم اسم 3D مخصص',
      },
      {
        id: 'svc-occasions',
        title: 'كروت تهاني ومناسبات',
        desc: 'تصاميم دافئة ومبتكرة لأعياد الميلاد، العام الجديد، رمضان، التخرج، والأفراح مع العبارات التي تختارها.',
        selectValue: 'كارت تهنئة أو مناسبة',
      },
      {
        id: 'svc-social',
        title: 'بوسترات وهوية سوشيال',
        desc: 'إعداد بوسترات إعلانية وأغلفة صفحات فيسبوك وإنستجرام بتناسق لوني يرفع من ثقة جمهورك ومبيعاتك.',
        selectValue: 'بوستر سوشيال ميديا',
      },
      {
        id: 'svc-retouch',
        title: 'تعديل ودمج صور احترافي',
        desc: 'ضبط الإضاءة والألوان، إزالة العناصر غير المرغوبة، ودمج الصور بشكل طبيعي وواقعي بدقة عالية.',
        selectValue: 'تعديل ودمج صور',
      },
    ],
    works: [
      {
        id: 'work-dania-2027',
        title: 'Dania 2027',
        category: 'dark',
        desc: 'عام جديد يحمل معه كل الخير والبهجة — تصميم ثلاثي الأبعاد مع تاج ذهبي وخلفية فحمية داكنة.',
        src: 'images/dania-2027.jpg',
      },
      {
        id: 'work-razan-2027',
        title: 'Razan 2027',
        category: 'dark',
        desc: 'أتمنى لكِ عاماً مليئاً بالحب والبهجة والتحقيق — خط مائل لامع بتفاصيل ذهبية فاخرة.',
        src: 'images/razan-2027.jpg',
      },
      {
        id: 'work-salma-2027',
        title: 'SALMA 2027',
        category: 'dark',
        desc: 'أتمنى لكِ عاماً مليئاً بالحب والسلام والنجاح — حروف ثلاثية الأبعاد مع تاج ملكي مرصع باللؤلؤ.',
        src: 'images/salma-2027.jpg',
      },
      {
        id: 'work-refq-2027',
        title: 'رفق 2027',
        category: 'special',
        desc: 'عام جديد مليء بالحب والسلام والرفق — تصميم عربي ثلاثي الأبعاد بتاج ذهبي وشخصية احتفالية.',
        src: 'images/refq-2027.jpg',
      },
      {
        id: 'work-waad-2027',
        title: 'WAAD • وعد 2027',
        category: 'special',
        desc: 'إصدار مزدوج بالعربية والإنجليزية — جعلها الله سنة خير وبركة وتحقيق للأمنيات.',
        src: 'images/waad-2027.jpg',
      },
      {
        id: 'work-salma-eltabakh-2027',
        title: 'SALMA ELTABAKH 2027',
        category: 'special',
        desc: 'تصميم باسم ثنائي كامل — عام جديد يحمل لكِ أجمل الأماني والمسرات.',
        src: 'images/salma-eltabakh-2027.jpg',
      },
      {
        id: 'work-manasik-2027',
        title: 'MANASIK 2027',
        category: 'warm',
        desc: 'عسى أن تكون سنة خير وبركة وتحقيق للأمنيات — خلفية دافئة متناسقة مع تاج ذهبي.',
        src: 'images/manasik-2027.jpg',
      },
      {
        id: 'work-masaajid-2027',
        title: 'MASAAJID 2027',
        category: 'warm',
        desc: 'جعلها الله سنة خير وبركة وتحقيق للأمنيات — تاج ملكي لؤلؤي ولمسات احتفالية ناعمة.',
        src: 'images/masaajid-2027.jpg',
      },
      {
        id: 'work-ikram-2027',
        title: 'IKRAM 2027',
        category: 'warm',
        desc: 'كل عام وأنتم بخير.. عام جديد مليء بالحب والسلام والخير بتفاصيل متلألئة.',
        src: 'images/ikram-2027.jpg',
      },
      {
        id: 'work-rafgha-2027',
        title: 'Rafgha 2027',
        category: 'warm',
        desc: 'عسى أن يكون عاماً يحمل معه الخير والسلام وتحقيق الأمنيات — خط انسيابي مع خلفية دافئة.',
        src: 'images/rafgha-2027.jpg',
      },
      {
        id: 'work-dania-classic-2027',
        title: 'Dania 2027 • كلاسيك',
        category: 'warm',
        desc: 'عام جديد مليء بالخير والمسرات، دمتم بكل حب وسعادة — نسخة ثانية بخلفية دافئة كلاسيكية.',
        src: 'images/dania-classic-2027.jpg',
      },
    ],
  };

  let siteData = structuredClone(FALLBACK_DATA);
  let activeFilter = 'all';
  let currentLightboxIndex = 0;
  let lastOrderText = '';

  const els = {
    galleryGrid: document.getElementById('gallery-grid'),
    filterBar: document.getElementById('filter-bar'),
    servicesGrid: document.getElementById('services-grid'),
    worksCount: document.getElementById('works-count'),
    menuToggle: document.getElementById('menu-toggle-btn'),
    mainNav: document.getElementById('main-nav'),
    year: document.getElementById('current-year'),
    toast: document.getElementById('toast'),
    heroImg: document.getElementById('hero-featured-img'),
    heroTitle: document.getElementById('hero-featured-title'),
    heroTrigger: document.getElementById('hero-featured-trigger'),
    // Lightbox
    lightboxModal: document.getElementById('lightbox-modal'),
    lightboxImg: document.getElementById('lightbox-img'),
    lightboxCat: document.getElementById('lightbox-cat'),
    lightboxTitle: document.getElementById('lightbox-title'),
    lightboxDesc: document.getElementById('lightbox-desc'),
    lightboxOrder: document.getElementById('lightbox-order-btn'),
    // Order
    orderForm: document.getElementById('order-form'),
    orderName: document.getElementById('order-name'),
    orderService: document.getElementById('order-service'),
    orderDetails: document.getElementById('order-details'),
    orderResult: document.getElementById('order-result'),
    orderPreview: document.getElementById('order-preview-text'),
    sendWaLink: document.getElementById('send-wa-link'),
  };

  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.add('show');
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => els.toast.classList.remove('show'), 2600);
  }

  function getFilteredWorks() {
    const works = Array.isArray(siteData.works) ? siteData.works : [];
    return activeFilter === 'all' ? works : works.filter((w) => w.category === activeFilter);
  }

  function applyProfile() {
    const p = { ...FALLBACK_DATA.profile, ...(siteData.profile || {}) };
    const map = {
      brandName: p.brandName,
      brandRole: p.brandRole,
      heroEyebrow: p.heroEyebrow,
      heroTitle: p.heroTitle,
      heroDesc: p.heroDesc,
      aboutTitle: p.aboutTitle,
      aboutBio: p.aboutBio,
    };

    Object.entries(map).forEach(([key, val]) => {
      document.querySelectorAll(`[data-bind="${key}"]`).forEach((el) => {
        if (val) el.textContent = val;
      });
    });

    document.title = `${p.brandName} | مصمم صور وتصاميم احترافية`;

    const cleanWa = String(p.whatsapp || '').replace(/[^\d]/g, '');
    const waDisplay = document.getElementById('about-wa-display');
    const waContact = document.getElementById('contact-wa-btn');
    const waLabel = document.getElementById('contact-wa-label');

    if (cleanWa) {
      const waLink = document.createElement('a');
      waLink.href = `https://wa.me/${cleanWa}`;
      waLink.target = '_blank';
      waLink.rel = 'noopener noreferrer';
      waLink.dir = 'ltr';
      waLink.textContent = `+${cleanWa}`;
      waDisplay.replaceChildren(waLink);
      waContact.href = `https://wa.me/${cleanWa}`;
      waContact.hidden = false;
      if (waLabel) {
        waLabel.textContent = 'تواصل عبر واتساب (';
        const span = document.createElement('span');
        span.dir = 'ltr';
        span.textContent = `+${cleanWa}`;
        waLabel.append(span, ')');
      }
    } else {
      waDisplay.textContent = 'غير مضاف حالياً';
      waContact.hidden = true;
    }

    const fbAbout = document.getElementById('about-fb-link');
    const fbContact = document.getElementById('contact-fb-btn');
    fbAbout.textContent = `صفحة ${p.brandName}`;
    if (p.facebookUrl) {
      fbAbout.href = p.facebookUrl;
      fbContact.href = p.facebookUrl;
      fbContact.hidden = false;
    } else {
      fbAbout.href = '#contact';
      fbContact.hidden = true;
    }

    // Featured hero work
    const works = Array.isArray(siteData.works) ? siteData.works : [];
    const featured = works.find((w) => w.id === p.featuredId) || works[0];
    if (featured) {
      els.heroImg.src = featured.src;
      els.heroImg.alt = featured.title;
      els.heroTitle.textContent = featured.title;
      els.heroTrigger.dataset.workId = featured.id;
    }
  }

  function renderFilters() {
    const categories = siteData.categories || FALLBACK_DATA.categories;
    const works = Array.isArray(siteData.works) ? siteData.works : [];
    els.filterBar.innerHTML = '';

    const entries = [['all', `الكل (${works.length})`], ...Object.entries(categories)];
    entries.forEach(([key, label]) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `filter-btn${activeFilter === key ? ' active' : ''}`;
      btn.dataset.filter = key;
      btn.id = `filter-${key}`;
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(activeFilter === key));
      btn.textContent = label;
      btn.addEventListener('click', () => {
        activeFilter = key;
        renderFilters();
        renderGallery();
      });
      els.filterBar.appendChild(btn);
    });
  }

  function renderGallery() {
    const works = Array.isArray(siteData.works) ? siteData.works : [];
    const categories = siteData.categories || FALLBACK_DATA.categories;
    const list = getFilteredWorks();
    els.worksCount.textContent = works.length;

    els.galleryGrid.innerHTML = '';
    if (!list.length) {
      const empty = document.createElement('p');
      empty.className = 'gallery-empty';
      empty.textContent = 'لا توجد أعمال في هذا التصنيف حالياً.';
      els.galleryGrid.appendChild(empty);
      return;
    }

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

      const body = document.createElement('div');
      body.className = 'work-body';

      const cat = document.createElement('span');
      cat.className = 'work-cat';
      cat.textContent = categories[work.category] || 'تصميم';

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

  function renderServices() {
    const services = Array.isArray(siteData.services) && siteData.services.length
      ? siteData.services
      : FALLBACK_DATA.services;

    els.servicesGrid.innerHTML = '';
    els.orderService.innerHTML = '';

    services.forEach((svc, i) => {
      const val = svc.selectValue || svc.title;
      const card = document.createElement('article');
      card.className = 'service-card';

      const idx = document.createElement('span');
      idx.className = 'service-index';
      idx.textContent = String(i + 1).padStart(2, '0');

      const h3 = document.createElement('h3');
      h3.textContent = svc.title;

      const p = document.createElement('p');
      p.textContent = svc.desc;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'service-link';
      btn.textContent = 'اطلب هذه الخدمة';
      btn.addEventListener('click', () => {
        els.orderService.value = val;
        document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
        els.orderName.focus();
      });

      card.append(idx, h3, p, btn);
      els.servicesGrid.appendChild(card);

      const opt = document.createElement('option');
      opt.value = val;
      opt.textContent = val;
      els.orderService.appendChild(opt);
    });

    const otherOpt = document.createElement('option');
    otherOpt.value = 'طلب خاص آخر';
    otherOpt.textContent = 'طلب خاص آخر';
    els.orderService.appendChild(otherOpt);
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
    const categories = siteData.categories || FALLBACK_DATA.categories;
    const list = getFilteredWorks();
    const item = list[currentLightboxIndex];
    if (!item) return;
    els.lightboxImg.src = item.src;
    els.lightboxImg.alt = item.title;
    els.lightboxCat.textContent = categories[item.category] || 'تصميم';
    els.lightboxTitle.textContent = item.title;
    els.lightboxDesc.textContent = item.desc || '';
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

  function renderAll() {
    applyProfile();
    renderFilters();
    renderGallery();
    renderServices();
  }

  async function loadLiveSiteData() {
    try {
      const res = await fetch(`site-data.json?v=${Date.now()}`, { cache: 'no-store' });
      if (!res.ok) return;
      const remote = await res.json();
      if (remote && typeof remote === 'object') {
        siteData = {
          profile: { ...FALLBACK_DATA.profile, ...(remote.profile || {}) },
          categories: remote.categories || FALLBACK_DATA.categories,
          services: Array.isArray(remote.services) ? remote.services : FALLBACK_DATA.services,
          works: Array.isArray(remote.works) ? remote.works : FALLBACK_DATA.works,
        };
        renderAll();
      }
    } catch {
      // Keep fallback data silently when opened locally via file://
    }
  }

  // Events
  els.heroTrigger.addEventListener('click', () => {
    const id = els.heroTrigger.dataset.workId || siteData.profile?.featuredId || siteData.works?.[0]?.id;
    activeFilter = 'all';
    renderFilters();
    renderGallery();
    if (id) openLightboxById(id);
  });
  els.heroTrigger.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      els.heroTrigger.click();
    }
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

  els.orderForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const p = siteData.profile || FALLBACK_DATA.profile;
    const name = els.orderName.value.trim();
    const service = els.orderService.value;
    const details = els.orderDetails.value.trim();
    lastOrderText = `مرحباً ${p.brandName}،\nأرغب في طلب تصميم جديد:\n- الاسم: ${name}\n- نوع الخدمة: ${service}\n- التفاصيل: ${details}`;
    els.orderPreview.textContent = lastOrderText;
    els.orderResult.hidden = false;

    const cleanWa = String(p.whatsapp || '').replace(/[^\d]/g, '');
    const encoded = encodeURIComponent(lastOrderText);
    els.sendWaLink.href = cleanWa ? `https://wa.me/${cleanWa}?text=${encoded}` : `https://wa.me/?text=${encoded}`;
    els.sendWaLink.textContent = cleanWa ? 'إرسال عبر واتساب' : 'مشاركة عبر واتساب';
    showToast('تم تجهيز رسالة الطلب');
  });

  document.getElementById('copy-order-btn').addEventListener('click', () => {
    if (!lastOrderText) return;
    navigator.clipboard?.writeText(lastOrderText).then(() => showToast('تم نسخ الرسالة بنجاح'));
  });

  document.getElementById('copy-page-info-btn').addEventListener('click', () => {
    const p = siteData.profile || FALLBACK_DATA.profile;
    const snippet = `طلب تصميم من ${p.brandName}\nالاسم:\nنوع التصميم:\nالعبارة أو التفاصيل:\nموعد التسليم المطلوب:`;
    navigator.clipboard?.writeText(snippet).then(() => showToast('تم نسخ نموذج الطلب السريع'));
  });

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

  els.lightboxModal.addEventListener('click', (e) => {
    if (e.target === els.lightboxModal) closeModal(els.lightboxModal);
  });

  document.addEventListener('keydown', (e) => {
    if (!els.lightboxModal.hidden) {
      if (e.key === 'Escape') closeModal(els.lightboxModal);
      if (e.key === 'ArrowRight') navigateLightbox(-1);
      if (e.key === 'ArrowLeft') navigateLightbox(1);
    }
  });

  els.year.textContent = new Date().getFullYear();
  renderAll();
  loadLiveSiteData();
})();
