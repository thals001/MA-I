// LOOKBOOK 스크롤
const lookbookScroll = document.querySelector('.lookbook__scroll');
const lookbookStage = lookbookScroll.querySelector('.lookbook__stage');
const lookbookModels = lookbookScroll.querySelector('.lookbook__models');
const lookbookTrack = lookbookScroll.querySelector('.lookbook__track');
const lookbookOriginals = Array.from(lookbookTrack.children);
const lookbookHeader = document.querySelector('[data-site-header]');
const lookbookScrollRatio = 2 / 1.2;
let lookbookFrame = 0;
let lookbookLastY = 0;
let lookbookPosition = 0;
let lookbookLapTravelled = 0;
let lookbookCopies = 0;
let lookbookPinnedDistance = 0;
let lookbookCanPin = true;
let lookbookCompleted = false;

// 마지막 컷과 첫 컷 사이까지 화면이 채워지도록 반복에 필요한 컷을 덧붙인다.
function fillLookbookTrack(copies) {
  if (copies === lookbookCopies) return;

  while (lookbookTrack.children.length > lookbookOriginals.length) {
    lookbookTrack.lastElementChild.remove();
  }

  const repeated = document.createDocumentFragment();
  for (let copy = 0; copy < copies; copy++) {
    for (const original of lookbookOriginals) {
      const item = original.cloneNode(true);
      item.setAttribute('aria-hidden', 'true');
      repeated.append(item);
    }
  }
  lookbookTrack.append(repeated);
  lookbookCopies = copies;
}

// 가로 위치를 보존하고 고정용 여백만 제거해 같은 화면에서 세로 스크롤을 이어 간다.
function releaseLookbookPin(scrollY) {
  const nextY = scrollY - lookbookPinnedDistance;
  const distance = lookbookPinnedDistance / lookbookScrollRatio;
  lookbookPosition += distance;
  lookbookLapTravelled += distance;
  lookbookScroll.style.removeProperty('--lookbook-scroll-distance');
  lookbookPinnedDistance = 0;
  window.scrollTo({ top: nextY, behavior: 'instant' });
}

// 아래로 스크롤한 거리만 가로 이동에 반영하고 위로 돌아갈 때는 현재 컷을 유지한다.
function updateLookbook() {
  lookbookFrame = 0;

  const scrollY = window.scrollY;
  const viewportWidth = lookbookModels.getBoundingClientRect().width;
  const first = lookbookOriginals[0].getBoundingClientRect();
  const last = lookbookOriginals.at(-1).getBoundingClientRect();
  const trackWidth = last.right - first.left;
  const lapWidth = trackWidth + parseFloat(getComputedStyle(lookbookTrack).columnGap);
  if (lapWidth <= 0) return;

  fillLookbookTrack(Math.ceil(viewportWidth / lapWidth));
  lookbookPosition %= lapWidth;
  const overflow = Math.max(0, trackWidth - viewportWidth);
  const initialCrop = Math.min(overflow / 2, viewportWidth * 140 / 1920, 140);

  if (scrollY < lookbookLastY) {
    lookbookCanPin = false;
    if (lookbookPinnedDistance > 0) {
      releaseLookbookPin(scrollY);
    }
    if (window.scrollY === 0) {
      lookbookLapTravelled = 0;
      lookbookCompleted = false;
    }
  } else if (scrollY > lookbookLastY) {
    lookbookCanPin = true;
  }

  const remaining = Math.max(0, lapWidth - lookbookLapTravelled) * lookbookScrollRatio;
  let isPinned = false;
  if (!lookbookCompleted && lookbookCanPin && remaining > 0) {
    const sectionTop = lookbookScroll.getBoundingClientRect().top;
    const reserved = parseFloat(lookbookScroll.style.getPropertyValue('--lookbook-scroll-distance')) || 0;
    const naturalScrollEnd = document.body.getBoundingClientRect().height - reserved - document.documentElement.clientHeight;

    // 화면이 높을 때 고정 해제 후에도 같은 세로 위치에 도달할 수 있게 한다.
    lookbookScroll.style.setProperty('--lookbook-pin-limit', `${scrollY + sectionTop - Math.max(0, naturalScrollEnd)}px`);
    const pinTop = parseFloat(getComputedStyle(lookbookStage).top);
    const viewportSpace = naturalScrollEnd < 0 ? Math.ceil(-naturalScrollEnd) + 1 : 0;
    lookbookScroll.style.setProperty('--lookbook-scroll-distance', `${remaining + viewportSpace}px`);
    lookbookPinnedDistance = Math.min(remaining, Math.max(0, pinTop - sectionTop));

    if (lookbookPinnedDistance >= remaining) {
      lookbookCompleted = true;
      releaseLookbookPin(scrollY);
    } else {
      isPinned = sectionTop <= pinTop;
    }
  } else if (lookbookPinnedDistance > 0) {
    releaseLookbookPin(scrollY);
  } else {
    lookbookScroll.style.removeProperty('--lookbook-scroll-distance');
  }

  const offset = (initialCrop + lookbookPosition + lookbookPinnedDistance / lookbookScrollRatio) % lapWidth;
  lookbookScroll.classList.toggle('is-pinned', isPinned);
  lookbookScroll.classList.toggle('is-scroll-arrow-still', lookbookPinnedDistance > 0 || lookbookCompleted);
  lookbookTrack.style.setProperty('--lookbook-track-x', `${-offset}px`);
  lookbookLastY = window.scrollY;
}

// 여러 스크롤 및 크기 변경 이벤트를 한 프레임에서 처리한다.
function queueLookbookUpdate() {
  if (!lookbookFrame) {
    lookbookFrame = window.requestAnimationFrame(updateLookbook);
  }
}

// 공통 헤더의 축소 높이를 고정 위치 계산에 반영한다.
function updateLookbookHeaderInset() {
  const compactHeight = getComputedStyle(lookbookHeader).getPropertyValue('--header-compact-height').trim();
  lookbookScroll.style.setProperty('--lookbook-header-height', compactHeight);
  queueLookbookUpdate();
}

window.history.scrollRestoration = 'manual';
updateLookbookHeaderInset();
window.addEventListener('scroll', queueLookbookUpdate, { passive: true });
window.addEventListener('resize', updateLookbookHeaderInset);
window.addEventListener('pageshow', queueLookbookUpdate);

const lookbookResizeObserver = new ResizeObserver(queueLookbookUpdate);
lookbookResizeObserver.observe(lookbookModels);
lookbookResizeObserver.observe(lookbookTrack);
