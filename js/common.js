// 공통 헤더
const siteHeader = document.querySelector('[data-site-header]');

if (siteHeader) {
  // 페이지 스크롤 위치에 맞춰 헤더 높이와 로고 크기를 전환한다.
  function updateHeader() {
    siteHeader.classList.toggle('is-scrolled', window.scrollY > 0);
  }

  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });
  window.addEventListener('pageshow', updateHeader);
}

// 상품 찜 버튼
const favoriteOutlinePath = [
  'M13.6719 1.17157C13.3003 0.799957 12.8591 0.505217 12.3735 0.304193',
  'C11.8879 0.10317 11.3675 -0.000197063 10.842 2.82042e-07',
  'C10.3164 0.000197627 9.79607 0.103955 9.31065 0.305343',
  'C8.82522 0.506732 8.38425 0.801803 8.01291 1.17369L7.52819 1.66432L7.0475 1.17476L7.04438 1.17163',
  'C6.67295 0.800193 6.23199 0.505553 5.74668 0.304532',
  'C5.26138 0.103512 4.74123 4.76081e-05 4.21594 4.76081e-05',
  'C3.69065 4.76081e-05 3.17051 0.103512 2.6852 0.304532',
  'C2.1999 0.505553 1.75894 0.800193 1.38751 1.17163L1.17157 1.38757',
  'C0.421425 2.13771 0 3.15513 0 4.21599C0 5.27685 0.421425 6.29427 1.17157 7.04441L6.87072 12.7435',
  'L7.51432 13.4178L7.52966 13.4024L7.54632 13.4191L8.14932 12.7829L13.8878 7.04432',
  'C14.6368 6.29358 15.0575 5.27639 15.0575 4.2159C15.0575 3.15541 14.6368 2.13822 13.8878 1.38747',
  'L13.6719 1.17157Z',
].join('');

const favoriteInteriorPath = [
  'M13.1806 6.33722L7.52966 11.9883L1.87863 6.33722C1.31603 5.77462 0.999958 5.01156 0.999958 4.21591',
  'C0.999958 3.42027 1.31603 2.65721 1.87863 2.0946L2.0946 1.87866',
  'C2.65693 1.31633 3.41953 1.00029 4.21478 0.99999C5.01004 0.999691 5.77288 1.31516 6.33563 1.87707',
  'L7.52604 3.08916L8.7221 1.87866C9.00068 1.60008 9.33139 1.3791 9.69537 1.22834',
  'C10.0594 1.07757 10.4495 0.999975 10.8434 0.999975C11.2374 0.999975 11.6275 1.07757 11.9915 1.22834',
  'C12.3555 1.3791 12.6862 1.60008 12.9648 1.87866L13.1807 2.09457',
  'C13.7424 2.65764 14.0579 3.42055 14.0579 4.21592C14.0579 5.0113 13.7424 5.77419 13.1806 6.33722Z',
].join('');

// 하트 위치 뒤쪽을 기준으로 지정한 화면 폭에서 흰색을 사용한다.
function bindFavoriteContrast(button, attribute, query) {
  if (!query) return;

  const media = window.matchMedia(query);

  // 화면 폭이 달라지면 해당 이미지에서 사용할 하트 색상을 갱신한다.
  function updateFavoriteContrast() {
    button.toggleAttribute(attribute, media.matches);
  }

  updateFavoriteContrast();
  media.addEventListener('change', updateFavoriteContrast);
}

// 기존 아이콘 크기에 맞춰 색상을 공유하는 외곽선과 내부 채움을 추가한다.
function initializeProductFavorite(button) {
  const outline = button.querySelector(':scope > img');
  if (!outline) return;

  const icon = document.createElement('span');
  icon.className = 'product-favorite__icon';

  const svgNamespace = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNamespace, 'svg');
  svg.setAttribute('class', 'product-favorite__svg');
  svg.setAttribute('viewBox', '0 0 16 14');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');

  const fill = document.createElementNS(svgNamespace, 'path');
  fill.setAttribute('class', 'product-favorite__fill');
  fill.setAttribute('d', favoriteInteriorPath);

  const border = document.createElementNS(svgNamespace, 'path');
  border.setAttribute('d', favoriteOutlinePath + favoriteInteriorPath);
  svg.append(fill, border);

  outline.replaceWith(icon);
  icon.append(outline, svg);

  bindFavoriteContrast(button, 'data-favorite-base-dark', button.dataset.favoriteBaseDarkAt);
  bindFavoriteContrast(button, 'data-favorite-model-dark', button.dataset.favoriteModelDarkAt);
}

document.querySelectorAll('button.product-favorite[aria-pressed]').forEach(initializeProductFavorite);

// 클릭하거나 키보드로 활성화한 상품만 찜 상태를 전환한다.
function toggleProductFavorite(event) {
  const button = event.target.closest('button.product-favorite[aria-pressed]');
  if (!button) return;

  const isFavorite = button.getAttribute('aria-pressed') === 'true';
  button.setAttribute('aria-pressed', String(!isFavorite));
}

document.addEventListener('click', toggleProductFavorite);

// 공통 푸터
// 푸터 로고를 누르면 즉시 맨 위로 이동하고 연결 대기 중인 링크의 기본 이동을 막는다.
function handleFooterLink(event) {
  const link = event.target.closest('.site-footer a');
  if (!link) return;

  if (link.hasAttribute('data-footer-back-to-top')) {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: 'instant' });
  } else if (link.getAttribute('href') === '#') {
    event.preventDefault();
  }
}

document.addEventListener('click', handleFooterLink);
