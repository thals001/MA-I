// COMMUNITY 게시판 탭
const communityTabList = document.querySelector('.community-tabs');
const communityTabs = Array.from(communityTabList.querySelectorAll('[role="tab"]'));
const communityMain = communityTabList.closest('.community');
const communityFooter = communityMain.nextElementSibling;
const communityReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let communityScrollController;

// 탭이 바뀌면 게시판을 표시하고 축소 헤더 아래로 이동한다.
function selectCommunityTab(selectedTab) {
  if (selectedTab.getAttribute('aria-selected') === 'true') return;

  communityScrollController?.abort();
  const previousScroll = window.scrollY;
  const viewportHeight = document.documentElement.clientHeight;

  // 짧은 게시판으로 바뀌어도 스크롤이 시작되기 전에 화면이 당겨지지 않게 한다.
  document.body.style.overflowAnchor = 'none';
  communityMain.style.minBlockSize = `${previousScroll + viewportHeight}px`;

  for (const tab of communityTabs) {
    const isSelected = tab === selectedTab;
    tab.setAttribute('aria-selected', String(isSelected));
    tab.tabIndex = isSelected ? 0 : -1;
    document.getElementById(tab.getAttribute('aria-controls')).hidden = !isSelected;
  }

  const panel = document.getElementById(selectedTab.getAttribute('aria-controls'));
  const stickyInset = Number.parseFloat(getComputedStyle(communityTabList).insetBlockStart);
  const scrollLimit = Math.max(0, Math.floor(
    panel.getBoundingClientRect().bottom + window.scrollY
      + communityFooter.getBoundingClientRect().height - viewportHeight,
  ));
  const contentTop = panel.firstElementChild.getBoundingClientRect().top + window.scrollY;
  const destination = Math.max(0, Math.min(contentTop - stickyInset, scrollLimit));
  const controller = new AbortController();
  communityScrollController = controller;
  const { signal } = controller;

  // 새 게시판이 현재 스크롤 위치를 담을 수 있게 되면 임시 공간을 정리한다.
  function releaseScrollSpace() {
    communityMain.style.removeProperty('min-block-size');
    document.body.style.removeProperty('overflow-anchor');
    controller.abort();
  }

  // 이동 중 새 게시판의 스크롤 범위에 들어왔는지 확인한다.
  function releaseScrollSpaceWhenInRange() {
    if (window.scrollY <= scrollLimit) releaseScrollSpace();
  }

  document.addEventListener('scroll', releaseScrollSpaceWhenInRange, { passive: true, signal });
  document.addEventListener('scrollend', releaseScrollSpace, { once: true, signal });
  window.scrollTo({
    top: destination,
    behavior: communityReducedMotion.matches ? 'instant' : 'smooth',
  });
  releaseScrollSpaceWhenInRange();
}

// 클릭한 탭의 게시판을 연다.
function handleCommunityTabClick(event) {
  const tab = event.target.closest('[role="tab"]');
  if (tab) selectCommunityTab(tab);
}

// 위아래 방향키와 Home, End 키로 탭을 선택한다.
function handleCommunityTabKeydown(event) {
  const currentIndex = communityTabs.indexOf(event.target);
  if (currentIndex === -1) return;

  const tabCount = communityTabs.length;
  let nextIndex;

  switch (event.key) {
    case 'ArrowUp':
      nextIndex = (currentIndex - 1 + tabCount) % tabCount;
      break;
    case 'ArrowDown':
      nextIndex = (currentIndex + 1) % tabCount;
      break;
    case 'Home':
      nextIndex = 0;
      break;
    case 'End':
      nextIndex = tabCount - 1;
      break;
    default:
      return;
  }

  event.preventDefault();
  const nextTab = communityTabs[nextIndex];
  selectCommunityTab(nextTab);
  nextTab.focus({ preventScroll: true });
}

communityTabList.addEventListener('click', handleCommunityTabClick);
communityTabList.addEventListener('keydown', handleCommunityTabKeydown);
