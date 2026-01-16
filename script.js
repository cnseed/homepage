// =============================================
// 청농 - 상품 데이터 및 기능
// =============================================

// 상품 데이터
const products = [
  // ⭐ 추천 상품 (상단 고정)
  {
    id: 16,
    name: "라벤다 씨앗",
    category: "herb",
    categoryName: "허브씨앗",
    description: "숙면과 휴식을 선사하는 프리미엄 허브",
    price: 4500,
    badge: "best",
    image: "images/lavender.jpg",
    detailPage: "product.html?id=lavender",
  },
  {
    id: 55,
    name: "사루비아",
    category: "flower",
    categoryName: "꽃 씨앗",
    description: "여름부터 가을까지 정원을 붉게 물들이는 정열의 꽃",
    price: 3000,
    badge: "new",
    image: "images/salvia.jpg",
    detailPage: "product.html?id=salvia",
  },
  {
    id: 53,
    name: "씨앗친구 성장일기",
    category: "set",
    categoryName: "새싹 세트",
    description: "30일 성장 프로젝트, 아이와 함께 자라는 기적",
    price: 29900,
    originalPrice: 39900,
    emoji: "🌱",
    badge: "best",
    detailPage: "product.html?id=kids-set",
  },

  // 채소 씨앗
  {
    id: 1,
    name: "청경채 씨앗",
    category: "vegetable",
    categoryName: "채소",
    description: "아삭아삭 식감이 좋은 청경채, 샐러드와 볶음요리에 최고",
    price: 2500,
    emoji: "🥬",
    badge: "best",
  },
  {
    id: 2,
    name: "당근 씨앗",
    category: "vegetable",
    categoryName: "채소",
    description: "달콤하고 영양 가득한 당근, 베란다 텃밭에 적합",
    price: 3000,
    emoji: "🥕",
    badge: null,
  },
  {
    id: 3,
    name: "토마토 씨앗",
    category: "vegetable",
    categoryName: "채소",
    description: "탱글탱글 방울토마토, 초보자도 쉽게 재배 가능",
    price: 3500,
    emoji: "🍅",
    badge: "new",
  },
  {
    id: 4,
    name: "오이 씨앗",
    category: "vegetable",
    categoryName: "채소",
    description: "시원하고 아삭한 오이, 여름철 필수 채소",
    price: 2800,
    emoji: "🥒",
    badge: null,
  },
  {
    id: 5,
    name: "고추 씨앗",
    category: "vegetable",
    categoryName: "채소",
    description: "매콤한 청양고추, 가정 텃밭의 필수품",
    price: 3200,
    emoji: "🌶️",
    badge: "best",
  },

  // 새싹 씨앗
  {
    id: 6,
    name: "무순 새싹 씨앗",
    category: "sprout",
    categoryName: "새싹",
    description: "알싸한 맛의 무순 새싹, 비빔밥 토핑으로 인기",
    price: 1500,
    emoji: "🌱",
    badge: null,
  },
  {
    id: 7,
    name: "브로콜리 새싹",
    category: "sprout",
    categoryName: "새싹",
    description: "영양소 풍부한 브로콜리 새싹, 건강식으로 최고",
    price: 2000,
    emoji: "🥦",
    badge: "best",
  },
  {
    id: 8,
    name: "알팔파 새싹",
    category: "sprout",
    categoryName: "새싹",
    description: "부드러운 식감의 알팔파, 샌드위치에 딱",
    price: 1800,
    emoji: "🌿",
    badge: null,
  },
  {
    id: 9,
    name: "해바라기 새싹",
    category: "sprout",
    categoryName: "새싹",
    description: "고소한 맛의 해바라기 새싹, 샐러드 토핑용",
    price: 2200,
    emoji: "🌻",
    badge: "new",
  },

  // 베이비 씨앗
  {
    id: 10,
    name: "베이비 상추",
    category: "baby",
    categoryName: "베이비 씨앗",
    description: "연하고 부드러운 베이비 상추, 샐러드용으로 최적",
    price: 2800,
    emoji: "🥗",
    badge: null,
  },
  {
    id: 11,
    name: "베이비 루꼴라",
    category: "baby",
    categoryName: "베이비 씨앗",
    description: "견과류 향이 나는 루꼴라, 피자와 파스타 토핑",
    price: 3200,
    emoji: "🌱",
    badge: "new",
  },
  {
    id: 12,
    name: "베이비 시금치",
    category: "baby",
    categoryName: "베이비 씨앗",
    description: "영양 만점 베이비 시금치, 스무디 재료로 인기",
    price: 2500,
    emoji: "🍃",
    badge: null,
  },

  // 허브 씨앗
  {
    id: 13,
    name: "바질 씨앗",
    category: "herb",
    categoryName: "허브씨앗",
    description: "향긋한 스위트 바질, 파스타와 피자에 필수",
    price: 3500,
    emoji: "🌿",
    badge: "best",
  },
  {
    id: 14,
    name: "로즈마리 씨앗",
    category: "herb",
    categoryName: "허브씨앗",
    description: "향이 진한 로즈마리, 고기 요리의 풍미를 더해줌",
    price: 4000,
    emoji: "🌲",
    badge: null,
  },
  {
    id: 15,
    name: "민트 씨앗",
    category: "herb",
    categoryName: "허브씨앗",
    description: "상쾌한 페퍼민트, 차와 칵테일에 활용",
    price: 3000,
    emoji: "🍃",
    badge: "new",
  },
  {
    id: 17,
    name: "타임 씨앗",
    category: "herb",
    categoryName: "허브씨앗",
    description: "요리에 깊은 풍미를 더하는 타임 허브",
    price: 3800,
    emoji: "🌱",
    badge: null,
  },

  // 꽃 씨앗
  {
    id: 18,
    name: "해바라기 씨앗",
    category: "flower",
    categoryName: "꽃 씨앗",
    description: "밝고 화사한 해바라기, 정원의 포인트",
    price: 2500,
    emoji: "🌻",
    badge: "best",
  },
  {
    id: 19,
    name: "코스모스 씨앗",
    category: "flower",
    categoryName: "꽃 씨앗",
    description: "가을의 낭만 코스모스, 다양한 색상 믹스",
    price: 2000,
    emoji: "🌸",
    badge: null,
  },
  {
    id: 20,
    name: "팬지 씨앗",
    category: "flower",
    categoryName: "꽃 씨앗",
    description: "사랑스러운 팬지, 화분 식물로 인기",
    price: 3000,
    emoji: "🌺",
    badge: "new",
  },
  {
    id: 21,
    name: "금잔화 씨앗",
    category: "flower",
    categoryName: "꽃 씨앗",
    description: "황금빛 금잔화, 천연 해충 퇴치 효과",
    price: 2200,
    emoji: "🌼",
    badge: null,
  },
  {
    id: 22,
    name: "장미 씨앗",
    category: "flower",
    categoryName: "꽃 씨앗",
    description: "우아한 미니 장미, 베란다 가든용",
    price: 5000,
    emoji: "🌹",
    badge: null,
  },

  // 잔디 씨앗
  {
    id: 23,
    name: "켄터키 블루그래스",
    category: "grass",
    categoryName: "잔디씨앗",
    description: "고급 잔디의 대명사, 푸른 잔디밭 조성",
    price: 15000,
    emoji: "🌱",
    badge: "best",
  },
  {
    id: 24,
    name: "페레니얼 라이그래스",
    category: "grass",
    categoryName: "잔디씨앗",
    description: "빠른 발아와 강한 생명력의 잔디",
    price: 12000,
    emoji: "🌿",
    badge: null,
  },
  {
    id: 25,
    name: "클로버 씨앗",
    category: "grass",
    categoryName: "잔디씨앗",
    description: "행운의 클로버, 자연 친화적 잔디 대안",
    price: 8000,
    emoji: "🍀",
    badge: "new",
  },

  // 대용량
  {
    id: 26,
    name: "대용량 상추 믹스 (1kg)",
    category: "bulk",
    categoryName: "대용량",
    description: "농장용 대용량 상추 씨앗, 다양한 품종 믹스",
    price: 45000,
    emoji: "📦",
    badge: "best",
  },
  {
    id: 27,
    name: "대용량 새싹 세트 (500g)",
    category: "bulk",
    categoryName: "대용량",
    description: "식당 및 카페용 새싹 씨앗 대용량 패키지",
    price: 35000,
    emoji: "🌱",
    badge: null,
  },
  {
    id: 28,
    name: "대용량 잔디 (5kg)",
    category: "bulk",
    categoryName: "대용량",
    description: "넓은 정원용 잔디 씨앗, 100평 기준",
    price: 85000,
    emoji: "🏡",
    badge: null,
  },

  // 식물 영양제
  {
    id: 29,
    name: "만능 식물 영양제",
    category: "nutrient",
    categoryName: "식물 영양제",
    description: "모든 식물에 사용 가능한 종합 영양제",
    price: 12000,
    emoji: "💧",
    badge: "best",
  },
  {
    id: 30,
    name: "새싹 전용 영양제",
    category: "nutrient",
    categoryName: "식물 영양제",
    description: "새싹 재배에 최적화된 미네랄 영양제",
    price: 8500,
    emoji: "🧪",
    badge: null,
  },
  {
    id: 31,
    name: "꽃 피우는 영양제",
    category: "nutrient",
    categoryName: "식물 영양제",
    description: "개화 촉진 성분 함유, 더 풍성한 꽃을 위해",
    price: 15000,
    emoji: "🌸",
    badge: "new",
  },
  {
    id: 32,
    name: "유기농 액비",
    category: "nutrient",
    categoryName: "식물 영양제",
    description: "100% 천연 유기농 액체 비료",
    price: 18000,
    emoji: "🌿",
    badge: null,
  },

  // 살충제
  {
    id: 33,
    name: "친환경 해충 스프레이",
    category: "pesticide",
    categoryName: "살충제",
    description: "님 오일 성분, 유기농 인증 친환경 제품",
    price: 9500,
    emoji: "🍃",
    badge: "best",
  },
  {
    id: 34,
    name: "진딧물 퇴치제",
    category: "pesticide",
    categoryName: "살충제",
    description: "진딧물 전문 퇴치, 식물에 안전한 성분",
    price: 7500,
    emoji: "🐛",
    badge: null,
  },
  {
    id: 35,
    name: "달팽이 기피제",
    category: "pesticide",
    categoryName: "살충제",
    description: "자연 성분으로 달팽이를 안전하게 퇴치",
    price: 8000,
    emoji: "🐌",
    badge: null,
  },
  {
    id: 36,
    name: "종합 해충 퇴치제",
    category: "pesticide",
    categoryName: "살충제",
    description: "다양한 해충을 한번에 퇴치하는 만능 제품",
    price: 12500,
    emoji: "🛡️",
    badge: "new",
  },

  // 원예자재
  {
    id: 37,
    name: "프리미엄 배양토 (10L)",
    category: "supplies",
    categoryName: "원예자재",
    description: "영양 가득한 프리미엄 배양토, 통기성 우수",
    price: 8000,
    emoji: "🪴",
    badge: "best",
  },
  {
    id: 38,
    name: "펄라이트 (5L)",
    category: "supplies",
    categoryName: "원예자재",
    description: "배수와 통기성 개선을 위한 원예용 펄라이트",
    price: 5500,
    emoji: "⚪",
    badge: null,
  },
  {
    id: 39,
    name: "코코피트 (10L)",
    category: "supplies",
    categoryName: "원예자재",
    description: "친환경 코코넛 껍질 배지, 수경재배에 적합",
    price: 7000,
    emoji: "🥥",
    badge: null,
  },
  {
    id: 40,
    name: "원예용 가위",
    category: "supplies",
    categoryName: "원예자재",
    description: "정밀한 가지치기를 위한 스테인리스 가위",
    price: 12000,
    emoji: "✂️",
    badge: null,
  },
  {
    id: 41,
    name: "미니 삽 & 호미 세트",
    category: "supplies",
    categoryName: "원예자재",
    description: "화분 작업용 미니 원예 도구 3종 세트",
    price: 15000,
    emoji: "🔧",
    badge: "new",
  },

  // 화분받침대
  {
    id: 42,
    name: "원형 화분받침대 (소)",
    category: "pot",
    categoryName: "화분받침대",
    description: "지름 15cm, 플라스틱 소재의 가벼운 받침대",
    price: 1500,
    emoji: "⭕",
    badge: null,
  },
  {
    id: 43,
    name: "원형 화분받침대 (중)",
    category: "pot",
    categoryName: "화분받침대",
    description: "지름 20cm, 배수 홈이 있는 디자인",
    price: 2500,
    emoji: "🔵",
    badge: null,
  },
  {
    id: 44,
    name: "테라코타 받침대",
    category: "pot",
    categoryName: "화분받침대",
    description: "고급스러운 테라코타 소재, 인테리어용",
    price: 8000,
    emoji: "🟤",
    badge: "best",
  },
  {
    id: 45,
    name: "이동식 화분 받침대",
    category: "pot",
    categoryName: "화분받침대",
    description: "바퀴 달린 이동식 받침대, 대형 화분용",
    price: 18000,
    emoji: "🛞",
    badge: "new",
  },

  // 한방약초
  {
    id: 46,
    name: "도라지 씨앗",
    category: "herbal",
    categoryName: "한방약초",
    description: "기관지 건강에 좋은 도라지, 가정 재배용",
    price: 4500,
    emoji: "💜",
    badge: "best",
  },
  {
    id: 47,
    name: "당귀 씨앗",
    category: "herbal",
    categoryName: "한방약초",
    description: "혈액 순환에 좋은 당귀, 약초차 재료",
    price: 5500,
    emoji: "🌿",
    badge: null,
  },
  {
    id: 48,
    name: "쑥 씨앗",
    category: "herbal",
    categoryName: "한방약초",
    description: "다양한 효능의 쑥, 떡과 차에 활용",
    price: 3500,
    emoji: "🍃",
    badge: null,
  },
  {
    id: 49,
    name: "황기 씨앗",
    category: "herbal",
    categoryName: "한방약초",
    description: "면역력 강화에 좋은 황기, 보양식 재료",
    price: 6000,
    emoji: "🌱",
    badge: "new",
  },
  {
    id: 50,
    name: "구기자 씨앗",
    category: "herbal",
    categoryName: "한방약초",
    description: "눈 건강에 좋은 구기자, 약재 및 차로 활용",
    price: 5000,
    emoji: "🔴",
    badge: null,
  },

  // 새싹 세트
  {
    id: 51,
    name: "초보자 새싹 키트",
    category: "set",
    categoryName: "새싹 세트",
    description: "용기, 씨앗 3종, 설명서 포함 입문자 세트",
    price: 15000,
    emoji: "🎁",
    badge: "best",
  },
  {
    id: 52,
    name: "프리미엄 새싹 재배 세트",
    category: "set",
    categoryName: "새싹 세트",
    description: "자동 급수 트레이, 씨앗 5종, LED 조명 포함",
    price: 45000,
    emoji: "✨",
    badge: "new",
  },
  {
    id: 54,
    name: "미식가 새싹 세트",
    category: "set",
    categoryName: "새싹 세트",
    description: "요리에 활용하기 좋은 고급 새싹 7종 세트",
    price: 28000,
    emoji: "👨‍🍳",
    badge: null,
  },
];

// 장바구니 상태
let cart = [];

// DOM 요소
const productsGrid = document.getElementById("productsGrid");
const categoryTabs = document.querySelectorAll(".category-tab");
const cartCountEl = document.querySelector(".cart-count");

// 가격 포맷팅
function formatPrice(price) {
  return price.toLocaleString("ko-KR");
}

// 상품 카드 생성
function createProductCard(product, index) {
  const card = document.createElement("div");
  card.className = "product-card";
  card.style.animationDelay = `${index * 0.1}s`;

  // 상세 페이지가 있으면 클릭 가능하게
  if (product.detailPage) {
    card.classList.add("clickable");
    card.addEventListener("click", (e) => {
      if (!e.target.classList.contains("add-to-cart")) {
        window.location.href = product.detailPage;
      }
    });
  }

  let badgeHtml = "";
  if (product.badge) {
    const badgeText =
      product.badge === "new" ? "NEW" : product.badge === "best" ? "BEST" : "";
    badgeHtml = `<span class="product-badge ${product.badge}">${badgeText}</span>`;
  }

  // 이미지가 있으면 이미지 표시, 없으면 이모지 표시
  const imageContent = product.image
    ? `<img src="${product.image}" alt="${product.name}" class="product-img">`
    : `<span class="product-emoji">${product.emoji}</span>`;

  card.innerHTML = `
        <div class="product-image">
            ${badgeHtml}
            ${imageContent}
        </div>
        <div class="product-info">
            <span class="product-category">${product.categoryName}</span>
            <h3 class="product-name">${product.name}</h3>
            <p class="product-desc">${product.description}</p>
            <div class="product-footer">
                <span class="product-price">${formatPrice(product.price)}<small>원</small></span>
                <button class="add-to-cart" data-id="${product.id}" title="장바구니에 담기">+</button>
            </div>
        </div>
    `;

  return card;
}

// 상품 렌더링
function renderProducts(category = "all") {
  const filtered =
    category === "all"
      ? products
      : products.filter((p) => p.category === category);

  productsGrid.innerHTML = "";

  filtered.forEach((product, index) => {
    const card = createProductCard(product, index);
    productsGrid.appendChild(card);
  });

  // 장바구니 버튼 이벤트 연결
  document.querySelectorAll(".add-to-cart").forEach((btn) => {
    btn.addEventListener("click", handleAddToCart);
  });
}

// 장바구니에 추가
function handleAddToCart(e) {
  const productId = parseInt(e.target.dataset.id);
  const product = products.find((p) => p.id === productId);

  if (product) {
    const existingItem = cart.find((item) => item.id === productId);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }

    updateCartCount();
    showAddedAnimation(e.target);
  }
}

// 장바구니 개수 업데이트
function updateCartCount() {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCountEl.textContent = totalItems;
  cartCountEl.style.transform = "scale(1.3)";
  setTimeout(() => {
    cartCountEl.style.transform = "scale(1)";
  }, 200);
}

// 추가 애니메이션
function showAddedAnimation(button) {
  button.textContent = "✓";
  button.style.background = "var(--color-sage)";

  setTimeout(() => {
    button.textContent = "+";
    button.style.background = "";
  }, 1000);
}

// 카테고리 탭 클릭 처리
function handleCategoryClick(e) {
  const category = e.target.dataset.category;

  // 활성 탭 변경
  categoryTabs.forEach((tab) => tab.classList.remove("active"));
  e.target.classList.add("active");

  // 상품 필터링
  renderProducts(category);
}

// 스크롤 시 헤더 스타일 변경
function handleScroll() {
  const header = document.querySelector(".header");
  if (window.scrollY > 50) {
    header.style.boxShadow = "0 4px 20px rgba(45, 58, 46, 0.1)";
  } else {
    header.style.boxShadow = "none";
  }
}

// 부드러운 스크롤 네비게이션
function setupSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        const headerHeight = document.querySelector(".header").offsetHeight;
        const targetPosition = target.offsetTop - headerHeight;
        window.scrollTo({
          top: targetPosition,
          behavior: "smooth",
        });
      }
    });
  });
}

// 초기화
function init() {
  // 상품 렌더링
  renderProducts();

  // 카테고리 탭 이벤트
  categoryTabs.forEach((tab) => {
    tab.addEventListener("click", handleCategoryClick);
  });

  // 스크롤 이벤트
  window.addEventListener("scroll", handleScroll);

  // 부드러운 스크롤 설정
  setupSmoothScroll();
}

// DOM 로드 완료 시 초기화
document.addEventListener("DOMContentLoaded", init);
