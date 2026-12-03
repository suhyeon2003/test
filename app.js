const DUTIES_DATA = [
  {
    id: "food-safety",
    category: "food",
    categoryLabel: "식품안전관리",
    title: "식품·건강기능식품 위생관리",
    dept: "식품안전관리과",
    summary: "부산·울산·경남 지역 식품제조·가공업체 및 건강기능식품의 인허가, 위생점검, HACCP 인증 사후관리를 수행합니다.",
    tasks: [
      "식품제조·가공업 및 건강기능식품 제조업 인허가·변경 처리",
      "식품안전관리인증기준(HACCP) 적용업소 조사·평가 및 기술지원",
      "계절별·테마별 취약식품 합동 지도·점검 및 수거·검사",
      "식중독 예방 교육 및 집단급식소·유통식품 안전관리"
    ]
  },
  {
    id: "import-inspection",
    category: "import",
    categoryLabel: "수입식품검사",
    title: "수입식품 통관단계 검사",
    dept: "수입관리과 · 각 수입식품검사소",
    summary: "부산항·신항·감천항·양산·김해공항으로 반입되는 수입식품, 농·축·수산물, 기구·용기포장의 안전성을 검사합니다.",
    tasks: [
      "수입식품등 수입신고 접수 및 서류·현장 관능검사",
      "수입 수산물·가공식품 방사능 및 유해물질 정밀검사 의뢰",
      "부적합 수입식품 반송·폐기 등 국내 반입 원천 차단",
      "수입식품등 수입·판매업 영업등록 및 사후 지도·점검"
    ]
  },
  {
    id: "pharma-safety",
    category: "pharma",
    categoryLabel: "의약품·화장품",
    title: "의약품·의약외품·화장품 관리",
    dept: "의료제품안전과",
    summary: "관내 의약품·의약외품·화장품 제조·수입업체의 GMP(제조 및 품질관리기준) 준수 여부와 유통 품질을 관리합니다.",
    tasks: [
      "의약품·의약외품·화장품 제조업 및 품목 허가·신고",
      "의약품 GMP 정기·수시 감시 및 품질부적합 회수·폐기 조치",
      "마약류 취급자 관리 및 오남용 예방 점검",
      "온라인 불법유통 및 허위·과대광고 모니터링"
    ]
  },
  {
    id: "medical-device",
    category: "device",
    categoryLabel: "의료기기",
    title: "의료기기 인허가 및 유통관리",
    dept: "의료제품안전과",
    summary: "의료기기 제조·수입업체의 품질관리(GMP) 심사와 시중 유통 의료기기의 안전성·유효성을 점검합니다.",
    tasks: [
      "의료기기 제조·수입업 허가 및 변경 민원 처리",
      "의료기기 품질관리기준(GMP) 적합성 심사 및 사후관리",
      "무허가·위해 의료기기 단속 및 회수·폐기 명령",
      "의료기기 거짓·과대광고 상시 점검 및 행정처분"
    ]
  },
  {
    id: "lab-analysis",
    category: "lab",
    categoryLabel: "유해물질 시험분석",
    title: "식품·의약품 유해물질 정밀분석",
    dept: "유해물질분석과 · 수입식품분석과",
    summary: "첨단 분석 장비를 활용해 잔류농약, 중금속, 방사능, 식중독균 등 위해요소를 과학적으로 검증합니다.",
    tasks: [
      "수입·유통 식품의 잔류농약, 동물용의약품, 중금속 정밀분석",
      "방사능 핵종(요오드·세슘 등) 정밀검사 및 신속 대응",
      "식중독 원인균 및 바이러스(노로바이러스 등) 신속 규명",
      "의약품·화장품·한약재 품질규격 및 유해성분 시험검사"
    ]
  },
  {
    id: "consumer-protection",
    category: "food",
    categoryLabel: "식품안전관리",
    title: "위해식품 회수·차단 및 1399",
    dept: "식품안전관리과 · 운영지원과",
    summary: "부적합·위해 식품의 신속한 회수·폐기와 불량식품 통합신고센터(1399) 연계를 통해 소비자 피해를 예방합니다.",
    tasks: [
      "부적합 식품·건강기능식품 신속 회수·폐기 및 공표",
      "불량식품 통합신고센터(1399) 접수 민원 현장 조사",
      "어린이 기호식품 및 학교 주변 판매업소 안전 점검",
      "영남권 소비자·영업자 대상 식의약 안전 소통 및 홍보"
    ]
  }
];

const dutiesGrid = document.getElementById("duties-grid");
const noResults = document.getElementById("no-results");
const tabButtons = document.querySelectorAll(".tab-btn");
const searchInput = document.getElementById("duty-search");
const clearBtn = document.getElementById("duty-search-clear");

const modal = document.getElementById("duty-modal");
const modalBadge = document.getElementById("modal-badge");
const modalTitle = document.getElementById("modal-title");
const modalDept = document.getElementById("modal-dept");
const modalDesc = document.getElementById("modal-desc");
const modalTasks = document.getElementById("modal-tasks");
const modalClose = document.getElementById("modal-close");
const modalOk = document.getElementById("modal-ok");

const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const mainNav = document.getElementById("main-nav");

let activeCategory = "all";
let searchQuery = "";

function renderDuties() {
  const query = searchQuery.trim().toLowerCase();
  const filtered = DUTIES_DATA.filter((item) => {
    const matchCategory = activeCategory === "all" || item.category === activeCategory;
    if (!matchCategory) return false;
    if (!query) return true;
    const haystack = [
      item.title,
      item.categoryLabel,
      item.dept,
      item.summary,
      ...item.tasks
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(query);
  });

  dutiesGrid.innerHTML = "";

  if (filtered.length === 0) {
    noResults.hidden = false;
    return;
  }

  noResults.hidden = true;
  filtered.forEach((item) => {
    const card = document.createElement("article");
    card.className = "duty-card";
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `${item.title} 상세 보기`);

    card.innerHTML = `
      <div>
        <span class="duty-badge">${item.categoryLabel}</span>
        <h3>${item.title}</h3>
        <p>${item.summary}</p>
      </div>
      <div class="duty-footer">
        <span>${item.dept}</span>
        <span>자세히 보기 →</span>
      </div>
    `;

    card.addEventListener("click", () => openModal(item));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModal(item);
      }
    });

    dutiesGrid.appendChild(card);
  });
}

function openModal(item) {
  modalBadge.textContent = item.categoryLabel;
  modalTitle.textContent = item.title;
  modalDept.textContent = `담당 부서: ${item.dept}`;
  modalDesc.textContent = item.summary;
  modalTasks.innerHTML = item.tasks.map((t) => `<li>${t}</li>`).join("");
  modal.hidden = false;
  modalClose.focus();
}

function closeModal() {
  modal.hidden = true;
}

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabButtons.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    activeCategory = btn.dataset.category;
    renderDuties();
  });
});

searchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  clearBtn.hidden = searchQuery.length === 0;
  renderDuties();
});

clearBtn.addEventListener("click", () => {
  searchInput.value = "";
  searchQuery = "";
  clearBtn.hidden = true;
  renderDuties();
  searchInput.focus();
});

modalClose.addEventListener("click", closeModal);
modalOk.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modal.hidden) closeModal();
});

mobileMenuBtn.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    mobileMenuBtn.setAttribute("aria-expanded", "false");
  });
});

renderDuties();
