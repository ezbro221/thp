const appState = {
  route: "home",
  role: "student",
  loggedIn: false,
  userName: "Guest Mode",
  selectedMentorId: 1,
  selectedDate: "4월 25일 금",
  selectedTime: "19:00",
  selectedProductId: "strategy",
  membershipActive: false,
  bookings: [],
  uploads: [{ name: "portfolio_v2.pdf", school: "Parsons School of Design", major: "Industrial Design" }],
  lastReviewRequest: null,
  communityOpened: false,
  newsletterSeen: false,
};

const mentors = [
  {
    id: 1,
    name: "Ari Kim",
    school: "RISD",
    major: "산업디자인",
    intro: "제품 스토리텔링과 프로세스 정리에 강한 RISD 출신 멘토",
    price: 220000,
    focus: ["Industrial Design", "Portfolio Narrative", "Interview"],
    history: ["RISD Industrial Design BFA", "뉴욕 디자인 스튜디오 6년", "합격 멘토링 140건+"],
    review: "문제 정의를 작품 안에 녹여주는 방식이 명확해서 방향이 바로 잡혔어요.",
  },
  {
    id: 2,
    name: "Mina Park",
    school: "Parsons",
    major: "패션디자인",
    intro: "브랜드 세계관과 컬렉션 흐름 설계를 함께 보는 Parsons 멘토",
    price: 240000,
    focus: ["Fashion Design", "Brand Story", "Lookbook"],
    history: ["Parsons School of Design BFA", "패션 브랜드 컨설턴트", "합격 포트폴리오 90건+"],
    review: "무드보드가 왜 약했는지 정확히 짚어주셔서 컬렉션 방향이 선명해졌습니다.",
  },
  {
    id: 3,
    name: "Daniel Lee",
    school: "Pratt",
    major: "그래픽디자인",
    intro: "브랜드 시스템과 편집 감도를 동시에 끌어올리는 Pratt 멘토",
    price: 210000,
    focus: ["Graphic Design", "Editorial", "Visual System"],
    history: ["Pratt Institute BFA", "브랜딩 스튜디오 아트디렉터", "포폴 리빌드 프로젝트 120건+"],
    review: "작품 자체보다 배열과 문맥이 중요하다는 걸 처음 이해했어요.",
  },
  {
    id: 4,
    name: "Sora Choi",
    school: "SVA",
    major: "일러스트레이션",
    intro: "캐릭터성과 세계관을 입학사정관 관점에서 정리해주는 SVA 멘토",
    price: 190000,
    focus: ["Illustration", "Character World", "Essay"],
    history: ["School of Visual Arts BFA", "프리랜서 일러스트레이터", "SVA/SCAD 합격 다수"],
    review: "산만했던 작업이 하나의 시리즈로 묶이며 전체 포폴 완성도가 올라갔습니다.",
  },
];

const classes = [
  { id: "class-1", title: "포트폴리오 마스터클래스", mentor: "Ari Kim", price: 189000, theme: "thumb-a" },
  { id: "class-2", title: "SOP 작성법", mentor: "Sora Choi", price: 129000, theme: "thumb-b" },
  { id: "class-3", title: "미대 면접 준비반", mentor: "Daniel Lee", price: 99000, theme: "thumb-c" },
];

const storeItems = [
  { id: "store-1", title: "합격 포트폴리오 번들", mentor: "Parsons / RISD", price: 59000, theme: "thumb-d" },
  { id: "store-2", title: "에세이 예시 30선", mentor: "SVA / Pratt", price: 39000, theme: "thumb-a" },
  { id: "store-3", title: "포트폴리오 템플릿 키트", mentor: "Admission Lab", price: 49000, theme: "thumb-c" },
  { id: "store-4", title: "입시 분석 리포트", mentor: "2026 시즌", price: 29000, theme: "thumb-b" },
];

const bookingDates = ["4월 25일 금", "4월 26일 토", "4월 27일 일", "4월 29일 화", "4월 30일 수"];
const bookingTimes = ["10:00", "13:00", "16:00", "19:00", "21:00"];
const bookingProducts = [
  { id: "quick", title: "빠른 리뷰", description: "20분 핵심 피드백 + 요약 노트", price: 119000 },
  { id: "strategy", title: "전략 상담", description: "40분 학교별 방향 설계 + 업셀 제안", price: 220000 },
  { id: "deep", title: "집중 코칭", description: "60분 심화 리뷰 + 액션 플랜", price: 320000 },
];

const viewTitles = {
  home: "대표 시연용 웹 프로토타입",
  login: "로그인 / 회원가입 데모",
  mentors: "멘토 리스트",
  "mentor-detail": "멘토 상세",
  booking: "예약 / 결제 흐름",
  classes: "VOD 강의",
  store: "자료 스토어",
  membership: "멤버십 / 커뮤니티",
  results: "합격 사례",
  upload: "포트폴리오 업로드",
  review: "리뷰 결과",
  dashboard: "마이페이지",
};

const currency = new Intl.NumberFormat("ko-KR");

function routeTo(route) {
  appState.route = route;
  document.querySelectorAll(".view").forEach((view) => view.classList.remove("active"));
  const activeView = document.getElementById(`view-${route}`);
  if (activeView) activeView.classList.add("active");

  document.querySelectorAll(".nav-link").forEach((button) => {
    button.classList.toggle("active", button.dataset.route === route);
  });

  const pageTitle = document.getElementById("page-title");
  pageTitle.textContent = viewTitles[route] || "The Portfolio";
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("visible"), 2200);
}

function formatPrice(value) {
  return `${currency.format(value)}원`;
}

function ensureLoggedIn(preferredRole = "student") {
  if (appState.loggedIn) return true;
  appState.loggedIn = true;
  appState.role = preferredRole;
  appState.userName = preferredRole === "mentor" ? "Mentor Demo" : "Student Demo";
  updateHeaderUser();
  renderDashboard();
  return true;
}

function getSelectedMentor() {
  return mentors.find((mentor) => mentor.id === appState.selectedMentorId) || mentors[0];
}

function renderMentors() {
  const grid = document.getElementById("mentor-grid");
  grid.innerHTML = mentors
    .map(
      (mentor) => `
        <article class="mentor-card">
          <div class="mentor-card-top">
            <div class="mentor-meta">
              <div class="mentor-badge">${mentor.school}</div>
              <div>
                <h4>${mentor.name}</h4>
                <p>${mentor.school} ${mentor.major}</p>
              </div>
            </div>
            <div class="mentor-price">${formatPrice(mentor.price)}</div>
          </div>
          <p>${mentor.intro}</p>
          <div class="tag-row">
            ${mentor.focus.map((item) => `<span class="tag">${item}</span>`).join("")}
          </div>
          <div class="hero-actions">
            <button class="primary-button mentor-detail-btn" data-mentor-id="${mentor.id}">프로필 보기</button>
            <button class="secondary-button mentor-book-btn" data-mentor-id="${mentor.id}">상담 예약</button>
          </div>
        </article>
      `,
    )
    .join("");
}

function renderMentorDetail() {
  const mentor = getSelectedMentor();
  const panel = document.getElementById("mentor-detail-panel");
  panel.innerHTML = `
    <div class="detail-header">
      <div class="detail-profile">
        <div class="detail-avatar">${mentor.school}</div>
        <div>
          <p class="eyebrow">Mentor Detail</p>
          <h3>${mentor.name}</h3>
          <p>${mentor.school} ${mentor.major}</p>
        </div>
      </div>
      <div class="hero-actions">
        <button class="secondary-button" data-route="mentors">목록으로</button>
        <button class="primary-button" id="detail-book-button">예약하기</button>
      </div>
    </div>
    <div class="detail-grid">
      <div class="detail-section">
        <div class="detail-box">
          <p class="eyebrow">한 줄 소개</p>
          <p>${mentor.intro}</p>
        </div>
        <div class="detail-box">
          <p class="eyebrow">합격 / 졸업 이력</p>
          <ul class="clean-list">${mentor.history.map((item) => `<li>${item}</li>`).join("")}</ul>
        </div>
        <div class="detail-box">
          <p class="eyebrow">전문 분야</p>
          <div class="tag-row">${mentor.focus.map((item) => `<span class="tag">${item}</span>`).join("")}</div>
        </div>
        <div class="detail-box">
          <p class="eyebrow">리뷰</p>
          <p>${mentor.review}</p>
        </div>
      </div>
      <aside class="detail-side">
        <div class="detail-box">
          <p class="eyebrow">상담 가격</p>
          <h3>${formatPrice(mentor.price)}</h3>
          <p>가장 많이 선택되는 전략 상담 기준 가격입니다.</p>
        </div>
        <div class="detail-box">
          <p class="eyebrow">추천 플로우</p>
          <ul class="clean-list">
            <li>빠른 리뷰로 현재 상태 진단</li>
            <li>1:1 전략 상담으로 학교별 방향 정리</li>
            <li>필요 시 고가 합격 프로그램으로 전환</li>
          </ul>
        </div>
      </aside>
    </div>
  `;

  document.getElementById("detail-book-button").addEventListener("click", () => {
    routeTo("booking");
    renderBooking();
  });

  panel.querySelectorAll("[data-route]").forEach((button) => {
    button.addEventListener("click", () => routeTo(button.dataset.route));
  });
}

function renderBooking() {
  const mentor = getSelectedMentor();
  const dateContainer = document.getElementById("date-options");
  const timeContainer = document.getElementById("time-options");
  const productContainer = document.getElementById("product-options");

  dateContainer.innerHTML = bookingDates
    .map(
      (date) =>
        `<button class="selector-chip ${appState.selectedDate === date ? "selected" : ""}" data-date="${date}">${date}</button>`,
    )
    .join("");

  timeContainer.innerHTML = bookingTimes
    .map(
      (time) =>
        `<button class="selector-chip ${appState.selectedTime === time ? "selected" : ""}" data-time="${time}">${time}</button>`,
    )
    .join("");

  productContainer.innerHTML = bookingProducts
    .map(
      (product) => `
        <button class="product-option ${appState.selectedProductId === product.id ? "selected" : ""}" data-product-id="${product.id}">
          <strong>${product.title}</strong>
          <p>${product.description}</p>
          <span>${formatPrice(product.price)}</span>
        </button>
      `,
    )
    .join("");

  dateContainer.querySelectorAll("[data-date]").forEach((button) => {
    button.addEventListener("click", () => {
      appState.selectedDate = button.dataset.date;
      renderBooking();
    });
  });

  timeContainer.querySelectorAll("[data-time]").forEach((button) => {
    button.addEventListener("click", () => {
      appState.selectedTime = button.dataset.time;
      renderBooking();
    });
  });

  productContainer.querySelectorAll("[data-product-id]").forEach((button) => {
    button.addEventListener("click", () => {
      appState.selectedProductId = button.dataset.productId;
      renderBooking();
    });
  });

  const product = bookingProducts.find((item) => item.id === appState.selectedProductId) || bookingProducts[0];
  document.getElementById("summary-mentor-name").textContent = `${mentor.name} 멘토`;
  document.getElementById("summary-datetime").textContent = `${appState.selectedDate} ${appState.selectedTime}`;
  document.getElementById("summary-product").textContent = product.title;
  document.getElementById("summary-price").textContent = formatPrice(product.price);
}

function renderUploads() {
  const list = document.getElementById("upload-list");
  list.innerHTML = appState.uploads
    .map(
      (file) => `
        <article class="upload-item">
          <div>
            <strong>${file.name}</strong>
            <p>${file.school} / ${file.major}</p>
          </div>
          <span class="status positive">업로드 완료</span>
        </article>
      `,
    )
    .join("");
}

function renderContentCards(containerId, items, label) {
  const container = document.getElementById(containerId);
  container.innerHTML = items
    .map(
      (item) => `
        <article class="content-card">
          <div class="thumbnail ${item.theme}"></div>
          <div class="content-head">
            <div>
              <h4>${item.title}</h4>
              <p>${item.mentor}</p>
            </div>
            <strong>${formatPrice(item.price)}</strong>
          </div>
          <button class="primary-button content-buy-btn" data-kind="${label}" data-title="${item.title}">${label === "class" ? "수강 시작" : "구매하기"}</button>
        </article>
      `,
    )
    .join("");
}

function updateHeaderUser() {
  const avatar = document.getElementById("header-avatar");
  const user = document.getElementById("header-user");
  avatar.textContent = appState.loggedIn ? appState.userName.slice(0, 2).toUpperCase() : "TP";
  user.textContent = appState.userName;
}

function renderDashboard() {
  const booking = appState.bookings[0];
  const bookingTitle = document.getElementById("dashboard-booking-title");
  const bookingDetail = document.getElementById("dashboard-booking-detail");
  const greeting = document.getElementById("dashboard-greeting");
  const membershipTitle = document.getElementById("dashboard-membership-title");
  const membershipDetail = document.getElementById("dashboard-membership-detail");
  const bookingAction = document.querySelector('#view-dashboard [data-route="mentors"]');
  const membershipAction = document.querySelector('#view-dashboard [data-route="membership"]');

  greeting.textContent = appState.role === "mentor" ? "멘토 운영 대시보드" : "학생 대시보드";
  if (booking) {
    bookingTitle.textContent = `${booking.mentor} 상담 예약 완료`;
    bookingDetail.textContent = `${booking.date} ${booking.time} / ${booking.product} / ${formatPrice(booking.price)}`;
    if (bookingAction) bookingAction.textContent = "예약 상세 다시 보기";
  } else {
    bookingTitle.textContent = "예정된 상담이 없습니다";
    bookingDetail.textContent = "멘토 상담을 예약하면 여기에 바로 반영됩니다.";
    if (bookingAction) bookingAction.textContent = "상담 예약하러 가기";
  }

  if (appState.membershipActive) {
    membershipTitle.textContent = "Membership Active";
    membershipDetail.textContent = "월 1회 무료 리뷰와 Q&A 커뮤니티 접근 권한이 활성화되었습니다.";
    if (membershipAction) membershipAction.textContent = "멤버십 혜택 보기";
  } else {
    membershipTitle.textContent = "Membership 미구독";
    membershipDetail.textContent = "월간 피드백 루프를 시작하면 반복 접점을 만들 수 있습니다.";
    if (membershipAction) membershipAction.textContent = "구독 관리하기";
  }
}

function bindGlobalInteractions() {
  document.querySelectorAll("[data-route]").forEach((button) => {
    button.addEventListener("click", () => {
      const route = button.dataset.route;
      routeTo(route);
      if (route === "mentor-detail") renderMentorDetail();
      if (route === "booking") renderBooking();
      if (route === "dashboard") renderDashboard();
    });
  });

  document.querySelectorAll("[data-demo-login]").forEach((button) => {
    button.addEventListener("click", () => {
      const isMentor = button.dataset.demoLogin === "mentor";
      ensureLoggedIn(isMentor ? "mentor" : "student");
      routeTo("dashboard");
      showToast(isMentor ? "멘토 계정으로 데모 로그인되었습니다." : "학생 계정으로 데모 로그인되었습니다.");
    });
  });

  document.querySelectorAll(".role-card").forEach((button) => {
    button.addEventListener("click", () => {
      appState.role = button.dataset.role;
      document.querySelectorAll(".role-card").forEach((item) => item.classList.remove("selected"));
      button.classList.add("selected");
    });
  });

  document.getElementById("complete-booking").addEventListener("click", () => {
    const mentor = getSelectedMentor();
    const product = bookingProducts.find((item) => item.id === appState.selectedProductId) || bookingProducts[0];
    appState.bookings = [
      {
        mentor: mentor.name,
        date: appState.selectedDate,
        time: appState.selectedTime,
        product: product.title,
        price: product.price,
      },
    ];
    ensureLoggedIn("student");
    renderDashboard();
    routeTo("dashboard");
    showToast("예약이 확정되었습니다. 마이페이지에 반영되었습니다.");
  });

  document.getElementById("subscribe-membership").addEventListener("click", () => {
    ensureLoggedIn("student");
    appState.membershipActive = true;
    renderDashboard();
    routeTo("dashboard");
    showToast("멤버십 구독이 활성화되었습니다.");
  });

  document.getElementById("membership-to-classes").addEventListener("click", () => {
    ensureLoggedIn("student");
    routeTo("classes");
    showToast("멤버십 포함 강의 화면으로 이동했습니다.");
  });

  document.getElementById("submit-upload").addEventListener("click", () => {
    ensureLoggedIn("student");
    appState.lastReviewRequest = {
      school: document.getElementById("school-select").value,
      major: document.getElementById("major-select").value,
      requestedAt: "방금 전",
    };
    routeTo("review");
    showToast("리뷰 요청이 접수되었습니다. 샘플 결과 화면으로 이동합니다.");
  });

  document.getElementById("portfolio-file").addEventListener("change", (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    appState.uploads.unshift({
      name: file.name,
      school: document.getElementById("school-select").value,
      major: document.getElementById("major-select").value,
    });
    renderUploads();
    showToast(`${file.name} 업로드가 완료되었습니다.`);
  });

  document.getElementById("load-sample-upload").addEventListener("click", () => {
    appState.uploads.unshift({
      name: "accepted_case_sample.pdf",
      school: document.getElementById("school-select").value,
      major: document.getElementById("major-select").value,
    });
    renderUploads();
    showToast("샘플 업로드 데이터가 추가되었습니다.");
  });

  document.getElementById("review-to-upload").addEventListener("click", () => {
    routeTo("upload");
    showToast("수정본 업로드 단계로 돌아왔습니다.");
  });

  document.getElementById("review-to-booking").addEventListener("click", () => {
    appState.selectedProductId = "deep";
    renderBooking();
    routeTo("booking");
    showToast("심화 코칭 상품으로 바로 연결했습니다.");
  });

  document.getElementById("booking-to-upload").addEventListener("click", () => {
    routeTo("upload");
    showToast("상담 전에 포트폴리오 업로드를 진행할 수 있습니다.");
  });

  document.getElementById("booking-to-review").addEventListener("click", () => {
    routeTo("review");
    showToast("샘플 리뷰 결과를 먼저 확인할 수 있습니다.");
  });
}

function bindDynamicInteractions() {
  document.addEventListener("click", (event) => {
    const mentorDetailButton = event.target.closest(".mentor-detail-btn");
    const mentorBookButton = event.target.closest(".mentor-book-btn");
    const contentButton = event.target.closest(".content-buy-btn");
    const resultBookButton = event.target.closest(".result-book-btn");
    const actionButton = event.target.closest("[data-action]");

    if (mentorDetailButton) {
      appState.selectedMentorId = Number(mentorDetailButton.dataset.mentorId);
      renderMentorDetail();
      routeTo("mentor-detail");
    }

    if (mentorBookButton) {
      appState.selectedMentorId = Number(mentorBookButton.dataset.mentorId);
      renderBooking();
      routeTo("booking");
    }

    if (resultBookButton) {
      appState.selectedMentorId = Number(resultBookButton.dataset.mentorId);
      renderBooking();
      routeTo("booking");
      showToast("합격 사례와 연결된 멘토 예약 화면으로 이동했습니다.");
    }

    if (contentButton) {
      ensureLoggedIn("student");
      const kind = contentButton.dataset.kind;
      const title = contentButton.dataset.title;
      if (kind === "class") {
        document.getElementById("dashboard-class-title").textContent = title;
      } else {
        document.getElementById("dashboard-store-title").textContent = title;
      }
      renderDashboard();
      routeTo("dashboard");
      showToast(`${title}${kind === "class" ? " 수강이" : " 구매가"} 마이페이지에 반영되었습니다.`);
    }

    if (actionButton) {
      const action = actionButton.dataset.action;
      if (action === "community-demo") {
        ensureLoggedIn("student");
        appState.communityOpened = true;
        routeTo("dashboard");
        showToast("Q&A 커뮤니티 데모 접근 권한이 활성화되었습니다.");
      }
      if (action === "newsletter-demo") {
        appState.newsletterSeen = true;
        routeTo("store");
        showToast("주간 뉴스레터 샘플과 연계 자료 화면으로 이동했습니다.");
      }
    }
  });
}

function init() {
  renderMentors();
  renderMentorDetail();
  renderBooking();
  renderUploads();
  renderContentCards("class-grid", classes, "class");
  renderContentCards("store-grid", storeItems, "store");
  renderDashboard();
  updateHeaderUser();
  bindGlobalInteractions();
  bindDynamicInteractions();
  routeTo("home");
}

init();
