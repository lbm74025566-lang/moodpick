/* ==========================================================================
   오늘의 쇼핑 mood.pick — 상품 데이터 파일
   --------------------------------------------------------------------------
   ▶ 새 상품을 추가할 때는 아래 MOODPICK_PRODUCTS 배열 맨 위에
     { ... } 블록 하나만 복사해서 붙여넣으면 카드가 자동으로 만들어져요.
     (index.html 은 손댈 필요 없어요!)

   ▶ 필드 설명
     id            : 짧은 영문·숫자 아이디 (겹치지 않게! GA4 클릭 추적에 쓰여요)
     categories    : 카테고리 아이디 배열 (하나 이상)
                       "pick"   → 오늘의 픽
                       "outer"  → 데일리룩 · 아우터
                       "acc"    → 가방 · 신발 · 소품
                       "beauty" → 뷰티 · 홈 · 리빙
                       "travel" → 여행 · 투어 특가
     badge         : 카드 왼쪽 위 배지 문구 (선택, 없으면 카테고리명이 표시돼요)
     title         : 상품명 (브랜드커넥트에 적힌 그대로)
     subtitle      : 상품명 아래 한 줄 특징 설명 (선택)
     price         : 할인 적용 판매가 (숫자만, 원 단위) — 가격을 확인하지 못했으면 넣지 마세요.
                     그러면 카드에 "가격·옵션 링크에서 확인" 으로 표시돼요. (임의 가격 금지!)
     originalPrice : 정가 (숫자만 / 없으면 취소선 가격이 안 보여요)
     discountRate  : 할인율 % (숫자만 / 없으면 표시 안 함)
     rating        : 평점 (숫자 / 없으면 표시 안 함)
     reviewCount   : 리뷰 수 (숫자 / 없으면 표시 안 함)
     reviewNote    : 평점 옆에 보여 줄 리뷰 요약 문구 (선택, 예: "최근 6개월 5.0 · 리뷰 19건")
     image         : (선택) 상품 대표 사진 경로 — 예: "images/fur-jacket-outer.jpg"
                     넣으면 이 사진이 썸네일에 먼저 보이고, 아래 thumb 은 사진이 없을 때만 쓰여요.
     imageAlt      : (선택) 대표 사진 설명 문구 (화면에는 안 보이고 검색·스크린리더용)
     priceNote     : (선택) 판매가를 확인하지 못했을 때 가격 칸에 대신 보여 줄 문구
     thumb         : 썸네일 일러스트 종류 (사진이 없을 때 표시)
                       "winter-village" | "coat" | "bag" | "candle"
     link          : 브랜드커넥트에서 받은 naver.me 주소 그대로
     tags          : 검색에 쓰일 태그 (배열)
     disclosure    : 그 상품 링크의 공식 대가성 문구를 그대로 적어 주세요
                       · 쇼핑 커넥트 상품 → "이 포스팅은 네이버 쇼핑 커넥트 활동의 일환으로, 판매 발생 시 수수료를 제공받습니다."
                       · 여행 커넥트 상품 → "이 포스팅은 네이버 여행 커넥트 활동의 일환으로, 판매 발생 시 수수료를 제공받습니다."
     note          : 카드 하단 안내 문구 (선택)

   ※ 꼭 확인!
     1) link 는 브랜드커넥트에서 받은 주소를 "한 글자도 바꾸지 말고" 그대로 넣어 주세요.
     2) disclosure 에는 그 상품이 속한 커넥트(쇼핑 / 여행)의 공식 대가성 문구를 그대로 넣어 주세요.
     3) 확인하지 못한 가격은 추측해서 넣지 말고 price 를 비워 두세요.
   ========================================================================== */

window.MOODPICK_PRODUCTS = [
  {
    id: "samsung-bespoke-ai-fridge-009",
    categories: ["beauty", "pick"],
    badge: "오늘의 픽",
    title: "삼성공식파트너 문성전자 · 삼성 비스포크 AI 냉장고 4도어 1등급 에센셜 화이트(RM70F90M1ZD)",
    subtitle: "902L 대용량 상냉장·하냉동 4도어 · 에너지 소비효율 1등급 · 무료배송 · 네이버 희망일배송",
    price: 2375000,
    originalPrice: 2840000,
    discountRate: 16,
    rating: 4.9,
    reviewCount: 11243,
    reviewNote: "최근 6개월 4.88 · 리뷰 11,243건",
    image: "images/samsung-bespoke-fridge.png",
    imageAlt: "자연광이 드는 베이지 주방에 배치된 화이트 4도어 냉장고 연출 이미지",
    link: "https://naver.me/x52fSzP9",
    tags: ["삼성냉장고", "비스포크AI냉장고", "4도어냉장고", "1등급냉장고", "RM70F90M1ZD", "에센셜화이트", "홈리빙", "주방가전"],
    disclosure: "이 포스팅은 네이버 쇼핑 커넥트 활동의 일환으로, 판매 발생 시 수수료를 제공받습니다.",
    note: "※ AI 연출 이미지 · 무료배송 · 네이버 희망일배송 · 가격과 옵션은 버튼에서 확인해 주세요."
  },
  {
    id: "samsung-bespoke-ai-steam-ultra-008",
    categories: ["beauty", "pick"],
    badge: "오늘의 픽",
    title: "삼성공식파트너 우주 · 삼성 2026 신제품 비스포크 AI 스팀 울트라 올인원 로봇청소기 자동 물걸레 물 청소기",
    subtitle: "2026년형 흡입+물걸레 올인원 · 무료배송 · 네이버 희망일배송",
    price: 1740000,
    originalPrice: 1980000,
    discountRate: 12,
    rating: 4.85,
    reviewCount: 7361,
    reviewNote: "최근 6개월 4.85 · 리뷰 7,361건",
    image: "images/samsung-bespoke-robotvac.png",
    imageAlt: "자연광이 드는 거실에 놓인 화이트 올인원 로봇청소기와 스테이션 연출 이미지",
    link: "https://naver.me/F8lfxCV5",
    tags: ["로봇청소기", "물걸레로봇청소기", "올인원로봇청소기", "삼성비스포크", "비스포크AI스팀", "스팀울트라", "홈리빙", "가전", "삼성공식파트너우주"],
    disclosure: "이 포스팅은 네이버 쇼핑 커넥트 활동의 일환으로, 판매 발생 시 수수료를 제공받습니다.",
    note: "※ AI 연출 이미지 · 무료배송 · 네이버 희망일배송 · 가격과 옵션은 버튼에서 확인해 주세요."
  },
  {
    id: "infobell-maison-muffler-006",
    categories: ["acc", "pick"],
    badge: "오늘의 픽",
    title: "인포벨홈쇼핑 · 메종 루벨리에 인조 퍼 머플러 밍크터치 목도리 1+1세트",
    subtitle: "1+1세트 단일 옵션 · 무료배송 (평균 2일 이내 도착)",
    price: 29900,
    rating: 4.36,
    reviewCount: 11,
    reviewNote: "최근 6개월 4.5 · 리뷰 11건",
    image: "images/muffler-maison-1plus1.png",
    imageAlt: "다크 브라운과 토프 베이지 2색 인조 퍼 머플러 연출 이미지",
    link: "https://naver.me/FG3D9td4",
    tags: ["퍼머플러", "밍크터치", "목도리", "1+1세트", "겨울소품", "메종루벨리에", "인포벨홈쇼핑"],
    disclosure: "이 포스팅은 네이버 쇼핑 커넥트 활동의 일환으로, 판매 발생 시 수수료를 제공받습니다.",
    note: "※ AI 연출 이미지 · 1+1세트 단일 옵션(상세상 실버브라운·블랙브라운 연출) · 무료배송"
  },
  {
    id: "globalconsumer-inger-muffler-007",
    categories: ["acc", "pick"],
    badge: "오늘의 픽",
    title: "글로벌컨슈머 · 인저 퍼 머플러 부드러운 털 목도리 긴 밍크목도리 내추럴 퍼플 페럿",
    subtitle: "내추럴 퍼플 페럿 단일 옵션 · 무료배송 · 해외직배송(구매대행)",
    price: 46400,
    originalPrice: 77300,
    discountRate: 39,
    reviewCount: 0,
    reviewNote: "리뷰 등록 전 신상품",
    image: "images/muffler-inger-purple.png",
    imageAlt: "케이블 니트 위에 놓인 내추럴 퍼플 톤 인조 퍼 머플러 연출 이미지",
    link: "https://naver.me/GbyZVL54",
    tags: ["퍼머플러", "롱목도리", "밍크목도리", "퍼플페럿", "겨울코디", "해외직배송", "글로벌컨슈머"],
    disclosure: "이 포스팅은 네이버 쇼핑 커넥트 활동의 일환으로, 판매 발생 시 수수료를 제공받습니다.",
    note: "※ AI 연출 이미지"
  },
  {
    id: "brandcell-jeongdongjin-sunrise-003",
    categories: ["travel", "pick"],
    badge: "오늘의 픽",
    title: "브랜드셀 · 정동진 해돋이 당일치기 버스 국내 여행 무박 2일 투어 리무진 1+1",
    subtitle: "영등포구청역(22:00) · 서울역(22:30) · 잠실역(23:00) 탑승 · 무박 2일 일출 투어",
    price: 159000,
    originalPrice: 242000,
    discountRate: 34,
    rating: 5.0,
    reviewCount: 4,
    image: "images/jeongdongjin-bus.png",
    imageAlt: "동해 해안도로를 달리는 리무진 버스와 일출 바다 풍경",
    thumb: "winter-village",
    link: "https://naver.me/FYrSyotS",
    tags: ["정동진", "해돋이", "일출여행", "리무진버스", "1+1", "무박2일", "영등포구청역", "서울역", "잠실역", "브랜드셀"],
    disclosure: "이 포스팅은 네이버 여행 커넥트 활동의 일환으로, 판매 발생 시 수수료를 제공받습니다.",
    note: "※ AI 연출 이미지 · 1+1 기준 · 탑승 위치 및 출발 일정은 버튼에서 확인해 주세요."
  },
  {
    id: "sunmintour-sokcho-maremons-004",
    categories: ["travel", "pick"],
    badge: "오늘의 픽",
    title: "선민투어 · 속초 마레몬스호텔, 특급 오션뷰 객실에서 일출조망(대포항 앞 속초호텔)",
    subtitle: "강원 속초시 대포항 앞 오션뷰 · 예약 대기 상품 (영업일 기준 익일 안내)",
    price: 84000,
    originalPrice: 184000,
    discountRate: 54,
    rating: 4.86,
    reviewCount: 14,
    reviewNote: "최근 6개월 4.67 · 리뷰 14건",
    image: "images/sokcho-oceanview.jpg",
    imageAlt: "통창 너머 동해 바다 일출과 등대가 보이는 속초 오션뷰 호텔 객실",
    thumb: "winter-village",
    link: "https://naver.me/G2Y4Jwdr",
    tags: ["속초", "마레몬스호텔", "오션뷰", "일출조망", "대포항", "강원도호텔", "선민투어"],
    disclosure: "이 포스팅은 네이버 여행 커넥트 활동의 일환으로, 판매 발생 시 수수료를 제공받습니다.",
    note: "※ AI 연출 이미지 · 조식 불포함 · 예약 대기 상품(구매 익일 안내) · 최종 금액은 버튼에서 확인해 주세요."
  },
  {
    id: "indigotravel-fukuoka-yufuin-005",
    categories: ["travel", "pick"],
    badge: "오늘의 픽",
    title: "인디고트래블 · 후쿠오카 유후인 일일 버스투어 여행 온천 벳부 유후다케 히타 다자이후",
    subtitle: "A코스(유후인-히타-다자이후) / B코스(다자이후-벳부-유후인) · 4점 이상 리뷰 99%",
    price: 59000,
    originalPrice: 108000,
    discountRate: 45,
    rating: 4.95,
    reviewCount: 12580,
    reviewNote: "최근 6개월 4.97 · 리뷰 12,580건",
    image: "images/fukuoka-yufuin.jpg",
    imageAlt: "김이 피어오르는 일본 규슈 유후인 온천 마을의 이른 아침 풍경",
    thumb: "winter-village",
    link: "https://naver.me/xsZe6hKk",
    tags: ["후쿠오카", "유후인", "벳부", "유후다케", "히타", "다자이후", "버스투어", "일본온천", "인디고트래블"],
    disclosure: "이 포스팅은 네이버 여행 커넥트 활동의 일환으로, 판매 발생 시 수수료를 제공받습니다.",
    note: "※ AI 연출 이미지 · 코스·출발일 선택 필수 · 최종 금액은 버튼에서 확인해 주세요."
  },
  {
    id: "loosefit-crop-fur-jacket-002",
    categories: ["outer", "pick"],
    badge: "오늘의 픽",
    title: "타글 여성 겨울 루즈핏 오버핏 3온스 누빔 크롭 퍼 자켓",
    subtitle: "오버핏·크롭 기장으로 비율 살리는 핏 · 3온스 누빔 사양",
    originalPrice: 148000,
    priceNote: "정가 148,000원 · 할인가 링크 확인",
    rating: 4.95,
    reviewNote: "최근 6개월 5.0 · 리뷰 19건",
    image: "images/fur-jacket-outer.jpg",
    imageAlt: "옷걸이에 걸린 갈색 누빔 크롭 퍼 자켓 — 밝은 벽과 나무 벤치",
    thumb: "coat",
    link: "https://naver.me/x0OgHVQN",
    tags: ["퍼 자켓", "크롭 자켓", "누빔 자켓", "루즈핏", "오버핏", "3온스 누빔", "데일리룩", "아우터"],
    disclosure: "이 포스팅은 네이버 쇼핑 커넥트 활동의 일환으로, 판매 발생 시 수수료를 제공받습니다.",
    note: "※ AI 연출 이미지 · 가격과 옵션은 버튼을 누르면 네이버 상품 페이지에서 바로 확인할 수 있어요."
  },
  {
    id: "modetour-danang-banahills-001",
    categories: ["travel", "pick"],
    badge: "오늘의 픽",
    title: "모두투어 · [여행핫딜][출발확정][4성→5성호텔 무료UP] 다낭/바나힐/호이안 3박5일",
    subtitle: "트리니티항공 · 인천 19:00 출발 (2027.01.26) · 골든브릿지·바나힐·호이안 야경투어",
    price: 610130,
    originalPrice: 629000,
    discountRate: 3,
    reviewNote: "출발확정 · 예약 성사율 89%",
    image: "images/danang-banahills.jpg",
    imageAlt: "베트남 다낭 바나힐 산맥과 골든브릿지 풍경",
    thumb: "winter-village",
    link: "https://naver.me/FhuWJOAz",
    tags: ["다낭", "바나힐", "호이안", "3박5일", "골든브릿지", "바나힐테마파크", "케이블카", "투본강투어", "모두투어"],
    disclosure: "이 포스팅은 네이버 여행 커넥트 활동의 일환으로, 판매 발생 시 수수료를 제공받습니다.",
    note: "※ AI 연출 이미지 · 1인 기준 · 가이드/기사 경비 별도(성인 $40·소아 $30) · 최종 금액은 버튼에서 확인해 주세요."
  }

  /* ▼ 새 상품은 이 위치(배열 맨 위)에 붙여넣고 값만 바꾸면 돼요.
     아래 예시 블록을 통째로 복사해서, 맨 위와 맨 아래의 주석 표시를 지우고
     배열 안에 붙여넣은 다음 값만 바꾸면 돼요. (마지막 상품 뒤에는 쉼표 꼭!)

  { 
    id: "moodpick-item-003",
    categories: ["pick", "outer"],
    badge: "오늘의 픽",
    title: "브랜드명 · 상품명 그대로 적기",
    subtitle: "한 줄 특징 설명 (선택)",
    price: 29900,
    originalPrice: 42000,
    discountRate: 29,
    rating: 4.9,
    reviewCount: 120,
    thumb: "coat",
    link: "https://naver.me/XXXXXXXX",
    tags: ["검색어1", "검색어2"],
    disclosure: "이 포스팅은 네이버 쇼핑 커넥트 활동의 일환으로, 판매 발생 시 수수료를 제공받습니다.",
    note: "상품 정보·후기는 버튼을 누르면 네이버 상품 페이지에서 바로 확인할 수 있어요."
  }
  */
];

/* --------------------------------------------------------------------------
   아직 상품이 없는 카테고리에 보여 줄 "준비 중" 카드 설정
   - 상품이 등록된 카테고리(ex. outer)는 이 목록에서 빠져 있어요.
   - 링크를 다 채운 카테고리는 아래 목록에서 그 줄을 지워 주세요.
   -------------------------------------------------------------------------- */
window.MOODPICK_COMING_SOON = [];
