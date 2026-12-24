(() => {
  const makeMark = () => {
    const image = document.createElement('img');
    image.src = '/signature-b-blue-transparent.png';
    image.alt = 'N/F signature mark';
    image.decoding = 'async';
    image.draggable = false;
    return image;
  };

  const nav = document.querySelector('.top-navigation');
  if (nav && !nav.querySelector('.site-brand-mark')) {
    const mark = document.createElement('span');
    mark.className = 'site-brand-mark';
    mark.setAttribute('aria-hidden', 'true');
    mark.append(makeMark());
    nav.append(mark);
  }

  const replacePortrait = (portrait, width, height, className) => {
    const mark = makeMark();
    mark.className = className;
    mark.width = width;
    mark.height = height;
    mark.style.cssText = `width:${width}px;height:${height}px;object-fit:contain;display:block;margin:0;flex:0 0 auto`;
    portrait.replaceWith(mark);
    return mark;
  };

  const brand = document.querySelector('.masthead .brand');
  const portrait = brand && brand.querySelector('.author-portrait');
  if (brand && portrait) {
    replacePortrait(portrait, 72, 48, 'author-signature');
  } else if (brand && location.pathname.startsWith('/publications/')) {
    const mark = makeMark();
    mark.className = 'author-signature';
    mark.width = 62;
    mark.height = 43;
    mark.style.cssText = 'width:62px;height:43px;object-fit:contain;display:block;margin:0;flex:0 0 auto';
    brand.querySelector('.brand-sub')?.remove();
    brand.prepend(mark);
  }
  if (brand && brand.tagName === 'A') {
    const staticBrand = document.createElement('div');
    staticBrand.className = brand.className;
    staticBrand.replaceChildren(...brand.childNodes);
    brand.replaceWith(staticBrand);
  }

  const gatewayPortrait = document.querySelector('.gateway-header .author-portrait');
  if (gatewayPortrait) replacePortrait(gatewayPortrait, 72, 48, 'author-signature');

  if (!document.getElementById('site-brandmark-style')) {
    const style = document.createElement('style');
    style.id = 'site-brandmark-style';
    style.textContent = `
      .top-navigation .site-brand-mark{display:inline-flex;flex:0 0 auto;align-items:center;justify-content:center;margin-inline-start:auto;padding:0 8px;line-height:1;cursor:default}
      .top-navigation .site-brand-mark img{display:block;width:84px;height:58px;object-fit:contain;pointer-events:none}
      .masthead .brand:has(.author-signature){display:flex;align-items:center;gap:14px;text-decoration:none;cursor:default}
      .masthead .brand:has(.author-signature) .brand-name{display:block}
      .author-signature{pointer-events:none}
      .gateway-header .author-signature{align-self:center}
      @media(max-width:800px){.top-navigation .site-brand-mark img{width:72px;height:50px}.top-navigation .site-brand-mark{padding-inline:4px}.masthead .brand:has(.author-signature){gap:10px}.masthead .brand .author-signature{width:72px!important;height:48px!important}.gateway-header .author-signature{width:64px!important;height:43px!important}}
    `;
    document.head.append(style);
  }
})();
