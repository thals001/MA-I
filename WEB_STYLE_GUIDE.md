# 웹 스타일 가이드

메인, ABOUT, SHOP, LOOKBOOK, COMMUNITY 5개 페이지의 HTML 요소에 적용되는 CSS를 정리했다. 선택·호버·펼침 상태를 포함하며, 색상 집계는 CSS가 지정한 값으로 한정한다.

## 컬러

| 용도 | HEX | 적용 위치 |
|---|---|---|
| 기본 배경과 밝은 요소 | `#FFFFFF` | 메인 섹션·서브페이지·푸터·SHOP 드롭다운 배경, ABOUT 브랜드 디테일 글자, 어두운 상품 이미지 위 찜 아이콘 |
| 기본 글자 | `#333333` | 메인 제목·상품 정보, ABOUT 제목, SHOP·COMMUNITY 글자, LOOKBOOK 제목·스크롤 안내 |
| 진한 글자와 아이콘 | `#000000` | 공통 푸터, ABOUT 슬로건·본문, 공지 본문, 기본 찜 아이콘, Q&A 자물쇠 |
| 헤더와 포커스 | `#1F2530` | 헤더 메뉴, 메인 모바일 햄버거 아이콘, 헤더·COMMUNITY 키보드 포커스 테두리 |
| 브랜드 강조 | `#8499AC` | 메인 로딩 화면과 ABOUT 브랜드 디테일 배경, SHOP 옵션 호버·선택 글자와 체크 표시 |
| 콘텐츠 배경 | `#717D89`, `#D7E0E9`, `#9C9C9C` | 각각 BEST ITEM 영상 영역, 메인 룩북 배경 이미지 아래 바탕색, 스타일링 카드 |
| 메인 룩북 버튼 | `#65798B`, `#465B70`, `#263B4D` | 각각 기본 글자, 호버 글자·키보드 포커스 테두리, 선택 글자·표시선 |
| 재생·진행 표시 | `#D9D9D9`, `#9C9C9C`, `#E2E2E2` | 각각 스타일링 재생 삼각형, BEST ITEM 진행 막대, 진행 막대 트랙 |
| SHOP 보조 요소 | `#737373`, `#CCCCCC` | 각각 카테고리·필터 화살표, 펼친 드롭다운 상단 구분선 |
| COMMUNITY 배경 | `#D4DFEA`, `#E8E8E8` | 각각 강조 공지 배경, REVIEW·Q&A 표 머리글 배경 |
| COMMUNITY 구분선 | `#999999`, `#83898E`, `#8D8D8D`, `#BFBFBF` | 각각 목록 구분선, 강조 공지 구분선, REVIEW 표 머리글 구분선, 현재 페이지 번호 밑줄 |
| 모바일 푸터 구분선 | `#E7E7E7` | 메인 푸터 상단과 이용 안내 링크 위 |

`#E2E2E2`와 `#E7E7E7`은 CSS의 `color-mix()` 결과를 HEX로 반올림한 값이다.

## 폰트와 타이포그래피

기본 폰트는 **Pretendard → system-ui → sans-serif**다. `.font-en`이 적용된 요소는 **Space Grotesk → Pretendard → system-ui → sans-serif** 순으로 사용한다. 아래 크기와 줄 높이는 브라우저 기본 루트 크기 `16px` 기준이다.

| 용도 | 적용 위치 | 폰트 | 크기 | 굵기 | 줄 높이 |
|---|---|---|---:|---:|---:|
| 페이지 제목 | ABOUT US | Pretendard | 20px | 500 | 24px |
| 페이지 제목 | SHOP의 ALL·선택 카테고리 | Pretendard | 22px | 600 | 28px |
| 페이지 제목 | LOOKBOOK | Pretendard | 22px | 500 | 32px |
| 섹션 제목 | NEW ARRIVAL / BEST ITEM, PC | Space Grotesk | 24px | 700 | 30px |
| 섹션 제목 | ABOUT 브랜드 스토리 / 아이덴티티 제목·태그라인 | Space Grotesk | 40px / 45px | 700 | 58px / 55px |
| 대형 장식 제목 | ABOUT의 LOOK A LITTLE CLOSER | Space Grotesk | 최대 304px | 700 | `1` |
| 슬로건 | ABOUT 영문 / 한글 | Space Grotesk / Pretendard | 20px / 15px | 600 / 400 | 28px / 22px |
| 본문 | ABOUT 브랜드 설명 | Pretendard | 16px | 400 | 22px |
| 캡션·안내 | ABOUT 디테일 캡션 / LOOKBOOK 스크롤 안내 | Space Grotesk | 최대 16px / 16px | 500 | `1.375` / 20px |
| 상품 정보 | 메인 상품명 / 가격 | Pretendard | 12px / 14px | 400 / 500 | 18px / 21px |
| 상품 정보 | SHOP 상품명 / 가격 | Pretendard | 12px / 14px | 400 / 500 | 18px / 20px |
| 메뉴 | 공통 헤더, PC | Pretendard | 16px | 500 | 24px |
| 버튼 | 메인 룩북 F/W 선택, PC | Space Grotesk | 약 12.8–24px | 기본 400 · 호버 500 · 선택 600 | `1.25` |
| 버튼 | SHOP 카테고리·필터 / 펼친 옵션 / MORE | Pretendard | PC 15px / 14px / 13.2px | 400 / 기본 400·선택 600 / 400 | 24px / 17.5px / 14px |
| 탭 | COMMUNITY의 NOTICE·REVIEW·Q&A | Pretendard | 18px | 기본 400 · 선택 600 | 20px |
| 공지 제목 | 일반 공지 / 상단 강조 공지 | Pretendard | 14px | 400 / 600 | 21px |
| 공지 소제목·본문 | 공지 펼침 내용 | Pretendard | 12px | 소제목 500, 마지막 공지 소제목과 본문 400 | 기본 18px, 배송 안내 일부 16–17px |
| 게시판 목록 | REVIEW 표·Q&A 표 머리글 / Q&A 본문 / 페이지 번호 | Pretendard | 12px / 14px / 12px | 400 | 18px / 21px / 16px |
| 푸터 | 회사 정보·소셜·이용 안내 | Pretendard | 12px | 400 | 22px |

기본 본문은 **12px / 400 / 줄 높이 `1.5`**다. 기본 자간은 `normal`이다. ABOUT 디테일 캡션에는 `0.05em`이 적용되며, SHOP 필터는 정렬 선택 후 라벨이 한글로 바뀌면 `-0.025em`이 적용된다.

## 화면 너비에 따라 달라지는 글자 크기

| 용도 | PC `1024px 초과` | 태블릿 `601–1024px` | 모바일 `600px 이하` |
|---|---:|---:|---:|
| 메인 헤더 메뉴 | 16px | 11–13px 범위 | 텍스트 메뉴 숨김, 햄버거 아이콘 표시 |
| 서브페이지 헤더 메뉴 | 16px | 11–13px 범위 | 13px |
| NEW ARRIVAL 제목 | 24px | 24px | 18px |
| BEST ITEM 제목 | 24px | 화면에서 숨김 | 화면에서 숨김 |
| 메인 룩북 F/W 버튼 | 약 12.8–24px | 20px | 13px |
| SHOP 카테고리·필터 버튼 | 15px | 15px | 14px |

ABOUT 디테일의 대형 제목과 캡션은 섹션 너비와 높이에 따라 연속적으로 크기가 바뀐다. 상품명·가격, SHOP·LOOKBOOK 페이지 제목, COMMUNITY 텍스트와 푸터는 화면 너비가 바뀌어도 위 표의 크기를 유지한다.
