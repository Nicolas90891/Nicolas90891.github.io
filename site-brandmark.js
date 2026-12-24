(() => {
  const makeMark = () => {
    const image = document.createElement('img');
    image.src = '/signature-b-blue.png';
    image.alt = 'N/F signature mark';
    image.decoding = 'async';
    return image;
  };

  const nav = document.querySelector('.top-navigation');
  if (nav && !nav.querySelector('.site-brand-mark')) {
    const mark = document.createElement('span');
    mark.className = 'site-brand-mark';
    mark.append(makeMark());
    nav.append(mark);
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
      .top-navigation .site-brand-mark{display:inline-flex;flex:0 0 auto;align-items:center;justify-content:center;margin-inline-start:auto;padding:0 8px;line-height:1;cursor:default}
      .top-navigation .site-brand-mark img{display:block;width:84px;height:56px;object-fit:contain;mix-blend-mode:multiply;pointer-events:none}
      .masthead .brand:has(.author-signature){display:flex;align-items:center;gap:14px;text-decoration:none;cursor:default}
      .masthead .brand:has(.author-signature) .brand-name{display:block}
      .masthead .brand .author-signature{pointer-events:none}
      @media(max-width:800px){.top-navigation .site-brand-mark img{width:66px;height:46px}.top-navigation .site-brand-mark{padding-inline:4px}.masthead .brand:has(.author-signature){gap:10px}.masthead .brand .author-signature{width:72px!important;height:72px!important}}
    `;
    document.head.append(style);
  }
})();
