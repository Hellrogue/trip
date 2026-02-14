const baseSchedules = {
  time: [
    { day: "Day 1", items: ["故宫", "天安门", "王府井"] },
    { day: "Day 2", items: ["环球影城", "城市之眼观景台"] },
    { day: "Day 3", items: ["推荐补齐", "机动休整"] },
  ],
  experience: [
    { day: "Day 1", items: ["春熙路", "宽窄巷子", "锦里"] },
    { day: "Day 2", items: ["大熊猫基地", "熊猫文创店"] },
    { day: "Day 3", items: ["高分火锅推荐", "夜游路线"] },
  ],
  chill: [
    { day: "Day 1", items: ["人民公园", "茶馆体验"] },
    { day: "Day 2", items: ["杜甫草堂", "小众咖啡"] },
    { day: "Day 3", items: ["机动 + 推荐补齐"] },
  ],
};

const recommendSource = {
  成都: [
    "春熙路", "宽窄巷子", "锦里", "大熊猫基地", "都江堰", "太古里", "人民公园",
  ],
  北京: ["故宫", "天安门", "景山公园", "环球影城", "王府井", "南锣鼓巷"],
  上海: ["外滩", "迪士尼", "豫园", "南京路", "陆家嘴", "新天地"],
  西安: ["兵马俑", "大雁塔", "回民街", "城墙", "大唐不夜城", "钟楼"],
};

const state = {
  days: 3,
  bag: ["成都火锅", "大熊猫基地"],
  activePlan: "time",
  tripMode: "custom",
  city: "成都",
  tripDate: "2026-03-01",
  customSchedules: JSON.parse(JSON.stringify(baseSchedules)),
  recommendSchedule: [],
  drag: null,
};

const plans = {
  time: {
    title: "省时模式",
    desc: "路径最短、通勤最少",
    tag: "路线最省时",
    mapTag: "省时模式",
  },
  experience: {
    title: "体验模式",
    desc: "周边餐券丰富",
    tag: "餐券最丰富",
    mapTag: "体验模式",
  },
  chill: {
    title: "悠闲模式",
    desc: "节奏舒适，留出空档",
    tag: "行程最悠闲",
    mapTag: "悠闲模式",
  },
};

const plazaNotes = [
  {
    title: "成都火锅必吃清单",
    author: "阿梨",
    place: "成都火锅",
    cover: "linear-gradient(135deg,#ffb07c,#ff7d5c)",
  },
  {
    title: "大熊猫基地半日路线",
    author: "毛球",
    place: "大熊猫基地",
    cover: "linear-gradient(135deg,#9ae6d0,#48b7a7)",
  },
  {
    title: "北京文化漫步",
    author: "小胡",
    place: "故宫",
    cover: "linear-gradient(135deg,#8fc4ff,#486bff)",
  },
  {
    title: "夜景打卡 + 餐券",
    author: "小程",
    place: "锦里",
    cover: "linear-gradient(135deg,#ffd59e,#ff9e6f)",
  },
  {
    title: "环球影城省时路线",
    author: "行走的风",
    place: "环球影城",
    cover: "linear-gradient(135deg,#c3b5ff,#7f70ff)",
  },
  {
    title: "慢游悠闲 3 天",
    author: "拾光",
    place: "人民公园",
    cover: "linear-gradient(135deg,#c8f0ff,#7ed0ff)",
  },
];

const bagList = document.getElementById("bagList");
const bagCount = document.getElementById("bagCount");
const dayValue = document.getElementById("dayValue");
const dayMinus = document.getElementById("dayMinus");
const dayPlus = document.getElementById("dayPlus");
const generateBtn = document.getElementById("generateBtn");
const planRow = document.getElementById("planRow");
const mapTag = document.getElementById("mapTag");
const scheduleList = document.getElementById("scheduleList");
const scheduleHint = document.getElementById("scheduleHint");
const plazaGrid = document.getElementById("plazaGrid");
const searchInput = document.getElementById("searchInput");
const addSearchBtn = document.getElementById("addSearchBtn");
const toPlazaBtn = document.getElementById("toPlazaBtn");
const cityBtn = document.getElementById("cityBtn");
const cityMenu = document.getElementById("cityMenu");
const cityLabel = document.getElementById("cityLabel");
const plazaSearchInput = document.getElementById("plazaSearchInput");
const plazaSearchBtn = document.getElementById("plazaSearchBtn");
const modeToggle = document.getElementById("modeToggle");
const recommendPanel = document.getElementById("recommendPanel");
const tripCityInput = document.getElementById("tripCityInput");
const tripDateInput = document.getElementById("tripDateInput");
const tripDaysInput = document.getElementById("tripDaysInput");
const refreshRecommendBtn = document.getElementById("refreshRecommendBtn");

function renderBag() {
  bagList.innerHTML = "";
  state.bag.forEach((item, index) => {
    const div = document.createElement("div");
    div.className = "bag-item";
    div.setAttribute("draggable", "true");
    div.dataset.index = index;
    div.innerHTML = `<span>${item}</span><button data-index="${index}">删除</button>`;
    bagList.appendChild(div);
  });
  bagCount.textContent = state.bag.length;
}

function renderPlans() {
  planRow.innerHTML = "";
  Object.entries(plans).forEach(([key, plan]) => {
    const card = document.createElement("div");
    card.className = `plan-card ${state.activePlan === key ? "active" : ""}`;
    card.innerHTML = `
      <h3>${plan.title}</h3>
      <p>${plan.desc}</p>
      <span class="sub">${plan.tag}</span>
    `;
    card.addEventListener("click", () => {
      state.activePlan = key;
      renderPlans();
      renderSchedule();
    });
    planRow.appendChild(card);
  });
}

function renderTripMode() {
  if (state.tripMode === "custom") {
    planRow.style.display = "grid";
    recommendPanel.classList.remove("show");
  } else {
    planRow.style.display = "none";
    recommendPanel.classList.add("show");
  }

  modeToggle.querySelectorAll(".mode-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.mode === state.tripMode);
  });
}

function buildRecommendSchedule() {
  const source = recommendSource[state.city] || recommendSource["成都"];
  const schedule = [];
  const itemsPerDay = Math.ceil(source.length / state.days);
  for (let i = 0; i < state.days; i += 1) {
    const start = i * itemsPerDay;
    const dayItems = source.slice(start, start + itemsPerDay);
    schedule.push({ day: `Day ${i + 1}`, items: dayItems.length ? dayItems : ["推荐补齐"] });
  }
  state.recommendSchedule = schedule;
}

function getCurrentSchedule() {
  if (state.tripMode === "recommend") {
    return state.recommendSchedule;
  }
  return state.customSchedules[state.activePlan];
}

function renderSchedule() {
  const schedule = getCurrentSchedule().slice(0, state.days);
  const mapMode = state.tripMode === "recommend" ? "推荐模式" : plans[state.activePlan].mapTag;
  mapTag.textContent = mapMode;

  scheduleList.innerHTML = "";
  schedule.forEach((dayData, dayIndex) => {
    const dayCard = document.createElement("div");
    dayCard.className = "day-card";
    dayCard.dataset.dayIndex = dayIndex;
    dayCard.innerHTML = `<h4>${dayData.day}</h4>`;

    dayData.items.forEach((place, itemIndex) => {
      const item = document.createElement("div");
      item.className = "day-item";
      item.setAttribute("draggable", "true");
      item.dataset.dayIndex = dayIndex;
      item.dataset.itemIndex = itemIndex;
      item.innerHTML = `
        <span>${place}</span>
        <button>打车</button>
      `;
      dayCard.appendChild(item);
    });

    scheduleList.appendChild(dayCard);
  });

  const density = state.bag.length / state.days;
  if (density > 4) {
    scheduleHint.textContent = "行程过密，建议增加天数或删减地点。";
  } else if (density < 2 && state.tripMode === "custom" && state.activePlan === "experience") {
    scheduleHint.textContent = "体验模式推荐补齐周边高分点位。";
  } else {
    scheduleHint.textContent = "";
  }
}

function renderPlaza(keyword = "") {
  plazaGrid.innerHTML = "";
  const list = plazaNotes.filter((note) => {
    const search = keyword.trim();
    if (!search) return true;
    return [note.title, note.place, note.author].some((text) => text.includes(search));
  });

  list.forEach((note) => {
    const card = document.createElement("article");
    card.className = "plaza-card";
    card.innerHTML = `
      <div class="plaza-cover" style="background: ${note.cover}">
        <button data-place="${note.place}">+</button>
      </div>
      <div class="plaza-body">
        <h4>${note.title}</h4>
        <p class="sub">@${note.author}</p>
      </div>
    `;
    plazaGrid.appendChild(card);
  });
}

function updateCityDisplay() {
  cityLabel.textContent = `📍${state.city}`;
  tripCityInput.value = state.city;
}

function updateTripInputs() {
  tripDaysInput.value = state.days;
  tripDateInput.value = state.tripDate;
}

function addToBag(place) {
  if (!state.bag.includes(place)) {
    state.bag.push(place);
  }
  renderBag();
  renderSchedule();
}

function switchTab(tabName) {
  document.querySelectorAll(".tab").forEach((tab) => {
    tab.classList.remove("active");
  });
  document.querySelector(`#tab-${tabName}`).classList.add("active");

  document.querySelectorAll(".nav-item").forEach((item) => {
    item.classList.toggle("active", item.dataset.tab === tabName);
  });
}

function moveItem(list, fromIndex, toIndex) {
  if (fromIndex === toIndex) return;
  const item = list.splice(fromIndex, 1)[0];
  list.splice(toIndex, 0, item);
}

function handleBagDrag(event) {
  const target = event.target.closest(".bag-item");
  if (!target) return;

  if (event.type === "dragstart") {
    state.drag = { type: "bag", index: Number(target.dataset.index) };
  }

  if (event.type === "dragover") {
    event.preventDefault();
  }

  if (event.type === "drop") {
    event.preventDefault();
    if (!state.drag || state.drag.type !== "bag") return;
    const toIndex = Number(target.dataset.index);
    moveItem(state.bag, state.drag.index, toIndex);
    state.drag = null;
    renderBag();
    renderSchedule();
  }
}

function handleScheduleDrag(event) {
  const target = event.target.closest(".day-item");
  if (!target) return;

  const dayIndex = Number(target.dataset.dayIndex);
  const itemIndex = Number(target.dataset.itemIndex);

  if (event.type === "dragstart") {
    state.drag = { type: "schedule", dayIndex, itemIndex };
  }

  if (event.type === "dragover") {
    event.preventDefault();
  }

  if (event.type === "drop") {
    event.preventDefault();
    if (!state.drag || state.drag.type !== "schedule") return;
    const schedule = getCurrentSchedule();
    const fromDay = schedule[state.drag.dayIndex];
    const toDay = schedule[dayIndex];
    const [moved] = fromDay.items.splice(state.drag.itemIndex, 1);
    toDay.items.splice(itemIndex, 0, moved);
    state.drag = null;
    renderSchedule();
  }
}

function bindEvents() {
  bagList.addEventListener("click", (event) => {
    const target = event.target;
    if (target.tagName === "BUTTON" && target.dataset.index) {
      const index = Number(target.dataset.index);
      state.bag.splice(index, 1);
      renderBag();
      renderSchedule();
    }
  });

  bagList.addEventListener("dragstart", handleBagDrag);
  bagList.addEventListener("dragover", handleBagDrag);
  bagList.addEventListener("drop", handleBagDrag);

  scheduleList.addEventListener("dragstart", handleScheduleDrag);
  scheduleList.addEventListener("dragover", handleScheduleDrag);
  scheduleList.addEventListener("drop", handleScheduleDrag);

  dayMinus.addEventListener("click", () => {
    state.days = Math.max(1, state.days - 1);
    dayValue.textContent = state.days;
    buildRecommendSchedule();
    updateTripInputs();
    renderSchedule();
  });

  dayPlus.addEventListener("click", () => {
    state.days = Math.min(7, state.days + 1);
    dayValue.textContent = state.days;
    buildRecommendSchedule();
    updateTripInputs();
    renderSchedule();
  });

  generateBtn.addEventListener("click", () => {
    switchTab("trip");
  });

  if (toPlazaBtn) {
    toPlazaBtn.addEventListener("click", () => {
      switchTab("plaza");
    });
  }

  plazaGrid.addEventListener("click", (event) => {
    const target = event.target;
    if (target.tagName === "BUTTON" && target.dataset.place) {
      addToBag(target.dataset.place);
      switchTab("home");
    }
  });

  document.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => addToBag(chip.dataset.place));
  });

  addSearchBtn.addEventListener("click", () => {
    const value = searchInput.value.trim();
    if (value) {
      addToBag(value);
      searchInput.value = "";
    }
  });

  searchInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      addSearchBtn.click();
    }
  });

  plazaSearchBtn.addEventListener("click", () => {
    renderPlaza(plazaSearchInput.value);
  });

  plazaSearchInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      renderPlaza(plazaSearchInput.value);
    }
  });

  modeToggle.addEventListener("click", (event) => {
    const target = event.target.closest(".mode-btn");
    if (!target) return;
    state.tripMode = target.dataset.mode;
    renderTripMode();
    renderSchedule();
  });

  refreshRecommendBtn.addEventListener("click", () => {
    const city = tripCityInput.value.trim();
    state.city = city || state.city;
    state.tripDate = tripDateInput.value || state.tripDate;
    const daysValue = Number(tripDaysInput.value);
    if (Number.isFinite(daysValue) && daysValue >= 1) {
      state.days = Math.min(7, Math.max(1, daysValue));
      dayValue.textContent = state.days;
    }
    updateCityDisplay();
    buildRecommendSchedule();
    renderSchedule();
  });

  cityBtn.addEventListener("click", () => {
    cityMenu.classList.toggle("show");
  });

  cityMenu.addEventListener("click", (event) => {
    const target = event.target;
    if (target.tagName === "BUTTON") {
      state.city = target.dataset.city;
      updateCityDisplay();
      buildRecommendSchedule();
      renderSchedule();
      cityMenu.classList.remove("show");
    }
  });

  document.addEventListener("click", (event) => {
    if (!cityMenu.contains(event.target) && event.target !== cityBtn) {
      cityMenu.classList.remove("show");
    }
  });

  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });
}

function init() {
  dayValue.textContent = state.days;
  buildRecommendSchedule();
  updateCityDisplay();
  updateTripInputs();
  renderBag();
  renderPlans();
  renderTripMode();
  renderSchedule();
  renderPlaza();
  bindEvents();
}

init();
