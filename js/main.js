// PRELOADER
const preloaderDuration = 800;
const preloader = document.querySelector('.preloader');
const preloaderScrollKeys = new Set(['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'PageUp', 'PageDown', 'Home', 'End', ' ']);
let preloaderTimer;
let preloaderScrollTop;

// 프리로더가 표시되는 동안 키보드로 페이지가 스크롤되지 않도록 한다.
function blockPreloaderScrollKey(event) {
  if (preloaderScrollKeys.has(event.key)) event.preventDefault();
}

// 네이티브 스크롤바가 표시된 상태에서 현재 페이지 위치를 유지한다.
function keepPreloaderScrollPosition() {
  if (window.scrollY === preloaderScrollTop) return;

  window.scrollTo({ top: preloaderScrollTop, behavior: 'instant' });
}

// 프리로더를 닫고 페이지 스크롤과 콘텐츠를 복원한다.
function dismissPreloader() {
  window.clearTimeout(preloaderTimer);
  window.removeEventListener('keydown', blockPreloaderScrollKey);
  window.removeEventListener('scroll', keepPreloaderScrollPosition, true);
  document.documentElement.classList.remove('is-preloading', 'is-preloader-fading');
}

// 메인 비주얼을 드러내고 전환 이벤트가 발생하지 않아도 프리로더를 닫는다.
function fadeOutPreloader() {
  document.documentElement.classList.add('is-preloader-fading');
  preloaderTimer = window.setTimeout(dismissPreloader, 500);
}

// 프리로더 전체의 투명도 전환이 끝나면 화면과 스크롤 잠금을 해제한다.
function finishPreloaderFade(event) {
  if (event.target === preloader && event.propertyName === 'opacity'
    && document.documentElement.classList.contains('is-preloader-fading')) {
    dismissPreloader();
  }
}

// 프리로더를 즉시 표시하고 지정된 시간 뒤에 페이드아웃을 시작한다.
function showPreloader() {
  window.clearTimeout(preloaderTimer);
  document.documentElement.classList.remove('is-preloader-fading');
  document.documentElement.classList.add('is-preloading');
  preloaderScrollTop = window.scrollY;
  window.addEventListener('keydown', blockPreloaderScrollKey);
  window.addEventListener('scroll', keepPreloaderScrollPosition, true);
  preloaderTimer = window.setTimeout(fadeOutPreloader, preloaderDuration);
}

// 브라우저가 메인페이지를 캐시에서 복원할 때도 프리로더를 표시한다.
function showRestoredPreloader(event) {
  if (event.persisted) showPreloader();
}

if (preloader && document.documentElement.classList.contains('is-preloading')) {
  showPreloader();
  preloader.addEventListener('transitionend', finishPreloaderFade);
  window.addEventListener('pagehide', dismissPreloader);
  window.addEventListener('pageshow', showRestoredPreloader);
}

// 메인배너의 크기와 이미지 배치는 CSS에서 처리한다.

// 섹션 2 베스트 상품
const bestItems = document.querySelector('.best-items');

if (bestItems) {
  const fixedHeader = document.querySelector('[data-site-header]');
  const catalog = bestItems.querySelector('.best-items__catalog');
  const productList = catalog.querySelector('.best-items__list');
  const products = [...productList.children];
  const progress = catalog.querySelector('.best-items__progress');
  const bestItemsCarousel = window.matchMedia('(max-width: 1024px)');
  const bestItemsReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let catalogClip = 0;
  let bestItemDrag = null;
  let bestItemGlideFrame = 0;
  let suppressBestItemClick = false;

  // 헤더와 겹치는 상품 목록의 위쪽만 잘라낸다.
  function updateBestItemsCatalogClip() {
    const headerBottom = fixedHeader?.getBoundingClientRect().bottom ?? 0;
    const { top, height } = catalog.getBoundingClientRect();
    const clip = Math.min(height, Math.max(0, headerBottom - top));
    if (clip === catalogClip) return;

    catalog.style.setProperty('--best-items-catalog-clip', `${clip}px`);
    catalogClip = clip;
  }

  // 헤더의 현재 높이를 반영해 베스트 상품 영역이 헤더 아래에 맞도록 한다.
  function updateBestItemsHeaderOffset() {
    const height = fixedHeader?.getBoundingClientRect().height ?? 0;
    bestItems.style.setProperty('--best-items-header-height', `${height}px`);
    updateBestItemsCatalogClip();
  }

  // 터치용 목록의 양끝에 실제 상품과 구분되는 반복 카드를 만든다.
  function makeBestItemCopy(productIndex) {
    const copy = products[productIndex].cloneNode(true);
    copy.dataset.bestItemsCopy = productIndex;
    copy.setAttribute('aria-hidden', 'true');
    copy.querySelector('.best-items__favorite').remove();
    copy.querySelector('.best-items__model-image').remove();
    return copy;
  }

  // 카드가 가로 목록 가운데에 놓일 때의 스크롤 위치를 계산한다.
  function getBestItemCenter(card) {
    const frame = productList.getBoundingClientRect();
    const item = card.getBoundingClientRect();
    return productList.scrollLeft + item.left - frame.left + (item.width - frame.width) / 2;
  }

  // 반복 카드에서 이동을 마치면 카드 사이의 위치를 그대로 유지하며 원본 구간으로 연결한다.
  function wrapBestItemScroll() {
    if (!bestItemsCarousel.matches || bestItemDrag || bestItemGlideFrame) return;

    const first = getBestItemCenter(products[0]);
    const last = getBestItemCenter(products.at(-1));
    const step = getBestItemCenter(products[1]) - first;
    const cycle = last - first + step;
    const offset = productList.scrollLeft;

    if (offset < first - step / 2) productList.scrollLeft = offset + cycle;
    if (offset > last + step / 2) productList.scrollLeft = offset - cycle;
  }

  // 실제 상품 사이의 가로 이동량을 진행 막대에 반영한다.
  function updateBestItemsProgress() {
    if (!bestItemsCarousel.matches) return;

    const first = getBestItemCenter(products[0]);
    const last = getBestItemCenter(products[products.length - 1]);
    const distance = (productList.scrollLeft - first) / (last - first);
    progress.style.setProperty('--best-item-progress', `${Math.min(1, Math.max(0, distance)) * 84.5}%`);
  }

  // 태블릿과 모바일에서만 스와이프 목록과 반복 카드를 활성화한다.
  function updateBestItemsCarousel() {
    if (bestItemsCarousel.matches) {
      if (!productList.querySelector('[data-best-items-copy]')) {
        const lastIndex = products.length - 1;
        productList.prepend(makeBestItemCopy(lastIndex - 1), makeBestItemCopy(lastIndex));
        productList.append(makeBestItemCopy(0), makeBestItemCopy(1));
        productList.scrollLeft = getBestItemCenter(products[0]);
      }
      productList.tabIndex = 0;
      updateBestItemsProgress();
    } else {
      bestItemDrag = null;
      suppressBestItemClick = false;
      stopBestItemGlide();
      productList.querySelectorAll('[data-best-items-copy]').forEach(copy => copy.remove());
      productList.removeAttribute('tabindex');
      catalog.querySelector('.is-model-preview')?.classList.remove('is-model-preview');
    }
  }

  // 새 입력이 시작되면 진행 중인 마우스 관성을 멈춘다.
  function stopBestItemGlide() {
    window.cancelAnimationFrame(bestItemGlideFrame);
    bestItemGlideFrame = 0;
  }

  // 마우스를 놓은 뒤 짧게 감속하며 현재 위치에서 이동을 마친다.
  function glideBestItems(velocity) {
    if (bestItemsReducedMotion.matches || Math.abs(velocity) < 0.12) return;

    const start = productList.scrollLeft;
    const startedAt = performance.now();
    const speed = Math.min(Math.abs(velocity), 1);
    const deceleration = 0.006;
    const duration = speed / deceleration;
    const direction = Math.sign(velocity);
    const max = productList.scrollWidth - productList.clientWidth;

    // 경과 시간으로 프레임별 이동 거리를 계산해 스크롤 위치를 갱신한다.
    function advanceBestItemGlide(timestamp) {
      const elapsed = Math.min(duration, Math.max(0, timestamp - startedAt));
      const position = start + direction * (speed * elapsed - deceleration * elapsed ** 2 / 2);
      productList.scrollLeft = position;
      bestItemGlideFrame = elapsed < duration && position > 0 && position < max
        ? window.requestAnimationFrame(advanceBestItemGlide)
        : 0;
      if (!bestItemGlideFrame) wrapBestItemScroll();
    }

    bestItemGlideFrame = window.requestAnimationFrame(advanceBestItemGlide);
  }

  // 반응형 목록에서 마우스 왼쪽 버튼을 누른 위치를 기록한다.
  function startBestItemDrag(event) {
    suppressBestItemClick = false;
    if (!bestItemsCarousel.matches) return;
    stopBestItemGlide();
    if (event.pointerType !== 'mouse' || event.button !== 0) return;

    bestItemDrag = {
      pointerId: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      previousX: event.clientX,
      previousTime: event.timeStamp,
      velocity: 0,
      active: false,
    };
  }

  // 가로 이동이 확인되면 마우스 움직임만큼 목록을 스크롤한다.
  function moveBestItemDrag(event) {
    if (bestItemDrag?.pointerId !== event.pointerId) return;

    const deltaX = event.clientX - bestItemDrag.x;
    if (!bestItemDrag.active) {
      const deltaY = event.clientY - bestItemDrag.y;
      if (Math.abs(deltaX) < 6 || Math.abs(deltaX) <= Math.abs(deltaY)) return;

      bestItemDrag.active = true;
      productList.setPointerCapture(event.pointerId);
    }

    const movement = bestItemDrag.previousX - event.clientX;
    if (!movement) return;

    const elapsed = Math.max(8, event.timeStamp - bestItemDrag.previousTime);
    bestItemDrag.velocity = movement / elapsed;
    bestItemDrag.previousX = event.clientX;
    bestItemDrag.previousTime = event.timeStamp;
    productList.scrollLeft += movement;
  }

  // 최근까지 움직이고 있었다면 마우스를 놓은 방향으로 관성을 적용한다.
  function endBestItemDrag(event) {
    if (bestItemDrag?.pointerId !== event.pointerId) return;

    const { active, velocity, previousTime } = bestItemDrag;
    bestItemDrag = null;
    if (!active) return;

    suppressBestItemClick = true;
    if (event.type === 'pointerup' && event.timeStamp - previousTime < 70) glideBestItems(velocity);
    if (!bestItemGlideFrame) wrapBestItemScroll();
  }

  // 상품 이미지의 브라우저 기본 드래그를 목록 이동으로 대체한다.
  function preventBestItemImageDrag(event) {
    if (bestItemDrag) event.preventDefault();
  }

  // 드래그 직후 생성되는 클릭이 이미지나 하트에 전달되지 않도록 한다.
  function preventBestItemDragClick(event) {
    if (!suppressBestItemClick || event.detail === 0) return;

    suppressBestItemClick = false;
    event.preventDefault();
    event.stopImmediatePropagation();
  }

  // 터치 가능한 화면에서는 상품 이미지를 탭해 착용 컷을 전환한다.
  function toggleBestItemPreview(event) {
    if (!bestItemsCarousel.matches || event.target.closest('button')) return;

    const visual = event.target.closest('.best-items__visual');
    if (!visual || visual.closest('[data-best-items-copy]')) return;

    const selected = catalog.querySelector('.is-model-preview');
    selected?.classList.remove('is-model-preview');
    if (visual !== selected) visual.classList.add('is-model-preview');
  }

  updateBestItemsHeaderOffset();
  updateBestItemsCarousel();
  if (fixedHeader) new ResizeObserver(updateBestItemsHeaderOffset).observe(fixedHeader);
  new ResizeObserver(updateBestItemsProgress).observe(productList);
  bestItemsCarousel.addEventListener('change', updateBestItemsCarousel);
  productList.addEventListener('scroll', updateBestItemsProgress, { passive: true });
  productList.addEventListener('scrollend', wrapBestItemScroll);
  productList.addEventListener('wheel', stopBestItemGlide, { passive: true });
  productList.addEventListener('pointerdown', startBestItemDrag);
  productList.addEventListener('lostpointercapture', endBestItemDrag);
  productList.addEventListener('dragstart', preventBestItemImageDrag);
  productList.addEventListener('click', preventBestItemDragClick, { capture: true });
  window.addEventListener('pointermove', moveBestItemDrag, { passive: true });
  window.addEventListener('pointerup', endBestItemDrag);
  window.addEventListener('pointercancel', endBestItemDrag);
  catalog.addEventListener('click', toggleBestItemPreview);
  window.addEventListener('scroll', updateBestItemsCatalogClip, { passive: true });
  window.addEventListener('resize', updateBestItemsCatalogClip);
  window.addEventListener('pageshow', updateBestItemsCatalogClip);
}

// 섹션 3 룩북
const lookbook = document.querySelector('.lookbook');

if (lookbook) {
  const lookbookButtons = lookbook.querySelectorAll('.lookbook__button');
  const lookbookImages = lookbook.querySelectorAll('.lookbook__image');

  // 선택한 룩북 버튼과 그에 연결된 이미지만 활성화한다.
  function selectLookbook(event) {
    const selectedButton = event.target.closest('.lookbook__button');
    if (!selectedButton) return;

    const imageId = selectedButton.getAttribute('aria-controls');
    lookbookButtons.forEach(button => button.setAttribute('aria-pressed', String(button === selectedButton)));
    lookbookImages.forEach(image => image.setAttribute('aria-hidden', String(image.id !== imageId)));
  }

  lookbook.addEventListener('click', selectLookbook);
}

// 섹션 4 스타일링
const stylingViewport = document.querySelector('.styling__viewport');

if (stylingViewport) {
  const track = stylingViewport.querySelector('.styling__track');
  const cards = [...track.children];
  const autoScrollSpeed = 25; // 초당 이동 거리(px)
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const stylingTouchScreen = window.matchMedia('(max-width: 1024px)');
  const stylingVideo = document.createElement('video');
  stylingVideo.className = 'styling__video';
  stylingVideo.muted = true;
  stylingVideo.defaultMuted = true;
  stylingVideo.loop = true;
  stylingVideo.playsInline = true;
  stylingVideo.preload = 'none';
  stylingVideo.setAttribute('aria-hidden', 'true');
  let cycleWidth = 0;
  let phase = 0;
  let dragPointer = null;
  let lastPointerX = 0;
  let stylingPreview = null;
  let autoScrollFrame = null;
  let lastAutoScrollTime = null;
  let viewportVisible = false;
  let mouseOverViewport = false;
  let touchDrag = null;
  let touchPreview = null;

  // 반복용 카드는 보조 기술에서 중복으로 읽지 않도록 한다.
  function cloneStylingCard(card) {
    const clone = card.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    return clone;
  }

  track.prepend(...cards.map(cloneStylingCard));
  track.append(...cards.map(cloneStylingCard));

  // 같은 카드가 반복되는 구간 안에서 트랙의 가로 이동을 반영한다.
  function renderStylingTrack() {
    track.style.transform = `translate3d(${phase * cycleWidth}px, 0, 0)`;
  }

  // 프레임 사이의 시간만큼 기존 반복 트랙을 왼쪽으로 이동한다.
  function advanceStylingAutoScroll(time) {
    const elapsed = lastAutoScrollTime === null ? 0 : (time - lastAutoScrollTime) / 1000;
    phase -= (elapsed * autoScrollSpeed) / cycleWidth;
    phase -= Math.round(phase);
    lastAutoScrollTime = time;
    renderStylingTrack();
    autoScrollFrame = window.requestAnimationFrame(advanceStylingAutoScroll);
  }

  // 자동 이동을 일시 정지하거나 현재 위치에서 이어간다.
  function updateStylingAutoScroll() {
    const canMove = viewportVisible && cycleWidth > 0 && dragPointer === null && !touchPreview && !stylingPreview
      && !mouseOverViewport && !document.hidden && !reducedMotion.matches;

    if (canMove && autoScrollFrame === null) {
      autoScrollFrame = window.requestAnimationFrame(advanceStylingAutoScroll);
    } else if (!canMove && autoScrollFrame !== null) {
      window.cancelAnimationFrame(autoScrollFrame);
      autoScrollFrame = null;
      lastAutoScrollTime = null;
    }
  }

  // 마우스가 캐러셀 영역에 들어오거나 벗어날 때 자동 이동 상태를 갱신한다.
  function updateStylingAutoHover(event) {
    if (event.pointerType !== 'mouse') return;

    mouseOverViewport = event.type === 'pointerenter';
    if (!mouseOverViewport && !touchPreview) stopStylingPreview();
    updateStylingAutoScroll();
  }

  // 화면에 스타일링 영역이 보이는 동안에만 자동 이동을 진행한다.
  function updateStylingVisibility([entry]) {
    viewportVisible = entry.isIntersecting;
    if (!viewportVisible) {
      touchPreview = null;
      stopStylingPreview();
    }
    updateStylingAutoScroll();
  }

  // 화면 크기가 바뀌면 카드 한 세트의 길이를 다시 측정한다.
  function measureStylingTrack() {
    cycleWidth = cards[0].getBoundingClientRect().left - track.firstElementChild.getBoundingClientRect().left;
    renderStylingTrack();
    updateStylingAutoScroll();
  }

  // 호버 대기를 취소하고 재생 중인 영상이 있으면 시작 지점으로 되돌린다.
  function stopStylingPreview() {
    if (!stylingPreview) return;

    const { card, timer, started } = stylingPreview;
    stylingPreview = null;
    window.clearTimeout(timer);
    card.classList.remove('is-preview-active');
    if (started) {
      stylingVideo.pause();
      if (stylingVideo.readyState > 0) stylingVideo.currentTime = 0;
    }
    updateStylingAutoScroll();
  }

  // 연결된 영상의 재생이 실패하면 썸네일을 복원하고 이동 상태를 갱신한다.
  function failStylingPreview() {
    touchPreview = null;
    stopStylingPreview();
    updateStylingAutoScroll();
  }

  // 한 개의 영상 요소만 사용해 선택된 카드의 영상을 재생하고 준비된 화면을 노출한다.
  async function startStylingPreview(preview) {
    if (stylingPreview !== preview || dragPointer !== null) return;

    const { card } = preview;
    preview.started = true;
    stylingVideo.classList.add('is-loading');
    card.append(stylingVideo);
    const source = card.dataset.videoSrc;
    if (stylingVideo.getAttribute('src') !== source) stylingVideo.src = source;
    stylingVideo.muted = true;

    try {
      await stylingVideo.play();
    } catch {
      if (stylingPreview === preview) failStylingPreview();
      return;
    }

    if (stylingPreview !== preview) return;
    stylingVideo.classList.remove('is-loading');
    card.classList.add('is-preview-active');
  }

  // 같은 카드에 머무른 시간을 기준으로 미리보기를 예약한다.
  function scheduleStylingPreview(card, delay = 500) {
    if (dragPointer !== null || stylingPreview?.card === card) return;

    stopStylingPreview();
    if (!card) return;

    const preview = { card, timer: 0, started: false };
    stylingPreview = preview;
    updateStylingAutoScroll();
    if (delay) preview.timer = window.setTimeout(startStylingPreview, delay, preview);
    else startStylingPreview(preview);
  }

  // 카드에 마우스가 들어오거나 카드 사이 여백으로 이동할 때 호버 대상을 갱신한다.
  function handleStylingHover(event) {
    if (event.pointerType !== 'mouse') return;
    touchPreview = null;
    scheduleStylingPreview(event.target.closest('.styling__card'));
  }

  // 마우스 드래그나 작은 화면의 스와이프를 시작하고 영상 재생을 멈춘다.
  function startStylingDrag(event) {
    const usingTouch = stylingTouchScreen.matches && event.pointerType === 'touch';
    const usingMouse = event.pointerType === 'mouse' && event.button === 0;
    if ((!usingMouse && !usingTouch) || dragPointer !== null || !cycleWidth) return;

    dragPointer = event.pointerId;
    lastPointerX = event.clientX;
    touchDrag = usingTouch
      ? { x: event.clientX, y: event.clientY, moved: false, previousPreview: touchPreview }
      : null;
    touchPreview = null;
    stylingViewport.setPointerCapture(event.pointerId);
    stylingViewport.classList.add('is-dragging');
    updateStylingAutoScroll();
    stopStylingPreview();
  }

  // 마우스의 가로 이동량만 반영하고 반복 경계는 같은 카드 위치로 환산한다.
  function moveStylingDrag(event) {
    if (dragPointer !== event.pointerId || !cycleWidth) return;

    if (touchDrag && !touchDrag.moved) {
      const x = Math.abs(event.clientX - touchDrag.x);
      const y = Math.abs(event.clientY - touchDrag.y);
      if (x < 8 || x <= y) return;

      touchDrag.moved = true;
    }

    phase += (event.clientX - lastPointerX) / cycleWidth;
    phase -= Math.round(phase);
    lastPointerX = event.clientX;
    renderStylingTrack();
  }

  // 드래그를 끝내고 마우스 호버 또는 터치 탭에 따른 재생을 이어간다.
  function endStylingDrag(event) {
    if (dragPointer !== event.pointerId) return;

    dragPointer = null;
    stylingViewport.classList.remove('is-dragging');
    const touch = touchDrag;
    touchDrag = null;
    if (touch && event.type === 'pointerup' && !touch.moved) {
      const card = document.elementFromPoint(event.clientX, event.clientY)?.closest('.styling__card');
      if (card && stylingViewport.contains(card) && card !== touch.previousPreview
        && card.dataset.videoSrc) {
        touchPreview = card;
        scheduleStylingPreview(card, 0);
      }
    }
    updateStylingAutoScroll();
    if (event.type !== 'pointerup' || touch) return;

    const card = document.elementFromPoint(event.clientX, event.clientY)?.closest('.styling__card');
    if (card && stylingViewport.contains(card)) scheduleStylingPreview(card);
  }

  // 작은 화면에서 캐러셀 밖을 누르면 탭으로 시작한 영상을 종료한다.
  function stopStylingTouchPreview(event) {
    if (!touchPreview || stylingViewport.contains(event.target)) return;

    touchPreview = null;
    stopStylingPreview();
    updateStylingAutoScroll();
  }

  measureStylingTrack();
  new ResizeObserver(measureStylingTrack).observe(stylingViewport);
  new IntersectionObserver(updateStylingVisibility).observe(stylingViewport);
  document.addEventListener('visibilitychange', updateStylingAutoScroll);
  document.addEventListener('pointerdown', stopStylingTouchPreview);
  reducedMotion.addEventListener('change', updateStylingAutoScroll);
  stylingViewport.addEventListener('pointerenter', updateStylingAutoHover);
  stylingViewport.addEventListener('pointerleave', updateStylingAutoHover);
  stylingViewport.addEventListener('pointerover', handleStylingHover);
  stylingVideo.addEventListener('error', failStylingPreview);
  stylingViewport.addEventListener('pointerdown', startStylingDrag);
  stylingViewport.addEventListener('pointermove', moveStylingDrag);
  stylingViewport.addEventListener('pointerup', endStylingDrag);
  stylingViewport.addEventListener('pointercancel', endStylingDrag);
  stylingViewport.addEventListener('lostpointercapture', endStylingDrag);
}
