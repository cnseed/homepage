// =============================================
// 청농 - 상품 상세 페이지 렌더링
// =============================================

class ProductDetailPage {
  constructor() {
    this.productId = this.getProductIdFromUrl();
    this.product = null;
  }

  // URL에서 상품 ID 추출 (?id=lavender)
  getProductIdFromUrl() {
    const params = new URLSearchParams(window.location.search);
    return params.get("id");
  }

  // 상품 데이터 로드
  async loadProduct() {
    if (!this.productId) {
      this.showError("상품을 찾을 수 없습니다.");
      return;
    }

    try {
      const response = await fetch(`data/products/${this.productId}.json`);
      if (!response.ok) throw new Error("상품 데이터를 불러올 수 없습니다.");
      this.product = await response.json();
      this.render();
    } catch (error) {
      console.error(error);
      this.showError("상품 정보를 불러오는 중 오류가 발생했습니다.");
    }
  }

  // 가격 포맷팅
  formatPrice(price) {
    return price.toLocaleString("ko-KR");
  }

  // 에러 표시
  showError(message) {
    document.getElementById("productContent").innerHTML = `
      <div class="error-message">
        <p>${message}</p>
        <a href="index.html" class="back-link">← 홈으로 돌아가기</a>
      </div>
    `;
  }

  // 아이콘 SVG 반환
  getIcon(name) {
    const icons = {
      heart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
      </svg>`,
      eye: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
        <circle cx="12" cy="12" r="3"/>
      </svg>`,
      users: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>`,
    };
    return icons[name] || "";
  }

  // 페이지 렌더링
  render() {
    const p = this.product;

    // 페이지 타이틀 설정
    document.title = `${p.name} | 청농`;

    // 브레드크럼
    document.getElementById("breadcrumbCategory").textContent = p.categoryName;
    document.getElementById("breadcrumbCurrent").textContent = p.name;

    // 상품 타입에 따라 다른 렌더링
    if (p.type === "set") {
      this.renderSetProduct(p);
    } else {
      this.renderBasicProduct(p);
    }
  }

  // 기본 상품 렌더링 (허브, 씨앗 등)
  renderBasicProduct(p) {
    document.getElementById("productContent").innerHTML = `
      <!-- 상품 히어로 -->
      <section class="product-hero">
        <div class="product-gallery">
          <img src="${p.image}" alt="${p.name}" class="product-main-image" 
               onerror="this.src='https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&q=80'">
        </div>

        <div class="product-detail-info">
          <span class="product-category-tag">${p.categoryName}</span>
          <h1 class="product-detail-title">${p.name}</h1>
          <p class="product-subtitle">${p.nameEn} · ${p.tagline}</p>

          <div class="product-price-section">
            ${p.originalPrice ? `<span class="original-price">${this.formatPrice(p.originalPrice)}원</span>` : ""}
            <span class="product-detail-price">${this.formatPrice(p.price)}<small>원</small></span>
            ${p.originalPrice ? `<span class="discount-badge">${Math.round((1 - p.price / p.originalPrice) * 100)}%</span>` : ""}
          </div>

          <div class="product-actions">
            <button class="btn-primary">장바구니 담기</button>
            <button class="btn-secondary">바로 구매</button>
          </div>

          <!-- 스펙 테이블 -->
          ${
            p.specs
              ? `
          <div class="spec-section">
            <h3 class="spec-title">상품 정보</h3>
            <table class="spec-table">
              ${p.specs
                .map(
                  (spec) => `
                <tr>
                  <th>${spec.label}</th>
                  <td>${spec.value}</td>
                </tr>
              `
                )
                .join("")}
            </table>
          </div>
          `
              : ""
          }

          <!-- 특징 섹션 -->
          ${
            p.features
              ? `
          <div class="features-detail">
            <h3 class="spec-title">왜 '${p.name}'인가요?</h3>
            ${p.features
              .map(
                (feature) => `
              <div class="feature-item">
                <h4>${feature.title}</h4>
                <p>${feature.description}</p>
              </div>
            `
              )
              .join("")}
          </div>
          `
              : ""
          }
        </div>
      </section>

      <!-- 재배 방법 -->
      ${
        p.growingSteps
          ? `
        <section class="growing-section">
          <h2 class="growing-title">실패 없는 재배 방법</h2>
          <div class="growing-steps">
            ${p.growingSteps
              .map(
                (step) => `
              <div class="growing-step">
                <div class="step-number">${step.step}</div>
                <h4>${step.title}</h4>
                <p>${step.description}</p>
              </div>
            `
              )
              .join("")}
          </div>
        </section>
      `
          : ""
      }
    `;
  }

  // 세트 상품 렌더링
  renderSetProduct(p) {
    document.getElementById("productContent").innerHTML = `
      <!-- 히어로 배너 -->
      <section class="set-hero-banner">
        <div class="set-hero-content">
          <div class="set-hero-text">
            ${
              p.promoBadges
                ? `
            <div class="promo-badges">
              ${p.promoBadges
                .map(
                  (badge) => `
                <span class="promo-badge ${badge.type}">${badge.text}</span>
              `
                )
                .join("")}
            </div>
            `
                : ""
            }
            
            <h1 class="set-main-title">${p.name}<br>${p.nameEn}</h1>
            <p class="set-main-subtitle">${p.tagline}</p>
            
            <div class="set-price-section">
              ${p.originalPrice ? `<span class="original-price">${this.formatPrice(p.originalPrice)}원</span>` : ""}
              <span class="set-price">${this.formatPrice(p.price)}<small>원</small></span>
              ${p.originalPrice ? `<span class="discount-badge">${Math.round((1 - p.price / p.originalPrice) * 100)}%</span>` : ""}
            </div>
            
            ${
              p.hasPromoTimer
                ? `
            <div class="promo-timer">
              <p class="timer-label">특가 종료까지</p>
              <p class="timer-value" id="promoTimer">23:45:12</p>
            </div>
            `
                : ""
            }
            
            <div class="set-actions">
              <button class="btn-primary-large">장바구니 담기</button>
              <button class="btn-outline-large">바로 구매</button>
            </div>
          </div>
          
          <div class="set-hero-image">
            <img src="${p.image}" alt="${p.name}">
          </div>
        </div>
      </section>

      <!-- 핵심 가치 -->
      ${
        p.values
          ? `
      <section class="value-section">
        <div class="main-copy">
          <h2>${p.mainCopy}</h2>
          <p>${p.subCopy}</p>
        </div>
        
        <div class="value-cards">
          ${p.values
            .map(
              (value) => `
            <div class="value-card">
              <div class="value-icon">${this.getIcon(value.icon)}</div>
              <h3>${value.title}</h3>
              <p>${value.description}</p>
            </div>
          `
            )
            .join("")}
        </div>
      </section>
      `
          : ""
      }

      <!-- 차별화 포인트 -->
      ${
        p.whyUs
          ? `
      <section class="why-us-section">
        <div class="why-us-header">
          <h2>${p.whyUs.title}</h2>
        </div>
        
        <div class="why-us-grid">
          ${p.whyUs.points
            .map(
              (point) => `
            <div class="why-us-card">
              <h4>${point.title}</h4>
              <p>${point.description}</p>
            </div>
          `
            )
            .join("")}
        </div>
      </section>
      `
          : ""
      }

      <!-- 30일 타임라인 -->
      ${
        p.timeline
          ? `
      <section class="timeline-section">
        <div class="timeline-header">
          <h2>${p.timeline.title}</h2>
        </div>
        
        <div class="timeline">
          ${p.timeline.items
            .map(
              (item) => `
            <div class="timeline-item">
              <div class="timeline-content">
                <span class="timeline-day">${item.day}</span>
                <h4>${item.title}</h4>
                <p>${item.subtitle}<br>${item.description}</p>
              </div>
              <div class="timeline-dot"></div>
            </div>
          `
            )
            .join("")}
        </div>
      </section>
      `
          : ""
      }

      <!-- 구성품 -->
      ${
        p.components
          ? `
      <section class="components-section">
        <div class="components-header">
          <h2>${p.components.title}</h2>
        </div>
        
        <div class="components-grid">
          ${p.components.items
            .map(
              (item, index) => `
            <div class="component-card">
              <span class="component-number">${index + 1}</span>
              <h4>${item.name}</h4>
              <ul>
                ${item.details.map((detail) => `<li>${detail}</li>`).join("")}
              </ul>
            </div>
          `
            )
            .join("")}
        </div>
      </section>
      `
          : ""
      }

      <!-- 사용 방법 -->
      ${
        p.howTo
          ? `
      <section class="howto-section">
        <div class="howto-header">
          <h2>${p.howTo.title}</h2>
        </div>
        
        <div class="howto-steps">
          ${p.howTo.steps
            .map(
              (step) => `
            <div class="howto-step">
              <span class="step-badge">${step.step}</span>
              <h4>${step.title}</h4>
              <ol>
                ${step.items.map((item) => `<li>${item}</li>`).join("")}
              </ol>
              <p class="time">${step.time}</p>
            </div>
          `
            )
            .join("")}
        </div>
        
        ${
          p.howTo.tips
            ? `
        <div class="tips-box">
          <h4>재배 꿀팁</h4>
          <ul class="tips-list">
            ${p.howTo.tips.map((tip) => `<li>${tip}</li>`).join("")}
          </ul>
        </div>
        `
            : ""
        }
      </section>
      `
          : ""
      }

    `;

    // 프로모션 타이머 시작
    if (p.hasPromoTimer) {
      this.startPromoTimer();
    }
  }

  // 프로모션 타이머
  startPromoTimer() {
    const updateTimer = () => {
      const now = new Date();
      const midnight = new Date();
      midnight.setHours(24, 0, 0, 0);
      const diff = midnight - now;

      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      const timerEl = document.getElementById("promoTimer");
      if (timerEl) {
        timerEl.textContent = `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
      }
    };

    setInterval(updateTimer, 1000);
    updateTimer();
  }

  // 초기화
  init() {
    this.loadProduct();
    this.hideCurrentFromRecommended();
  }

  // 현재 상품을 추천 목록에서 숨기기
  hideCurrentFromRecommended() {
    const currentId = this.productId;
    const recommendedCards = document.querySelectorAll(".recommended-card");

    recommendedCards.forEach((card) => {
      if (card.dataset.current === currentId) {
        card.classList.add("hidden");
      }
    });
  }
}

// DOM 로드 완료 시 초기화
document.addEventListener("DOMContentLoaded", () => {
  const page = new ProductDetailPage();
  page.init();
});
