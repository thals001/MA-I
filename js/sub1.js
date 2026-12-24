// 서브페이지 스크립트

// 어바웃 비주얼 등장 모션
document.querySelector('.about-visual')?.classList.add('is-entering');

// 브랜드 스토리와 브랜드 아이덴티티 스크롤 등장 모션
const aboutRevealTargets = document.querySelectorAll(
  '.brand-story__copy, .brand-story__portrait, .brand-story__group, ' +
  '.brand-identity__heading, .brand-identity__symbol, .brand-identity__details'
);

if (aboutRevealTargets.length && 'IntersectionObserver' in window) {
  const scrollActivityTimeout = 150;
  let previousScrollY = window.scrollY;
  let lastDownwardScrollTime = -Infinity;

  // 현재 스크롤 위치를 이전 위치와 비교해 하향 스크롤 시점을 기록한다.
  function trackAboutScrollDirection() {
    const scrollY = window.scrollY;
    if (scrollY === previousScrollY) return;

    lastDownwardScrollTime = scrollY > previousScrollY ? performance.now() : -Infinity;
    previousScrollY = scrollY;
  }

  // 첫 진입 때 하향 스크롤 중인 요소에만 모션을 적용하고 관찰을 종료한다.
  function revealAboutItems(entries, observer) {
    trackAboutScrollDirection();
    const isScrollingDown = performance.now() - lastDownwardScrollTime < scrollActivityTimeout;

    for (const entry of entries) {
      if (entry.intersectionRatio < observer.thresholds[0]) continue;

      const target = entry.target.closest('.brand-identity__symbol') ?? entry.target;
      target.classList.remove('is-awaiting-reveal');
      if (isScrollingDown) target.classList.add('is-revealed');

      observer.unobserve(entry.target);
    }
  }

  const aboutRevealObserver = new IntersectionObserver(revealAboutItems, {
    threshold: 0.12
  });

  window.addEventListener('scroll', trackAboutScrollDirection, { passive: true });

  for (const target of aboutRevealTargets) {
    target.classList.add('is-awaiting-reveal');
    const observedElement = target.querySelector('.brand-identity__symbol-trigger') ?? target;
    aboutRevealObserver.observe(observedElement);
  }
}

// 브랜드 디테일
const brandDetail = document.querySelector('.brand-detail');

if (brandDetail) {
  const brandDetailMarquee = brandDetail.querySelector('.brand-detail__marquee');
  const brandDetailTitle = brandDetail.querySelector('.brand-detail__title');
  const titleMeasurement = document.createElement('canvas').getContext('2d');
  const duplicateTitle = brandDetailTitle.cloneNode(true);
  duplicateTitle.removeAttribute('id');
  duplicateTitle.setAttribute('aria-hidden', 'true');
  brandDetailMarquee.append(duplicateTitle);

  // 글자의 크기와 기준선을 맞추고 마퀴 한 주기의 재생 시간을 계산한다.
  function fitBrandDetailTitle() {
    const { fontWeight, fontSize, fontFamily, lineHeight } = getComputedStyle(brandDetailTitle);
    titleMeasurement.font = `${fontWeight} ${fontSize} ${fontFamily}`;

    const metrics = titleMeasurement.measureText(brandDetailTitle.textContent);
    const inkWidth = metrics.actualBoundingBoxLeft + metrics.actualBoundingBoxRight;
    const scale = brandDetail.clientWidth / inkWidth;
    const bottom = (metrics.fontBoundingBoxAscent - metrics.fontBoundingBoxDescent - parseFloat(lineHeight)) / 2;
    const gap = parseFloat(getComputedStyle(brandDetailMarquee).columnGap);
    const duration = (brandDetail.getBoundingClientRect().width + gap) / 40;

    brandDetailMarquee.style.setProperty('--brand-detail-title-scale', scale);
    brandDetailMarquee.style.setProperty('--brand-detail-title-offset', `${metrics.actualBoundingBoxLeft * scale}px`);
    brandDetailMarquee.style.setProperty('--brand-detail-title-bottom', `${bottom}px`);
    brandDetailMarquee.style.setProperty('--brand-detail-marquee-duration', `${duration}s`);
  }

  fitBrandDetailTitle();
  brandDetailMarquee.classList.add('is-scrolling');

  const brandDetailResizeObserver = new ResizeObserver(fitBrandDetailTitle);
  brandDetailResizeObserver.observe(brandDetail);
  brandDetailResizeObserver.observe(brandDetailTitle);
}
