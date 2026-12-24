(() => {
  const lang = (document.documentElement.lang || 'en').toLowerCase().split('-')[0];
  const homeLabels = { en: 'Home', fr: 'Accueil', ar: 'الرئيسية', ja: 'ホーム' };
  const homeTargets = { en: '/', fr: '/fr.html', ar: '/ar.html', ja: '/ja.html' };
  const makeMark = () => {
    const image = document.createElement('img');
    image.src = '/signature-b-blue.png';
    image.alt = '';
    image.setAttribute('aria-hidden', 'true');
    image.decoding = 'async';
    return image;
  };

  const nav = document.querySelector('.top-navigation');
  if (nav && !nav.querySelector('.site-brand-mark')) {
    const link = document.createElement('a');
    link.className = 'site-brand-mark';
    link.href = homeTargets[lang] || '/';
    link.setAttribute('aria-label', homeLabels[lang] || homeLabels.en);
    link.append(makeMark());
    nav.append(link);
  }

  const brand = document.querySelector('.masthead .brand');
  const portrait = brand && brand.querySelector('.author-portrait');
  if (brand && portrait) {
    const mark = makeMark();
    mark.className = 'author-signature';
    mark.width = 88;
    mark.height = 88;
    mark.style.cssText = 'width:88px;height:88px;object-fit:contain;border-radius:0;display:block;margin:0';
    portrait.replaceWith(mark);
    const staticBrand = document.createElement('div');
    staticBrand.className = brand.className;
    staticBrand.replaceChildren(...brand.childNodes);
    brand.replaceWith(staticBrand);
  }

  if (!document.getElementById('site-brandmark-style')) {
    const style = document.createElement('style');
    style.id = 'site-brandmark-style';
    style.textContent = `
      .top-navigation .site-brand-mark{display:inline-flex;flex:0 0 auto;align-items:center;justify-content:center;margin-inline-start:auto;padding:0 8px;line-height:1}
      .top-navigation .site-brand-mark img{display:block;width:84px;height:56px;object-fit:contain;mix-blend-mode:multiply}
      .masthead .brand:has(.author-signature){display:flex;align-items:center;gap:14px;text-decoration:none;cursor:default}
      .masthead .brand:has(.author-signature) .brand-name{display:block}
      @media(max-width:800px){.top-navigation .site-brand-mark img{width:66px;height:46px}.top-navigation .site-brand-mark{padding-inline:4px}.masthead .brand:has(.author-signature){gap:10px}.masthead .brand .author-signature{width:72px!important;height:72px!important}}
    `;
    document.head.append(style);
  }
})();
