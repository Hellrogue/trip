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
  days: 1,
  bag: ["成都火锅", "大熊猫基地"],
  activePlan: "time",
  tripMode: "custom",
  city: "成都",
  tripDate: "2026-03-01",
  customSchedules: JSON.parse(JSON.stringify(baseSchedules)),
  recommendSchedule: [],
  plazaKeyword: "",
  isLoggedIn: false,
  token: null,
  user: null,
  walletExtraRide: 0,
  walletExtraFood: 0,
  walletBaseRide: null,
  walletBaseFood: null,
  rideCount: null,
  pois: [],
  plazaNotes: [],
  mallItems: { city: [], ride: [], food: [], bundle: [] },
  orders: [],
  walletFlows: [],
  history: [],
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

const orderData = [
  {
    id: "hotel-01",
    type: "酒店",
    status: "upcoming",
    title: "成都IFS希尔顿酒店",
    meta: ["2月18日 - 2月20日", "一键导航", "入住二维码"],
    actions: ["查看凭证", "一键导航", "退改申请"],
  },
  {
    id: "food-02",
    type: "餐券",
    status: "review",
    title: "小龙坎双人火锅套餐",
    meta: ["有效期至 3/20", "剩余 2 张", "核销码"],
    actions: ["查看凭证", "再次购买"],
  },
  {
    id: "ride-03",
    type: "打车",
    status: "all",
    title: "春熙路 → 宽窄巷子",
    meta: ["司机 138****8888", "实时行程中", "电子发票"],
    actions: ["查看行程", "开发票"],
  },
];

const walletMembers = ["A", "B", "C", "D"];

const walletFlows = [
  "小胡 12:30 打车消耗 15 元",
  "毛球 14:00 核销餐券 1 张",
  "阿梨 15:20 打车消耗 22 元",
];

const checklistData = [
  {
    group: "必带证件",
    items: ["身份证", "学生证"],
  },
  {
    group: "衣物建议",
    items: ["雨伞", "卫衣", "平底鞋"],
  },
  {
    group: "数码补给",
    items: ["充电宝", "充电线", "相机"],
  },
];

const historyData = [
  {
    id: "2025-11",
    title: "成都 3 天游",
    meta: "与 小胡、阿梨、毛球 同行",
    stats: "共享券包省 ¥120",
  },
  {
    id: "2025-09",
    title: "西安 2 天游",
    meta: "与 行走的风 同行",
    stats: "共享券包省 ¥80",
  },
];

const mallData = {
  city: [
    {
      title: "成都·吃行合一共享券包",
      desc: "适配 2-3 天游 · 支持多人共享",
      price: "¥298",
      save: "平均节省 ¥102",
    },
    {
      title: "北京王府井轻享券包",
      desc: "适配 2 天游 · 含 3 次打车",
      price: "¥198",
      save: "平均节省 ¥70",
    },
  ],
  ride: [
    {
      title: "50 元打车抵扣包",
      desc: "共享打车额度，适配短途骑行",
      price: "¥49",
      save: "省 ¥12",
    },
  ],
  food: [
    {
      title: "成都火锅双人券",
      desc: "网红店套餐 · 支持共享核销",
      price: "¥168",
      save: "省 ¥60",
    },
  ],
  bundle: [
    {
      title: "机酒餐车超值合集",
      desc: "多场景通用 · 行程一站式打包",
      price: "¥699",
      save: "省 ¥220",
    },
  ],
};

const API_BASE = "http://localhost:8081/api";

async function fetchJson(path) {
  const res = await fetch(`${API_BASE}${path}`);
  if (!res.ok) {
    throw new Error(`请求失败: ${path}`);
  }
  const json = await res.json();
  return json.data;
}

async function loadBackendData() {
  try {
    const [pois, notes, wallet, history, bag] = await Promise.all([
      fetchJson("/pois"),
      fetchJson("/plaza/notes"),
      fetchJson("/me/wallet"),
      fetchJson("/me/history"),
      fetchJson("/bag"),
    ]);
    state.pois = pois;
    state.plazaNotes = notes;
    state.walletBaseRide = wallet.rideAmount;
    state.walletBaseFood = wallet.foodCount;
    state.walletFlows = wallet.flows || [];
    state.history = history;
    state.bag = (bag || []).map((poi) => ({
      id: poi.id,
      name: poi.name,
      coverImage: poi.coverImage,
    }));
  } catch (error) {
    state.pois = [];
    state.plazaNotes = plazaNotes;
    state.mallItems = mallData;
    state.orders = orderData;
    state.walletFlows = walletFlows;
    state.history = historyData;
  }
}

const bagList = document.getElementById("bagList");
const bagCount = document.getElementById("bagCount");
const dayRuler = document.getElementById("dayRuler");
const dayValue = document.getElementById("dayValue");
const generateBtn = document.getElementById("generateBtn");
const floatingBar = document.getElementById("floatingBar");
const bagClearBtn = document.getElementById("bagClearBtn");
const bagEmpty = document.getElementById("bagEmpty");
const strategyOptions = document.getElementById("strategyOptions");
const planRow = document.getElementById("planRow");
const mapTag = document.getElementById("mapTag");
const scheduleList = document.getElementById("scheduleList");
const scheduleHint = document.getElementById("scheduleHint");
const couponBannerTitle = document.getElementById("couponBannerTitle");
const couponBannerDesc = document.getElementById("couponBannerDesc");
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
const panelMask = document.getElementById("panelMask");
const orderList = document.getElementById("orderList");
const walletList = document.getElementById("walletList");
const memberRow = document.getElementById("memberRow");
const checklistList = document.getElementById("checklistList");
const historyList = document.getElementById("historyList");
const mallList = document.getElementById("mallList");
const orderTabs = document.getElementById("orderTabs");
const mallTabs = document.getElementById("mallTabs");
const checklistCity = document.getElementById("checklistCity");
const checklistDays = document.getElementById("checklistDays");
const checklistWeather = document.getElementById("checklistWeather");
const walletRideAmount = document.getElementById("walletRideAmount");
const walletFoodCount = document.getElementById("walletFoodCount");
const walletRidePanel = document.getElementById("walletRidePanel");
const walletFoodPanel = document.getElementById("walletFoodPanel");
const loginMask = document.getElementById("loginMask");
const loginSheet = document.getElementById("loginSheet");
const loginConfirm = document.getElementById("loginConfirm");
const loginCancel = document.getElementById("loginCancel");
const privacyCheck = document.getElementById("privacyCheck");
const logoutBtn = document.getElementById("logoutBtn");

function getBagCover(item) {
  const place = typeof item === "string" ? item : item.name;
  if (item && item.coverImage) {
    return `url('${item.coverImage}')`;
  }
  const map = {
    故宫: "linear-gradient(135deg,#5b6cff,#93a0ff)",
    天安门: "linear-gradient(135deg,#ffbfa0,#ff8a5c)",
    环球影城: "linear-gradient(135deg,#9ad0ff,#5c8dff)",
    春熙路: "linear-gradient(135deg,#ff9cd6,#ff6fa1)",
    宽窄巷子: "linear-gradient(135deg,#ffd19e,#ff9a6f)",
    锦里: "linear-gradient(135deg,#ffb38a,#ff7f5c)",
    人民公园: "linear-gradient(135deg,#9ae6d0,#48b7a7)",
    大熊猫基地: "linear-gradient(135deg,#8ad6c5,#5fb7a6)",
  };
  return map[place] || "linear-gradient(135deg,#c7d2ff,#e7ecff)";
}

function updateGenerateState() {
  const hasItems = state.bag.length > 0;
  if (generateBtn) {
    generateBtn.disabled = !hasItems;
  }
  if (floatingBar) {
    floatingBar.classList.toggle("active", hasItems);
  }
  if (bagEmpty) {
    bagEmpty.style.display = hasItems ? "none" : "block";
  }
}

function renderBag() {
  bagList.innerHTML = "";
  state.bag.forEach((item, index) => {
    const div = document.createElement("div");
    div.className = "bag-card-item";
    div.setAttribute("draggable", "true");
    div.dataset.index = index;
    div.style.background = getBagCover(item);
    div.innerHTML = `
      <div class="overlay"></div>
      <span>${item}</span>
      <button data-index="${index}">×</button>
    `;
    bagList.appendChild(div);
  });
  bagCount.textContent = state.bag.length;
  updateGenerateState();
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

async function buildRecommendSchedule() {
  try {
    const plan = await fetchJson(`/trips/plan?city=${state.city}&days=${state.days}`);
    state.recommendSchedule = plan.schedule || [];
    state.rideCount = plan.rideCount || null;
  } catch (error) {
    const source = recommendSource[state.city] || recommendSource["成都"];
    const schedule = [];
    const itemsPerDay = Math.ceil(source.length / state.days);
    for (let i = 0; i < state.days; i += 1) {
      const start = i * itemsPerDay;
      const dayItems = source.slice(start, start + itemsPerDay);
      schedule.push({ day: `Day ${i + 1}`, items: dayItems.length ? dayItems : ["推荐补齐"] });
    }
    state.recommendSchedule = schedule;
    state.rideCount = null;
  }
}

function getCurrentSchedule() {
  if (state.tripMode === "recommend") {
    return state.recommendSchedule;
  }
  return state.customSchedules[state.activePlan];
}

const STORAGE_KEYS = {
  token: "tripwise_token",
  user: "tripwise_user",
  bag: "tripwise_user_bag",
  wallet: "tripwise_wallet",
};

let pendingAction = null;

function getRideCount() {
  if (state.rideCount) return state.rideCount;
  return Math.max(3, Math.round(state.days * 2 + state.bag.length / 3));
}

function getWeatherInfo(city) {
  const map = {
    成都: "雨天 · 15°C",
    北京: "晴天 · 20°C",
    上海: "多云 · 18°C",
    西安: "晴朗 · 12°C",
  };
  return map[city] || "多云 · 18°C";
}

function updateDynamicPanels(rideCount) {
  const baseRide = state.walletBaseRide ?? Math.round(rideCount * 12);
  const baseFood = state.walletBaseFood ?? Math.max(2, Math.round(state.bag.length / 2 + state.days));
  const rideAmount = baseRide + state.walletExtraRide;
  const foodCount = baseFood + state.walletExtraFood;

  if (walletRideAmount) {
    walletRideAmount.textContent = String(rideAmount);
  }
  if (walletFoodCount) {
    walletFoodCount.textContent = String(foodCount);
  }
  if (walletRidePanel) {
    walletRidePanel.textContent = `¥${rideAmount}`;
  }
  if (walletFoodPanel) {
    walletFoodPanel.textContent = `${foodCount} 张`;
  }
  if (checklistCity) {
    checklistCity.textContent = `城市：${state.city}`;
  }
  if (checklistDays) {
    checklistDays.textContent = `天数：${state.days} 天`;
  }
  if (checklistWeather) {
    checklistWeather.textContent = `天气：${getWeatherInfo(state.city)}`;
  }
}

function loadSession() {
  const token = localStorage.getItem(STORAGE_KEYS.token);
  const user = localStorage.getItem(STORAGE_KEYS.user);
  const wallet = localStorage.getItem(STORAGE_KEYS.wallet);
  state.token = token;
  state.user = user ? JSON.parse(user) : null;
  state.isLoggedIn = Boolean(token);
  if (wallet) {
    const data = JSON.parse(wallet);
    state.walletExtraRide = data.walletExtraRide || 0;
    state.walletExtraFood = data.walletExtraFood || 0;
  }
  if (state.isLoggedIn) {
    mergeUserBag();
  }
  updateLoginUI();
}

function saveSession() {
  if (state.token) {
    localStorage.setItem(STORAGE_KEYS.token, state.token);
  }
  if (state.user) {
    localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(state.user));
  }
  localStorage.setItem(
    STORAGE_KEYS.wallet,
    JSON.stringify({
      walletExtraRide: state.walletExtraRide,
      walletExtraFood: state.walletExtraFood,
    })
  );
}

function mergeUserBag() {
  const stored = localStorage.getItem(STORAGE_KEYS.bag);
  const cloudBag = stored ? JSON.parse(stored) : [];
  state.bag = Array.from(new Set([...cloudBag, ...state.bag]));
  localStorage.setItem(STORAGE_KEYS.bag, JSON.stringify(state.bag));
}

function persistBag() {
  if (state.isLoggedIn) {
    localStorage.setItem(STORAGE_KEYS.bag, JSON.stringify(state.bag));
  }
}

function updateLoginUI() {
  if (!logoutBtn) return;
  logoutBtn.textContent = state.isLoggedIn ? "退出登录" : "登录后管理资产";
}

function openLogin() {
  if (loginMask) loginMask.classList.add("show");
  if (loginSheet) loginSheet.classList.add("show");
}

function closeLogin() {
  if (loginMask) loginMask.classList.remove("show");
  if (loginSheet) loginSheet.classList.remove("show");
}

function requireLogin(action) {
  if (state.isLoggedIn) {
    action();
    return;
  }
  pendingAction = action;
  openLogin();
}

async function completeLogin() {
  if (privacyCheck && !privacyCheck.checked) {
    alert("请先勾选隐私协议");
    return;
  }
  try {
    const auth = await fetchJson("/auth/login");
    state.isLoggedIn = true;
    state.token = auth.token;
    state.user = auth.user;
  } catch (error) {
    state.isLoggedIn = true;
    state.token = `token_${Date.now()}`;
    state.user = { name: "微信用户", phone: "138****0000" };
  }
  mergeUserBag();
  saveSession();
  updateLoginUI();
  const action = pendingAction;
  pendingAction = null;
  closeLogin();
  renderBag();
  renderSchedule();
  renderWallet();
  updateDynamicPanels(getRideCount());
  if (action) {
    action();
  }
}

async function logout() {
  const confirmed = window.confirm("退出后将无法接收协同消息，是否确定？");
  if (!confirmed) return;
  try {
    await fetchJson("/auth/logout");
  } catch (error) {
    // ignore
  }
  localStorage.removeItem(STORAGE_KEYS.token);
  localStorage.removeItem(STORAGE_KEYS.user);
  localStorage.removeItem(STORAGE_KEYS.wallet);
  state.isLoggedIn = false;
  state.token = null;
  state.user = null;
  state.walletExtraRide = 0;
  state.walletExtraFood = 0;
  updateLoginUI();
  updateDynamicPanels(getRideCount());
  switchTab("home");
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

  const rideCount = getRideCount();
  if (couponBannerTitle && couponBannerDesc) {
    couponBannerTitle.textContent = `本方案预计打车 ${rideCount} 次，建议购买共享券包`;
    couponBannerDesc.textContent = "省￥50 · 支持多人共享，扣款更省心";
  }
  updateDynamicPanels(rideCount);
}

function renderPlaza(keyword = state.plazaKeyword) {
  plazaGrid.innerHTML = "";
  const source = state.plazaNotes.length ? state.plazaNotes : plazaNotes;
  const list = source.filter((note) => {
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

async function renderOrders(filter = "all") {
  orderList.innerHTML = "";
  let list = state.orders;
  if (!list.length) {
    try {
      list = await fetchJson(`/me/orders?status=${filter}`);
      state.orders = list;
    } catch (error) {
      list = orderData;
    }
  } else if (filter !== "all") {
    list = list.filter((order) => order.status === filter);
  }
  list.forEach((order) => {
    const card = document.createElement("div");
    card.className = "order-card";
    card.innerHTML = `
      <div class="sub">${order.type}</div>
      <h4>${order.title}</h4>
      <div class="order-meta">${order.meta.map((item) => `<span>${item}</span>`).join("")}</div>
      <div class="order-actions">${order.actions.map((action) => `<button class="ghost-btn">${action}</button>`).join("")}</div>
    `;
    orderList.appendChild(card);
  });
}

async function renderWallet() {
  if (state.walletBaseRide === null) {
    try {
      const wallet = await fetchJson("/me/wallet");
      state.walletBaseRide = wallet.rideAmount;
      state.walletBaseFood = wallet.foodCount;
      state.walletFlows = wallet.flows || [];
    } catch (error) {
      state.walletFlows = walletFlows;
    }
  }
  memberRow.innerHTML = walletMembers.map((member) => `<div class="member-avatar">${member}</div>`).join("");
  walletList.innerHTML = state.walletFlows.map((flow) => `<div class="wallet-item">${flow.message || flow}</div>`).join("");
}

async function renderChecklist() {
  let groups = checklistData;
  try {
    groups = await fetchJson(`/me/checklist?city=${state.city}&days=${state.days}`);
  } catch (error) {
    groups = checklistData;
  }
  checklistList.innerHTML = groups
    .map((group) => {
      const items = group.items
        .map((item) => {
          return `
            <div class="checklist-item" data-item="${item}">
              <span>${item}</span>
              <button>已备好</button>
            </div>
          `;
        })
        .join("");
      return `
        <div class="checklist-group">
          <strong>${group.group}</strong>
          ${items}
        </div>
      `;
    })
    .join("");
}

async function renderHistory() {
  let list = state.history;
  if (!list.length) {
    try {
      list = await fetchJson("/me/history");
      state.history = list;
    } catch (error) {
      list = historyData;
    }
  }
  historyList.innerHTML = list
    .map((record) => {
      return `
        <div class="history-card">
          <h4>${record.title}</h4>
          <div class="history-map"></div>
          <div class="history-meta">${record.meta}</div>
          <div class="history-meta">${record.stats}</div>
          <button class="ghost-btn">再次发起类似行程</button>
        </div>
      `;
    })
    .join("");
}

async function saveTripRecord() {
  const rideCount = getRideCount();
  try {
    await fetchJson("/trips/save");
  } catch (error) {
    // ignore
  }
  const teammates = walletMembers.slice(0, 2).join("、") || "好友";
  const record = {
    id: `trip-${Date.now()}`,
    title: `${state.city} ${state.days} 天游`,
    meta: `与 ${teammates} 同行`,
    stats: `共享券包省 ¥${rideCount * 10}`,
  };
  state.history.unshift(record);
  renderHistory();
  openPanel("history");
}

async function renderMall(type = "city") {
  let list = state.mallItems[type] || [];
  if (!list.length) {
    try {
      list = await fetchJson(`/mall?type=${type}`);
      state.mallItems[type] = list;
    } catch (error) {
      list = mallData[type] || [];
    }
  }
  mallList.innerHTML = list
    .map((item) => {
      const desc = item.description || item.desc;
      const save = item.saveAmount || item.save;
      return `
        <div class="mall-card">
          <span class="tag">支持多人共享</span>
          <h4>${item.title}</h4>
          <p class="sub">${desc}</p>
          <p class="sub">${save}</p>
          <div class="price">${item.price}</div>
          <button class="primary-btn" data-action="purchase" data-kind="${type}">一键购买并绑定行程</button>
        </div>
      `;
    })
    .join("");
}

const protectedPanels = new Set(["wallet", "orders", "history", "invite"]);

function openPanel(name) {
  document.querySelectorAll(".side-panel").forEach((panel) => panel.classList.remove("show"));
  if (panelMask) {
    panelMask.classList.add("show");
  }
  const panel = document.getElementById(`panel-${name}`);
  if (panel) {
    panel.classList.add("show");
  }
}

function openPanelGuarded(name) {
  if (protectedPanels.has(name)) {
    requireLogin(() => openPanel(name));
    return;
  }
  openPanel(name);
}

function closePanels() {
  if (panelMask) {
    panelMask.classList.remove("show");
  }
  document.querySelectorAll(".side-panel").forEach((panel) => panel.classList.remove("show"));
}

function updateCityDisplay() {
  cityLabel.textContent = `📍${state.city}`;
  tripCityInput.value = state.city;
}

function updateTripInputs() {
  tripDaysInput.value = state.days;
  tripDateInput.value = state.tripDate;
  if (dayRuler) {
    dayRuler.value = state.days;
  }
  if (dayValue) {
    dayValue.textContent = state.days;
  }
}

function findPoiByName(name) {
  return state.pois.find((poi) => poi.name === name);
}

function addToBag(place) {
  const poi = typeof place === "string" ? findPoiByName(place) : place;
  const item = poi || { id: Date.now(), name: place, coverImage: null };
  if (!state.bag.some((bagItem) => bagItem.name === item.name)) {
    state.bag.push(item);
    persistBag();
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

  if (tabName === "plaza") {
    state.plazaKeyword = "";
    plazaSearchInput.value = "";
    renderPlaza("");
  }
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
    persistBag();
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
      persistBag();
      renderBag();
      renderSchedule();
    }
  });

  if (bagClearBtn) {
    bagClearBtn.addEventListener("click", () => {
      state.bag = [];
      persistBag();
      renderBag();
      renderSchedule();
    });
  }

  bagList.addEventListener("dragstart", handleBagDrag);
  bagList.addEventListener("dragover", handleBagDrag);
  bagList.addEventListener("drop", handleBagDrag);

  scheduleList.addEventListener("dragstart", handleScheduleDrag);
  scheduleList.addEventListener("dragover", handleScheduleDrag);
  scheduleList.addEventListener("drop", handleScheduleDrag);

  if (dayRuler) {
    dayRuler.addEventListener("input", () => {
      state.days = Math.min(7, Math.max(1, Number(dayRuler.value)));
      updateTripInputs();
      renderChecklist();
      buildRecommendSchedule().then(renderSchedule);
    });
  }

  if (strategyOptions) {
    strategyOptions.addEventListener("click", (event) => {
      const btn = event.target.closest(".strategy-btn");
      if (!btn) return;
      state.activePlan = btn.dataset.plan;
      strategyOptions.querySelectorAll(".strategy-btn").forEach((item) => item.classList.remove("active"));
      btn.classList.add("active");
      renderPlans();
      renderSchedule();
    });
  }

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

  document.querySelectorAll("[data-panel]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetPanel = btn.dataset.panel;
      if (targetPanel) {
        openPanelGuarded(targetPanel);
      }
    });
  });

  document.querySelectorAll("[data-action]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const action = btn.dataset.action;
      if (action === "invite") {
        requireLogin(() => openPanel("invite"));
      }
      if (action === "saveTrip") {
        requireLogin(() => saveTripRecord());
      }
      if (action === "purchase") {
        requireLogin(() => {
          const kind = btn.dataset.kind || "city";
          if (kind === "ride") {
            state.walletExtraRide += 50;
          } else if (kind === "food") {
            state.walletExtraFood += 2;
          } else if (kind === "bundle") {
            state.walletExtraRide += 80;
            state.walletExtraFood += 3;
          } else {
            state.walletExtraRide += 60;
            state.walletExtraFood += 2;
          }
          saveSession();
          updateDynamicPanels(getRideCount());
          renderWallet();
          openPanel("wallet");
        });
      }
    });
  });

  document.querySelectorAll("[data-close]").forEach((btn) => {
    btn.addEventListener("click", closePanels);
  });

  if (panelMask) {
    panelMask.addEventListener("click", closePanels);
  }

  if (loginConfirm) {
    loginConfirm.addEventListener("click", completeLogin);
  }

  if (loginCancel) {
    loginCancel.addEventListener("click", () => {
      pendingAction = null;
      closeLogin();
    });
  }

  if (loginMask) {
    loginMask.addEventListener("click", () => {
      pendingAction = null;
      closeLogin();
    });
  }

  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      if (state.isLoggedIn) {
        logout();
      } else {
        openLogin();
      }
    });
  }

  if (orderTabs) {
    orderTabs.addEventListener("click", (event) => {
      const tab = event.target.closest(".tab-chip");
      if (!tab) return;
      orderTabs.querySelectorAll(".tab-chip").forEach((item) => item.classList.remove("active"));
      tab.classList.add("active");
      renderOrders(tab.dataset.tab || "all");
    });
  }

  if (mallTabs) {
    mallTabs.addEventListener("click", (event) => {
      const tab = event.target.closest(".tab-chip");
      if (!tab) return;
      mallTabs.querySelectorAll(".tab-chip").forEach((item) => item.classList.remove("active"));
      tab.classList.add("active");
      renderMall(tab.dataset.tab || "city");
    });
  }

  if (checklistList) {
    checklistList.addEventListener("click", (event) => {
      const button = event.target.closest("button");
      if (!button) return;
      const item = event.target.closest(".checklist-item");
      if (item) {
        item.remove();
      }
    });
  }

  document.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => addToBag(chip.dataset.place));
  });

  addSearchBtn.addEventListener("click", async () => {
    const value = searchInput.value.trim();
    if (!value) return;
    try {
      const result = await fetchJson(`/pois?query=${encodeURIComponent(value)}`);
      if (result.length) {
        addToBag(result[0]);
      } else {
        addToBag(value);
      }
    } catch (error) {
      addToBag(value);
    }
    searchInput.value = "";
  });

  searchInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      addSearchBtn.click();
    }
  });

  plazaSearchBtn.addEventListener("click", () => {
    state.plazaKeyword = plazaSearchInput.value.trim();
    renderPlaza();
  });

  plazaSearchInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      state.plazaKeyword = plazaSearchInput.value.trim();
      renderPlaza();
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
      updateTripInputs();
    }
    updateCityDisplay();
    renderChecklist();
    buildRecommendSchedule().then(renderSchedule);
  });

  cityBtn.addEventListener("click", () => {
    cityMenu.classList.toggle("show");
  });

  cityMenu.addEventListener("click", (event) => {
    const target = event.target;
    if (target.tagName === "BUTTON") {
      state.city = target.dataset.city;
      updateCityDisplay();
      renderChecklist();
      buildRecommendSchedule().then(renderSchedule);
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

async function init() {
  loadSession();
  await loadBackendData();
  await buildRecommendSchedule();
  updateCityDisplay();
  updateTripInputs();
  renderBag();
  renderPlans();
  renderTripMode();
  renderSchedule();
  renderPlaza();
  await renderOrders();
  await renderWallet();
  await renderChecklist();
  await renderHistory();
  await renderMall();
  updateDynamicPanels(getRideCount());
  bindEvents();
}

init();
