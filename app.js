(function () {
  const el = window.DomUtils.el;
  const clear = window.DomUtils.clear;
  const t = window.I18n.t;

  // 各云厂商官方品牌 SVG logo（不含 fill，运行时统一注入 currentColor）
  const PROVIDER_LOGOS = {
    aws: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.763 10.036c0 .296.032.535.088.71.064.176.144.368.256.576.04.063.056.127.056.183 0 .08-.048.16-.152.24l-.503.335a.383.383 0 0 1-.208.072c-.08 0-.16-.04-.239-.112a2.47 2.47 0 0 1-.287-.375 6.18 6.18 0 0 1-.248-.471c-.622.734-1.405 1.101-2.347 1.101-.67 0-1.205-.191-1.596-.574-.391-.384-.59-.894-.59-1.533 0-.678.239-1.23.726-1.644.487-.415 1.133-.623 1.955-.623.272 0 .551.024.846.064.296.04.6.104.918.176v-.583c0-.607-.127-1.03-.375-1.277-.255-.248-.686-.367-1.3-.367-.28 0-.568.031-.863.103-.295.072-.583.16-.862.272a2.287 2.287 0 0 1-.28.104.488.488 0 0 1-.127.023c-.112 0-.168-.08-.168-.247v-.391c0-.128.016-.224.056-.28a.597.597 0 0 1 .224-.167c.279-.144.614-.264 1.005-.36a4.84 4.84 0 0 1 1.246-.151c.95 0 1.644.216 2.091.647.439.43.662 1.085.662 1.963v2.586zm-3.24 1.214c.263 0 .534-.048.822-.144.287-.096.543-.271.758-.51.128-.152.224-.32.272-.512.047-.191.08-.423.08-.694v-.335a6.66 6.66 0 0 0-.735-.136 6.02 6.02 0 0 0-.75-.048c-.535 0-.926.104-1.19.32-.263.215-.39.518-.39.917 0 .375.095.655.295.846.191.2.47.296.838.296zm6.41.862c-.144 0-.24-.024-.304-.08-.064-.048-.12-.16-.168-.311L7.586 5.55a1.398 1.398 0 0 1-.072-.32c0-.128.064-.2.191-.2h.783c.151 0 .255.025.31.08.065.048.113.16.16.312l1.342 5.284 1.245-5.284c.04-.16.088-.264.151-.312a.549.549 0 0 1 .32-.08h.638c.152 0 .256.025.32.08.063.048.12.16.151.312l1.261 5.348 1.381-5.348c.048-.16.104-.264.16-.312a.52.52 0 0 1 .311-.08h.743c.127 0 .2.065.2.2 0 .04-.009.08-.017.128a1.137 1.137 0 0 1-.056.2l-1.923 6.17c-.048.16-.104.263-.168.311a.51.51 0 0 1-.303.08h-.687c-.151 0-.255-.024-.32-.08-.063-.056-.119-.16-.15-.32l-1.238-5.148-1.23 5.14c-.04.16-.087.264-.15.32-.065.056-.177.08-.32.08zm10.256.215c-.415 0-.83-.048-1.229-.143-.399-.096-.71-.2-.918-.32-.128-.071-.215-.151-.247-.223a.563.563 0 0 1-.048-.224v-.407c0-.167.064-.247.183-.247.048 0 .096.008.144.024.048.016.12.048.2.08.271.12.566.215.878.279.319.064.63.096.95.096.502 0 .894-.088 1.165-.264a.86.86 0 0 0 .415-.758.777.777 0 0 0-.215-.559c-.144-.151-.416-.287-.807-.415l-1.157-.36c-.583-.183-1.014-.454-1.277-.813a1.902 1.902 0 0 1-.4-1.158c0-.335.073-.63.216-.886.144-.255.335-.479.575-.654.24-.184.51-.32.83-.415.32-.096.655-.136 1.006-.136.175 0 .359.008.535.032.183.024.35.056.518.088.16.04.312.08.455.127.144.048.256.096.336.144a.69.69 0 0 1 .24.2.43.43 0 0 1 .071.263v.375c0 .168-.064.256-.184.256a.83.83 0 0 1-.303-.096 3.652 3.652 0 0 0-1.532-.311c-.455 0-.815.071-1.062.223-.248.152-.375.383-.375.71 0 .224.08.416.24.567.159.152.454.304.877.44l1.134.358c.574.184.99.44 1.237.767.247.327.367.702.367 1.117 0 .343-.072.655-.207.926-.144.272-.336.511-.583.703-.248.2-.543.343-.886.447-.36.111-.734.167-1.142.167zM21.698 16.207c-2.626 1.94-6.442 2.969-9.722 2.969-4.598 0-8.74-1.7-11.87-4.526-.247-.223-.024-.527.272-.351 3.384 1.963 7.559 3.153 11.877 3.153 2.914 0 6.114-.607 9.06-1.852.439-.2.814.287.383.607zM22.792 14.961c-.336-.43-2.22-.207-3.074-.103-.255.032-.295-.192-.063-.36 1.5-1.053 3.967-.75 4.254-.399.287.36-.08 2.826-1.485 4.007-.215.184-.423.088-.327-.151.32-.79 1.03-2.57.695-2.994z"/></svg>',
    azure: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22.379 23.343a1.62 1.62 0 0 0 1.536-2.14v.002L17.35 1.76A1.62 1.62 0 0 0 15.816.657H8.184A1.62 1.62 0 0 0 6.65 1.76L.086 21.204a1.62 1.62 0 0 0 1.536 2.139h4.741a1.62 1.62 0 0 0 1.535-1.103l.977-2.892 4.947 3.675c.28.208.618.32.966.32m-3.084-12.531 3.624 10.739a.54.54 0 0 1-.51.713v-.001h-.03a.54.54 0 0 1-.322-.106l-9.287-6.9h4.853m6.313 7.006c.116-.326.13-.694.007-1.058L9.79 1.76a1.722 1.722 0 0 0-.007-.02h6.034a.54.54 0 0 1 .512.366l6.562 19.445a.54.54 0 0 1-.338.684"/></svg>',
    gcp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.19 2.38a9.344 9.344 0 0 0-9.234 6.893c.053-.02-.055.013 0 0-3.875 2.551-3.922 8.11-.247 10.941l.006-.007-.007.03a6.717 6.717 0 0 0 4.077 1.356h5.173l.03.03h5.192c6.687.053 9.376-8.605 3.835-12.35a9.365 9.365 0 0 0-2.821-4.552l-.043.043.006-.05A9.344 9.344 0 0 0 12.19 2.38zm-.358 4.146c1.244-.04 2.518.368 3.486 1.15a5.186 5.186 0 0 1 1.862 4.078v.518c3.53-.07 3.53 5.262 0 5.193h-5.193l-.008.009v-.04H6.785a2.59 2.59 0 0 1-1.067-.23h.001a2.597 2.597 0 1 1 3.437-3.437l3.013-3.012A6.747 6.747 0 0 0 8.11 8.24c.018-.01.04-.026.054-.023a5.186 5.186 0 0 1 3.67-1.69z"/></svg>',
    aliyun: '<svg viewBox="0 0 59.79 37.28" aria-hidden="true"><rect height="4.49" width="19.92" x="19.94" y="16.3"/><path d="M49.84,0H36.66l3.18,4.5,9.61,3a4.15,4.15,0,0,1,2.9,4V25.84h0a4.17,4.17,0,0,1-2.9,4l-9.61,2.94-3.18,4.5H49.84a9.94,9.94,0,0,0,9.95-10V10A10,10,0,0,0,49.84,0Z"/><path d="M10,0H23.14L20,4.5l-9.61,3a4.16,4.16,0,0,0-2.91,4V25.84h0a4.18,4.18,0,0,0,2.91,4L20,32.78l3.18,4.5H10a10,10,0,0,1-10-10V10A10,10,0,0,1,10,0Z"/></svg>',
    huawei: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.67 6.14S1.82 7.91 1.72 9.78v.35c.08 1.51 1.22 2.4 1.22 2.4 1.83 1.79 6.26 4.04 7.3 4.55 0 0 .06.03.1-.01l.02-.04v-.04C7.52 10.8 3.67 6.14 3.67 6.14zM9.65 18.6c-.02-.08-.1-.08-.1-.08l-7.38.26c.8 1.43 2.15 2.53 3.56 2.2.96-.25 3.16-1.78 3.88-2.3.06-.05.04-.09.04-.09zm.08-.78C6.49 15.63.21 12.28.21 12.28c-.15.46-.2.9-.21 1.3v.07c0 1.07.4 1.82.4 1.82.8 1.69 2.34 2.2 2.34 2.2.7.3 1.4.31 1.4.31.12.02 4.4 0 5.54 0 .05 0 .08-.05.08-.05v-.06c0-.03-.03-.05-.03-.05zM9.06 3.19a3.42 3.42 0 00-2.57 3.15v.41c.03.6.16 1.05.16 1.05.66 2.9 3.86 7.65 4.55 8.65.05.05.1.03.1.03a.1.1 0 00.06-.1c1.06-10.6-1.11-13.42-1.11-13.42-.32.02-1.19.23-1.19.23zm8.299 2.27s-.49-1.8-2.44-2.28c0 0-.57-.14-1.17-.22 0 0-2.18 2.81-1.12 13.43.01.07.06.08.06.08.07.03.1-.03.1-.03.72-1.03 3.9-5.76 4.55-8.64 0 0 .36-1.4.02-2.34zm-2.92 13.07s-.07 0-.09.05c0 0-.01.07.03.1.7.51 2.85 2 3.88 2.3 0 0 .16.05.43.06h.14c.69-.02 1.9-.37 3-2.26l-7.4-.25zm7.83-8.41c.14-2.06-1.94-3.97-1.94-3.98 0 0-3.85 4.66-6.67 10.8 0 0-.03.08.02.13l.04.01h.06c1.06-.53 5.46-2.77 7.28-4.54 0 0 1.15-.93 1.21-2.42zm1.52 2.14s-6.28 3.37-9.52 5.55c0 0-.05.04-.03.11 0 0 .03.06.07.06 1.16 0 5.56 0 5.67-.02 0 0 .57-.02 1.27-.29 0 0 1.56-.5 2.37-2.27 0 0 .73-1.45.17-3.14z"/></svg>',
    oracle: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16.412 4.412h-8.82a7.588 7.588 0 0 0-.008 15.176h8.828a7.588 7.588 0 0 0 0-15.176zm-.193 12.502H7.786a4.915 4.915 0 0 1 0-9.828h8.433a4.914 4.914 0 1 1 0 9.828z"/></svg>',
  };

  // 用 <template> 让浏览器按 HTML foreign-content 规则正确解析出带 SVG 命名空间的节点
  function parseLogoSvg(markup) {
    const template = document.createElement('template');
    template.innerHTML = markup.trim();
    const node = template.content.firstElementChild;
    if (node) {
      // 顶层显式声明 currentColor，子节点未设置 fill 时会继承此值
      node.setAttribute('fill', 'currentColor');
    }
    return node;
  }

  const PROVIDERS = [
    { id: 'aws', label: 'AWS EMR', dataKey: 'aws', view: window.AwsEmrView, logo: PROVIDER_LOGOS.aws },
    { id: 'azure', label: 'Azure HDInsight', dataKey: 'azure', view: window.AzureHdinsightView, logo: PROVIDER_LOGOS.azure },
    { id: 'gcp', label: 'GCP Dataproc', dataKey: 'gcp', view: window.GcpDataprocView, logo: PROVIDER_LOGOS.gcp },
    { id: 'aliyun', label: 'Alibaba Cloud EMR', dataKey: 'aliyun', view: window.AliyunEmrView, logo: PROVIDER_LOGOS.aliyun },
    { id: 'huawei', label: 'Huawei Cloud MRS', dataKey: 'huawei', view: window.HuaweiMrsView, logo: PROVIDER_LOGOS.huawei },
    { id: 'oracle', label: 'Oracle BDS', dataKey: 'oracle', view: window.OracleBdsView, logo: PROVIDER_LOGOS.oracle },
  ];

  function init() {
    const cloudData = window.CLOUD_DATA || {};
    const tabBar = document.getElementById('provider-tab-bar');
    const panel = document.getElementById('provider-panel');
    let currentProviderId = null;

    function selectProvider(providerId) {
      currentProviderId = providerId;
      Array.prototype.forEach.call(tabBar.children, function (btn) {
        btn.classList.toggle('active', btn.dataset.providerId === providerId);
      });
      const provider = PROVIDERS.filter(function (p) { return p.id === providerId; })[0];
      const data = cloudData[provider.dataKey];
      clear(panel);
      if (!data || !provider.view) {
        panel.appendChild(el('p', { class: 'coming-soon' }, [t('comingSoon')]));
        return;
      }
      provider.view.mount(panel, data);
    }

    PROVIDERS.forEach(function (provider) {
      const available = Boolean(cloudData[provider.dataKey]) && Boolean(provider.view);
      const btn = el('button', {
        class: available ? 'provider-tab-btn' : 'provider-tab-btn disabled',
        onclick: function () {
          if (!available) return;
          selectProvider(provider.id);
        },
      }, []);
      btn.dataset.providerId = provider.id;
      if (provider.logo) {
        const logoWrap = el('span', { class: 'provider-tab-logo' }, []);
        const svgNode = parseLogoSvg(provider.logo);
        if (svgNode) logoWrap.appendChild(svgNode);
        btn.appendChild(logoWrap);
      }
      btn.appendChild(el('span', { class: 'provider-tab-label' }, [provider.label]));
      tabBar.appendChild(btn);
    });

    const firstAvailable = PROVIDERS.filter(function (p) {
      return cloudData[p.dataKey] && p.view;
    })[0];
    if (firstAvailable) {
      selectProvider(firstAvailable.id);
    }

    // ---- 语言切换（与主题切换并排在头部）----
    setupLanguageToggle();

    // 语言变化时：更新标题/副标题等静态文案，并重渲染当前 provider 面板。
    window.I18n.onChange(function () {
      applyStaticText();
      if (currentProviderId) selectProvider(currentProviderId);
    });
    applyStaticText();
  }

  // 更新 HTML 模板里固有的静态文案（标题、副标题、主题切换 aria-label）。
  function applyStaticText() {
    document.title = t('docTitle');
    const title = document.getElementById('header-title');
    if (title) title.textContent = t('headerTitle');
    const subtitle = document.getElementById('header-subtitle');
    if (subtitle) subtitle.textContent = t('headerSubtitle');
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) themeToggle.setAttribute('aria-label', t('themeToggleAria'));
    const homeLink = document.getElementById('home-link');
    if (homeLink) {
      homeLink.setAttribute('aria-label', t('homeLinkAria'));
      homeLink.setAttribute('title', t('homeLinkAria')); // hover tooltip，双语
    }
  }

  function setupLanguageToggle() {
    const toggle = document.getElementById('lang-toggle');
    if (!toggle) return;
    function refreshLabel() {
      // 按钮文案固定显示“将要切换到”的另一种语言，便于用户一眼识别。
      toggle.textContent = window.I18n.getLang() === 'en' ? '中文' : 'EN';
      toggle.setAttribute('aria-label', t('langToggleAria'));
    }
    toggle.addEventListener('click', function () {
      window.I18n.toggle();
    });
    window.I18n.onChange(refreshLabel);
    refreshLabel();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
