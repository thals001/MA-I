// ALL 추가 상품과 포트폴리오용 인기도 점수
const shopMoreProducts = [
  ['top', 'Typography Long Sleeve–Blue', '45,900', 73, 'long_sleeve_blue.png', 'long_sleeve_blue_model.jpg', { darkModelAt: '(min-width: 1289px)' }],
  ['top', 'Typography Long Sleeve–Brown', '45,900', 70, 'long_sleeve_cocoa.png', 'long_sleeve_cocoa_model.jpg', { darkBaseAt: '(max-width: 479px)' }],
  ['top', 'Typography Long Sleeve–Charcoal', '45,900', 90, 'Long Sleeve – Charcoal.png', 'long_sleeve_charcoal_model.jpg', { width: '91%', center: '52.62%', darkBaseAt: '(max-width: 471px)' }],
  ['top', 'Typography Long Sleeve–Black', '45,900', 86, 'long_sleeve_charcoal_lilac_gray.png', 'main_best1.jpg', { darkBaseAt: '(max-width: 479px)' }],
  ['acc', 'Pigment Washed Ball Cap-Dusty Blue', '49,000', 77, 'pigment_ball_cap_dusty_blue.png', 'pigment_ball_cap_dusty_blue_model.jpg', { darkBaseAt: '(min-width: 352px) and (max-width: 375px)' }],
  ['acc', 'Pigment Washed Ball Cap-Beige', '49,000', 72, 'pigment_ball_cap_beige.png', 'pigment_ball_cap_beige_model.jpg'],
  ['acc', 'Pigment Washed Ball Cap-Dusty Pink', '49,000', 95, 'Pigment Ball Cap-Dusty Pink.png', 'main_best8.jpg', { width: '92.4%' }],
  ['acc', 'Pigment Washed Ball Cap-Khaki', '49,000', 71, 'pigment_ball_cap_khaki.png', 'pigment_ball_cap_khaki_model.jpg'],
  ['acc', 'Pigment Washed Ball Cap-Charcoal', '49,000', 83, 'pigment_ball_cap_charcoal.png', 'pigment_ball_cap_charcoal_model.jpg', { darkBaseAt: '(min-width: 328px) and (max-width: 431px)' }],
  ['acc', 'Metal Corduroy Cap-Dusty Blue', '39,000', 76, 'metal_corduroy_cap_dusty_blue.png', 'metal_corduroy_cap_dusty_blue_model.jpg'],
  ['acc', 'Metal Corduroy Cap-Dark Grayish Green', '39,000', 69, 'metal_corduroy_cap_green.png', 'metal_corduroy_cap_green_model.jpg', { darkBaseAt: '(min-width: 328px) and (max-width: 431px)' }],
  ['acc', 'Metal Corduroy Cap-Dusty Plum', '39,000', 81, 'metal_corduroy_cap_lavender.png', 'metal_corduroy_cap_lavender_model.jpg', { darkBaseAt: '(min-width: 368px) and (max-width: 383px)' }],
  ['acc', 'Metal Corduroy Cap-Navy', '39,000', 68, 'metal_corduroy_cap_navy.png', 'metal_corduroy_cap_navy_model.jpg', { darkBaseAt: '(max-width: 439px)' }],
  ['acc', 'Metal Corduroy Cap-Black', '39,000', 67, 'metal_corduroy_cap_black.png', 'metal_corduroy_cap_black_model.jpg', { darkBaseAt: '(max-width: 439px)' }],
  ['acc', 'Jacquard Beanie-White', '39,000', 97, 'Jacquard Beanie-White.png', 'main_best7.jpg', { width: '89.1%' }],
  ['acc', 'Jacquard Beanie-Black', '39,000', 66, 'jacquard_beanie_black.png', 'jacquard_beanie_black_model.jpg', { darkBaseAt: '(min-width: 344px) and (max-width: 415px)' }],
  ['acc', 'Metal Knit Beanie – Ivory', '34,000', 98, 'Metal Knit Beanie – Ivory.png', 'metal_knit_beanie_ivory_model.jpg', { width: '102%', center: '42.85%' }],
  ['acc', 'Metal Knit Beanie – Brown', '34,000', 65, 'metal_knit_beanie_brown.png', 'metal_knit_beanie_brown_model.jpg', { darkBaseAt: '(min-width: 336px) and (max-width: 447px)' }],
  ['acc', 'Metal Knit Beanie – Black', '34,000', 64, 'metal_knit_beanie_black.png', 'metal_knit_beanie_black_model.jpg', { darkBaseAt: '(min-width: 336px) and (max-width: 447px)' }],
  ['bag', 'Pigment Washed Mini Tote Bag – Lavender', '74,000', 63, 'pigment_tote_bag_lavender.png', 'pigment_tote_bag_lavender_model.jpg'],
  ['bag', 'Pigment Washed Mini Tote Bag – Green', '74,000', 62, 'pigment_tote_bag_green.png', 'pigment_tote_bag_green_model.jpg'],
  ['bag', 'Pigment Washed Mini Tote Bag – Dusty Pink', '74,000', 61, 'pigment_tote_bag_pink.png', 'pigment_tote_bag_pink_model.jpg'],
  ['bag', 'Pigment Washed Mini Tote Bag – Blue', '74,000', 60, 'pigment_tote_bag_blue.png', 'pigment_tote_bag_blue_model.jpg'],
  ['bag', 'Pigment Washed Mini Tote Bag – Charcoal', '74,000', 100, 'Pigment Tote Bag – Charcoal.png', 'main_best9.jpg', { width: '101.2%', center: '48.53%', darkBaseAt: '(max-width: 391px)' }],
  ['bag', 'Pigment Washed Shoulder Bag – Lavender', '85,000', 59, 'pigment_shoulder_bag_lavender.png', 'pigment_shoulder_bag_lavender_model.jpg'],
  ['bag', 'Pigment Washed Shoulder Bag – Green', '85,000', 58, 'pigment_shoulder_bag_green.png', 'pigment_shoulder_bag_green_model.jpg'],
  ['bag', 'Pigment Washed Shoulder Bag – Blue', '85,000', 99, 'Pigment Shoulder Bag – Blue.png', 'pigment_shoulder_bag_blue_model.jpg', { width: '107.3%', center: '51.51%' }],
  ['bag', 'Pigment Washed Shoulder Bag – Brown', '85,000', 57, 'pigment_shoulder_bag_brown.png', 'pigment_shoulder_bag_brown_model.jpg', { darkBaseAt: '(max-width: 407px)' }],
  ['bag', 'Pigment Washed Shoulder Bag – Charcoal', '85,000', 56, 'pigment_shoulder_bag_charcoal.png', 'pigment_shoulder_bag_charcoal_model.jpg', { darkBaseAt: '(max-width: 399px)' }],
];

// 상품 더 보기
const shopBatchSize = 16;
const shopGrid = document.getElementById('shop-catalog-products');
const shopProductTemplate = document.getElementById('shop-product-template');
const shopMoreButton = document.querySelector('.shop-catalog__more-button');

// 화면에 쓰이는 가격 표기를 정렬용 숫자로 바꾼다.
function readShopPrice(price) {
  return Number(price.replace(/\D/g, ''));
}

// 포트폴리오용 등록일은 시안에서 앞선 상품부터 하루씩 차감한다.
const shopNewestRegistration = Date.parse('2026-12-16T00:00:00Z');
const shopDayInMilliseconds = 24 * 60 * 60 * 1000;
const shopProducts = [
  ...Array.from(shopGrid.children, card => ({
    category: card.dataset.category,
    price: readShopPrice(card.querySelector('.shop-product__price').textContent),
    popularity: Number(card.dataset.popularity),
    card,
  })),
  ...shopMoreProducts.map(([category, name, price, popularity, ...images]) => ({
    category,
    price: readShopPrice(price),
    popularity,
    details: [name, price, ...images],
  })),
].map((product, index) => ({
  ...product,
  registeredAt: shopNewestRegistration - index * shopDayInMilliseconds,
}));
let shopVisibleProducts = shopProducts;
let shopNextProduct = shopGrid.childElementCount;

// 공통 디자인을 사용하는 카드에 상품 정보와 상품컷·모델컷을 적용한다.
function createShopProduct([name, price, imagePath, modelPath, { width, center, darkBaseAt, darkModelAt } = {}]) {
  const card = shopProductTemplate.content.firstElementChild.cloneNode(true);
  const image = card.querySelector('.shop-product__image');
  image.src = `images/${imagePath}`;
  card.querySelector('.shop-product__model-image').src = `images/${modelPath}`;
  card.querySelector('.shop-product__name').textContent = name;
  card.querySelector('.shop-product__price').textContent = `KRW ${price}`;
  const favorite = card.querySelector('.shop-product__favorite');
  favorite.setAttribute('aria-label', `${name} 찜`);
  if (darkBaseAt) favorite.dataset.favoriteBaseDarkAt = darkBaseAt;
  if (darkModelAt) favorite.dataset.favoriteModelDarkAt = darkModelAt;
  initializeProductFavorite(favorite);

  if (width) {
    const media = card.querySelector('.shop-product__media');
    media.style.setProperty('--shop-image-width', width);
    if (center) media.style.setProperty('--shop-image-center', center);
  }

  return card;
}

// 이어지는 상품을 최대 16개 추가하고 마지막 묶음 뒤에는 MORE 버튼을 숨긴다.
function loadMoreShopProducts() {
  const nextProducts = shopVisibleProducts.slice(shopNextProduct, shopNextProduct + shopBatchSize);
  if (nextProducts.length === 0) return;

  const hadFocus = document.activeElement === shopMoreButton;
  const cards = nextProducts.map(product => (product.card ??= createShopProduct(product.details)));
  shopGrid.append(...cards);
  shopNextProduct += cards.length;

  if (hadFocus) {
    cards[0].querySelector('.shop-product__favorite').focus({ preventScroll: true });
  }
  shopMoreButton.hidden = shopNextProduct >= shopVisibleProducts.length;
}

shopMoreButton.addEventListener('click', loadMoreShopProducts);
shopMoreButton.hidden = shopNextProduct >= shopVisibleProducts.length;

// 카테고리 및 정렬
const shopToolbar = document.querySelector('.shop-toolbar');
const shopToolbarTitle = shopToolbar.querySelector('.shop-toolbar__title');
const shopControls = shopToolbar.querySelector('.shop-toolbar__controls');
const shopSortOrders = {
  newest: { field: 'registeredAt', direction: -1 },
  popular: { field: 'popularity', direction: -1 },
  'price-asc': { field: 'price', direction: 1 },
  'price-desc': { field: 'price', direction: -1 },
};
let shopCategory = 'all';
let shopSortOrder = null;
let shopOpenDropdown = null;

// 선택한 카테고리를 먼저 고르고 정렬한 뒤 첫 묶음을 표시한다.
function updateShopCatalog() {
  shopVisibleProducts = shopProducts.filter(product => shopCategory === 'all' || product.category === shopCategory);

  if (shopSortOrder) {
    const { field, direction } = shopSortOrder;
    shopVisibleProducts.sort((first, second) => direction * (first[field] - second[field]));
  }

  shopGrid.replaceChildren();
  shopNextProduct = 0;
  shopMoreButton.hidden = shopVisibleProducts.length === 0;
  loadMoreShopProducts();
}

// 드롭다운의 열림 상태와 메뉴에 접근할 수 있는 상태를 일치시킨다.
function setShopDropdownExpanded(dropdown, expanded) {
  dropdown.querySelector('.shop-toolbar__button').setAttribute('aria-expanded', String(expanded));
  dropdown.querySelector('.shop-dropdown__options').inert = !expanded;
}

// 기존 메뉴를 닫고 지정한 메뉴 하나만 연다.
function openShopDropdown(dropdown) {
  if (shopOpenDropdown) setShopDropdownExpanded(shopOpenDropdown, false);
  shopOpenDropdown = dropdown;
  if (shopOpenDropdown) setShopDropdownExpanded(shopOpenDropdown, true);
}

// 선택 표시와 버튼 문구를 갱신하고 해당 분류나 정렬을 적용한다.
function selectShopOption(dropdown, option) {
  const trigger = dropdown.querySelector('.shop-toolbar__button');
  const label = trigger.querySelector('.shop-toolbar__label');
  label.textContent = option.textContent;
  trigger.focus({ preventScroll: true });
  openShopDropdown(null);

  const previous = dropdown.querySelector('[aria-pressed="true"]');
  if (previous === option) return;

  previous?.setAttribute('aria-pressed', 'false');
  option.setAttribute('aria-pressed', 'true');

  if (dropdown.dataset.shopDropdown === 'category') {
    shopCategory = option.dataset.value;
    shopToolbarTitle.textContent = option.textContent;
  } else {
    label.lang = 'ko';
    shopSortOrder = shopSortOrders[option.dataset.value];
  }

  updateShopCatalog();
}

// 컨트롤 클릭으로 드롭다운을 토글하거나 항목 선택을 처리한다.
function handleShopControlsClick(event) {
  const button = event.target.closest('button:enabled');
  if (!button) return;

  const dropdown = button.closest('.shop-dropdown');
  if (button.classList.contains('shop-toolbar__button')) {
    openShopDropdown(shopOpenDropdown === dropdown ? null : dropdown);
  } else {
    selectShopOption(dropdown, button);
  }
}

// 메뉴 바깥을 누르면 열린 드롭다운을 닫는다.
function handleShopOutsideClick(event) {
  if (shopOpenDropdown && !shopOpenDropdown.contains(event.target)) openShopDropdown(null);
}

// Escape로 메뉴를 닫고 해당 버튼으로 초점을 돌린다.
function handleShopDropdownEscape(event) {
  if (event.key !== 'Escape' || !shopOpenDropdown) return;

  event.preventDefault();
  shopOpenDropdown.querySelector('.shop-toolbar__button').focus({ preventScroll: true });
  openShopDropdown(null);
}

shopControls.addEventListener('click', handleShopControlsClick);
shopControls.addEventListener('keydown', handleShopDropdownEscape);
document.addEventListener('click', handleShopOutsideClick);
