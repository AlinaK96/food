const GROUPS = [
  { id: "tvorog", title: "Творожные" },
  { id: "bliny", title: "Блины и вареники" },
  { id: "myaso", title: "Мясные заготовки" },
  { id: "ryba", title: "Рыба" },
  { id: "ovoshchi", title: "Овощные заготовки" },
];

const COMPONENTS = [
  {
    id: "syrniki",
    group: "tvorog",
    title: "Сырники",
    tag: "Завтрак",
    ingredients: [
      { product: "Творог", min: 500, max: 500, unit: "г" },
      { product: "Яйца", min: 1, max: 1, unit: "шт" },
      {
        product: "Мука",
        min: 30,
        max: 40,
        unit: "г",
        approx: true,
        note: "3–4 ст. л.",
      },
      { product: "Сахар", min: 2, max: 3, unit: "ст. л." },
      {
        product: "Соль",
        min: null,
        max: null,
        unit: "",
        label: "по вкусу",
        note: "щепотка",
      },
    ],
  },
  {
    id: "syrki",
    group: "tvorog",
    title: "Сырки со сгущёнкой",
    tag: "Перекус",
    ingredients: [
      { product: "Творог", min: 500, max: 500, unit: "г" },
      { product: "Сахар", min: 2, max: 3, unit: "ст. л." },
      { product: "Сметана", min: 2, max: 2, unit: "ст. л." },
      {
        product: "Варёная сгущёнка",
        min: null,
        max: null,
        unit: "",
        label: "по вкусу",
      },
    ],
  },
  {
    id: "bliny-dough",
    group: "bliny",
    title: "Тесто для блинов",
    tag: "Блины · тесто",
    ingredients: [
      { product: "Молоко", min: 500, max: 500, unit: "мл" },
      { product: "Яйца", min: 3, max: 3, unit: "шт" },
      { product: "Мука", min: 200, max: 200, unit: "г" },
      { product: "Масло", min: 2, max: 2, unit: "ст. л." },
      { product: "Сахар", min: 2, max: 2, unit: "ст. л." },
      {
        product: "Соль",
        min: null,
        max: null,
        unit: "",
        label: "по вкусу",
        note: "немного",
      },
    ],
  },
  {
    id: "bliny-tvorog",
    group: "bliny",
    title: "Начинка для блинов: творог",
    tag: "Блины · начинка",
    ingredients: [{ product: "Творог", min: 500, max: 500, unit: "г" }],
  },
  {
    id: "bliny-farsh",
    group: "bliny",
    title: "Начинка для блинов: мясо",
    tag: "Блины · начинка",
    ingredients: [{ product: "Фарш", min: 500, max: 500, unit: "г" }],
  },
  {
    id: "vareniki-dough",
    group: "bliny",
    title: "Тесто для вареников",
    tag: "Вареники · тесто",
    ingredients: [
      {
        product: "Мука",
        min: 390,
        max: 520,
        unit: "г",
        approx: true,
        note: "3–4 стакана",
      },
      {
        product: "Вода",
        min: 250,
        max: 250,
        unit: "мл",
        note: "1 стакан",
      },
      { product: "Растительное масло", min: 2, max: 2, unit: "ст. л." },
      { product: "Соль", min: 1, max: 1, unit: "ч. л." },
      { product: "Яйца", min: 1, max: 1, unit: "шт", note: "по желанию" },
    ],
  },
  {
    id: "vareniki-tvorog",
    group: "bliny",
    title: "Начинка для вареников: творог",
    tag: "Вареники · начинка",
    ingredients: [{ product: "Творог", min: 500, max: 500, unit: "г" }],
  },
  {
    id: "pelmeni",
    group: "myaso",
    title: "Пельмени",
    tag: "Мясо · заготовка",
    ingredients: [
      { product: "Мясо", min: 500, max: 500, unit: "г", note: "на фарш" },
    ],
  },
  {
    id: "farsh",
    group: "myaso",
    title: "Фарш",
    tag: "Мясо · заготовка",
    ingredients: [
      { product: "Мясо", min: 600, max: 600, unit: "г", note: "на фарш" },
    ],
  },
  {
    id: "myaso",
    group: "myaso",
    title: "Мясо",
    tag: "Мясо · заготовка",
    ingredients: [{ product: "Мясо", min: 600, max: 600, unit: "г" }],
  },
  {
    id: "sup",
    group: "myaso",
    title: "Суп",
    tag: "Мясо · заготовка",
    ingredients: [{ product: "Мясо", min: 400, max: 400, unit: "г" }],
  },
  {
    id: "farsh-kapusta",
    group: "myaso",
    title: "Фарш с капустой и рисом",
    tag: "Мясо · заготовка",
    ingredients: [
      { product: "Мясо", min: 400, max: 400, unit: "г", note: "на фарш" },
      {
        product: "Капуста",
        min: null,
        max: null,
        unit: "",
        label: "вес не указан",
      },
      {
        product: "Рис",
        min: null,
        max: null,
        unit: "",
        label: "вес не указан",
      },
    ],
  },
  {
    id: "farsh-vegies",
    group: "myaso",
    title: "Фарш с картошкой и морковкой",
    tag: "Мясо · заготовка",
    ingredients: [
      { product: "Мясо", min: 400, max: 400, unit: "г", note: "на фарш" },
      {
        product: "Картошка",
        min: null,
        max: null,
        unit: "",
        label: "вес не указан",
      },
      {
        product: "Морковка",
        min: null,
        max: null,
        unit: "",
        label: "вес не указан",
      },
    ],
  },
  {
    id: "golubtsy",
    group: "myaso",
    title: "Голубцы с куриным фаршем",
    tag: "Мясо · заготовка",
    ingredients: [
      {
        product: "Грудка",
        min: 1000,
        max: 1000,
        unit: "г",
        note: "на фарш",
      },
      {
        product: "Капуста",
        min: null,
        max: null,
        unit: "",
        label: "вес не указан",
      },
      {
        product: "Рис",
        min: null,
        max: null,
        unit: "",
        label: "вес не указан",
      },
    ],
  },
  {
    id: "farsh-perets",
    group: "myaso",
    title: "Фаршированные перцы",
    tag: "Мясо · заготовка",
    ingredients: [
      { product: "Болгарский перец", min: 5, max: 5, unit: "шт" },
      { product: "Фарш", min: 600, max: 600, unit: "г" },
    ],
  },
  {
    id: "rebra",
    group: "myaso",
    title: "Рёбра",
    tag: "Мясо · заготовка",
    ingredients: [
      {
        product: "Рёбра",
        min: null,
        max: null,
        unit: "",
        label: "вес не указан",
      },
    ],
  },
  {
    id: "golen",
    group: "myaso",
    title: "Голень",
    tag: "Мясо · заготовка",
    ingredients: [
      {
        product: "Голень",
        min: null,
        max: null,
        unit: "",
        label: "вес не указан",
      },
    ],
  },
  {
    id: "nozhki",
    group: "myaso",
    title: "Ножки",
    tag: "Мясо · заготовка",
    ingredients: [
      {
        product: "Ножки",
        min: null,
        max: null,
        unit: "",
        label: "вес не указан",
      },
    ],
  },
  {
    id: "pechen",
    group: "myaso",
    title: "Печень",
    tag: "Мясо · заготовка",
    ingredients: [
      {
        product: "Печень",
        min: null,
        max: null,
        unit: "",
        label: "вес не указан",
      },
    ],
  },
  {
    id: "grudka",
    group: "myaso",
    title: "Грудка",
    tag: "Мясо · заготовка",
    ingredients: [
      {
        product: "Грудка",
        min: null,
        max: null,
        unit: "",
        label: "вес не указан",
      },
    ],
  },
  {
    id: "mintay",
    group: "ryba",
    title: "Минтай",
    tag: "Рыба · заготовка",
    ingredients: [
      {
        product: "Минтай",
        min: null,
        max: null,
        unit: "",
        label: "вес не указан",
      },
    ],
  },
  {
    id: "zhazhka-morkov",
    group: "ovoshchi",
    title: "Зажарка из моркови",
    tag: "Овощи · заготовка",
    ingredients: [
      {
        product: "Морковь",
        min: null,
        max: null,
        unit: "",
        label: "вес не указан",
      },
    ],
  },
  {
    id: "zhazhka-borshch",
    group: "ovoshchi",
    title: "Зажарка на борщ со свёклой",
    tag: "Овощи · заготовка",
    ingredients: [
      {
        product: "Морковь",
        min: null,
        max: null,
        unit: "",
        label: "вес не указан",
      },
      {
        product: "Свёкла",
        min: null,
        max: null,
        unit: "",
        label: "вес не указан",
      },
    ],
  },
];

const STORAGE_KEY = "cook-freezer-v1";
const state = {};
const bought = new Set();
COMPONENTS.forEach((c) => {
  state[c.id] = 0;
});

const $ = (sel) => document.querySelector(sel);

function plural(n, one, few, many) {
  const a = Math.abs(n) % 100;
  const b = a % 10;
  if (a > 10 && a < 20) return many;
  if (b > 1 && b < 5) return few;
  if (b === 1) return one;
  return many;
}

function fmt(n) {
  const r = Math.round(n * 100) / 100;
  return String(r).replace(".", ",");
}

function formatQty(min, max, unit, approx, label) {
  if (min === null || max === null) return label || "по вкусу";
  let a = min,
    b = max,
    u = unit;
  if (unit === "г" && b >= 1000) {
    a /= 1000;
    b /= 1000;
    u = "кг";
  }
  if (unit === "мл" && b >= 1000) {
    a /= 1000;
    b /= 1000;
    u = "л";
  }
  const value = a === b ? fmt(a) : fmt(a) + "–" + fmt(b);
  return (approx ? "≈ " : "") + value + (u ? " " + u : "");
}

function scaledQty(ing, q) {
  const min = ing.min === null ? null : ing.min * q;
  const max = ing.max === null ? null : ing.max * q;
  return formatQty(min, max, ing.unit, ing.approx, ing.label);
}

const STICKERS = {
  syrniki: "🥞",
  "bliny-dough": "🥣",
  "vareniki-dough": "🫓",
  pelmeni: "🥟",
  myaso: "🍖",
  sup: "🍲",
  "farsh-kapusta": "🥬",
  "farsh-vegies": "🥔",
  rebra: "🍖",
  golen: "🍗",
  nozhki: "🍗",
  pechen: "🍗",
  grudka: "🍗",
  mintay: "🐟",
  "zhazhka-morkov": "🥕",
};

const CURD_BOWL_SVG = `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <path d="M10 28h44c0 14-10 24-22 24S10 42 10 28z" fill="#e3bfc4"/>
  <ellipse cx="32" cy="28" rx="22" ry="6" fill="#fffdf8"/>
  <ellipse cx="32" cy="28" rx="22" ry="6" fill="none" stroke="#d8b0b6" stroke-width="2"/>
  <circle cx="23" cy="28" r="1.4" fill="#e8d8cb"/>
  <circle cx="30" cy="26" r="1.4" fill="#e8d8cb"/>
  <circle cx="37" cy="29" r="1.4" fill="#e8d8cb"/>
  <circle cx="27" cy="31" r="1.4" fill="#e8d8cb"/>
  <circle cx="40" cy="26" r="1.4" fill="#e8d8cb"/>
</svg>`;

const MINCE_SVG = `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <path d="M8 30h48c0 14-11 24-24 24S8 44 8 30z" fill="#f6e9e2"/>
  <path d="M8 30h48" stroke="#dcc3b8" stroke-width="2"/>
  <path d="M12 30c2-8 10-12 20-12s18 4 20 12z" fill="#b56a63"/>
  <circle cx="22" cy="27" r="2.2" fill="#c97f76"/>
  <circle cx="30" cy="24" r="2.4" fill="#a85b55"/>
  <circle cx="38" cy="27" r="2.2" fill="#c97f76"/>
  <circle cx="27" cy="29" r="2" fill="#a85b55"/>
  <circle cx="36" cy="28" r="2" fill="#c97f76"/>
  <circle cx="44" cy="25" r="1.6" fill="#a85b55"/>
  <circle cx="18" cy="28" r="1.6" fill="#c97f76"/>
  <circle cx="32" cy="22" r="1.8" fill="#a85b55"/>
  <circle cx="40" cy="22" r="1.6" fill="#c97f76"/>
  <path d="M17 18q3-4 6-2" stroke="#7f9c6e" stroke-width="2" fill="none" stroke-linecap="round"/>
  <path d="M24 16q2-3 4-1" stroke="#6f8a5f" stroke-width="2" fill="none" stroke-linecap="round"/>
</svg>`;

const PEPPER_SVG = `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <path d="M32 16c-3 0-6 1-8 3c-5 1-9 5-9 11c0 4 2 8 4 11c-1 2-2 4-2 6c0 5 5 9 11 9h8c6 0 11-4 11-9c0-2-1-4-2-6c2-3 4-7 4-11c0-6-4-10-9-11c-2-2-5-3-8-3z" fill="#d9534f"/>
  <path d="M32 18v30" stroke="#b83c3a" stroke-width="1.5" opacity=".45"/>
  <path d="M23 27c-2 6 0 13 4 18" stroke="#b83c3a" stroke-width="1.5" fill="none" stroke-linecap="round" opacity=".45"/>
  <path d="M41 27c2 6 0 13-4 18" stroke="#b83c3a" stroke-width="1.5" fill="none" stroke-linecap="round" opacity=".45"/>
  <path d="M32 16c0-4 2-7 6-8" stroke="#5f7a4f" stroke-width="3" fill="none" stroke-linecap="round"/>
  <path d="M32 16c0-4-2-7-6-8" stroke="#6f8a5f" stroke-width="3" fill="none" stroke-linecap="round"/>
  <ellipse cx="26" cy="30" rx="2.5" ry="7" fill="#e8736f" opacity=".55"/>
</svg>`;

const SVG_STICKERS = {
  syrki: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <g transform="rotate(-10 32 32)">
    <rect x="8" y="22" width="46" height="20" rx="9" fill="#7c4b3a"/>
    <rect x="8" y="22" width="46" height="8" rx="9" fill="#96614a"/>
    <ellipse cx="54" cy="32" rx="5" ry="10" fill="#fff6ec"/>
    <ellipse cx="54" cy="32" rx="5" ry="10" fill="none" stroke="#7c4b3a" stroke-width="2"/>
    <circle cx="52" cy="29" r="1.2" fill="#e7d6c6"/>
    <circle cx="55" cy="33" r="1.2" fill="#e7d6c6"/>
    <circle cx="52" cy="36" r="1.2" fill="#e7d6c6"/>
  </g>
</svg>`,
  "bliny-tvorog": CURD_BOWL_SVG,
  "vareniki-tvorog": CURD_BOWL_SVG,
  "bliny-farsh": MINCE_SVG,
  farsh: MINCE_SVG,
  "farsh-perets": PEPPER_SVG,
  "zhazhka-borshch": `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <path d="M32 22C24 22 14 28 12 38C10 48 18 56 32 56C46 56 54 48 52 38C50 28 40 22 32 22Z" fill="#8e4a6b"/>
  <path d="M32 22C30 12 34 6 42 4C44 12 38 20 32 22Z" fill="#7f9c6e"/>
  <path d="M32 22C34 12 30 6 22 4C20 12 26 20 32 22Z" fill="#6f8a5f"/>
  <path d="M32 22C32 14 32 8 32 4" stroke="#5f7a4f" stroke-width="2" fill="none"/>
  <path d="M32 56C32 58 32 60 32 62" stroke="#6b3550" stroke-width="3" stroke-linecap="round"/>
  <ellipse cx="22" cy="40" rx="2" ry="4" fill="#a9678a" opacity=".55"/>
  <ellipse cx="42" cy="36" rx="1.6" ry="3" fill="#a9678a" opacity=".45"/>
</svg>`,
  golubtsy: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <rect x="8" y="30" width="44" height="16" rx="8" fill="#7f9c6e"/>
  <ellipse cx="8" cy="38" rx="4" ry="8" fill="#f3e3c8"/>
  <ellipse cx="8" cy="38" rx="4" ry="8" fill="none" stroke="#6f8a5f" stroke-width="1.5"/>
  <path d="M14 30q6-4 12 0" stroke="#6f8a5f" stroke-width="1.5" fill="none"/>
  <path d="M28 30q6-4 12 0" stroke="#6f8a5f" stroke-width="1.5" fill="none"/>
  <rect x="16" y="18" width="40" height="14" rx="7" fill="#8fae7c"/>
  <ellipse cx="16" cy="25" rx="3.5" ry="7" fill="#f3e3c8"/>
  <ellipse cx="16" cy="25" rx="3.5" ry="7" fill="none" stroke="#6f8a5f" stroke-width="1.5"/>
  <path d="M24 18q5-3 10 0" stroke="#6f8a5f" stroke-width="1.5" fill="none"/>
</svg>`,
};

function stickerHTML(id) {
  return SVG_STICKERS[id] || STICKERS[id] || "🍽️";
}

function cardHTML(c) {
  const q = state[c.id] || 0;
  const displayQty = q > 0 ? q : 1;
  const label =
    q > 0
      ? "на " + q + " " + plural(q, "порцию", "порции", "порций")
      : "на 1 порцию";
  const rows = c.ingredients
    .map((ing) => {
      const note = ing.note
        ? ' <span class="note">(' + ing.note + ")</span>"
        : "";
      return (
        "<li><span>" +
        ing.product +
        "</span><span>" +
        scaledQty(ing, displayQty) +
        note +
        "</span></li>"
      );
    })
    .join("");
  const controls =
    q > 0
      ? '<button class="step" data-act="dec" data-id="' +
        c.id +
        '" aria-label="меньше" type="button">−</button>' +
        '<span class="count">' +
        q +
        "</span>" +
        '<button class="step" data-act="inc" data-id="' +
        c.id +
        '" aria-label="больше" type="button">+</button>' +
        '<span class="portions">' +
        plural(q, "порция", "порции", "порций") +
        "</span>"
      : '<button class="add" data-act="add" data-id="' +
        c.id +
        '" type="button">Добавить</button>';
  return (
    '<article class="card' +
    (q > 0 ? " active" : "") +
    '" data-id="' +
    c.id +
    '" data-group="' +
    c.group +
    '">' +
    '<div class="card-head">' +
    '<div class="card-title"><span class="tag">' +
    c.tag +
    "</span><h3>" +
    c.title +
    "</h3></div>" +
    '<span class="card-sticker" aria-hidden="true">' +
    stickerHTML(c.id) +
    "</span>" +
    "</div>" +
    '<div><p class="preview-label">' +
    label +
    '</p><ul class="ing">' +
    rows +
    "</ul></div>" +
    '<div class="controls">' +
    controls +
    "</div>" +
    "</article>"
  );
}

function renderComponents() {
  $("#components").innerHTML = GROUPS.map((g) => {
    const items = COMPONENTS.filter((c) => c.group === g.id);
    if (!items.length) return "";
    return (
      '<div class="group"><h3 class="group-title">' +
      g.title +
      "</h3>" +
      '<div class="grid">' +
      items.map(cardHTML).join("") +
      "</div></div>"
    );
  }).join("");
}

function aggregate() {
  const map = new Map();
  COMPONENTS.forEach((c) => {
    const q = state[c.id] || 0;
    if (!q) return;
    c.ingredients.forEach((ing) => {
      let a = map.get(ing.product);
      if (!a) {
        a = {
          name: ing.product,
          min: 0,
          max: 0,
          unit: ing.unit || "",
          approx: false,
          hasNum: false,
          label: "по вкусу",
          sources: [],
          unmeasured: [],
        };
        map.set(ing.product, a);
      }
      if (ing.min === null) {
        a.unmeasured.push(c.title);
        a.label = ing.label || "по вкусу";
      } else {
        a.min += ing.min * q;
        a.max += ing.max * q;
        a.hasNum = true;
        a.unit = ing.unit;
        a.approx = a.approx || !!ing.approx;
        a.sources.push(c.title + " ×" + q);
      }
    });
  });
  return Array.from(map.values());
}

function renderShopping() {
  const items = aggregate();
  const host = $("#shopping");
  const hint = $("#shop-hint");
  if (!items.length) {
    host.innerHTML =
      '<p class="empty">Пока ничего не выбрано — добавь блюда выше, и список соберётся сам.</p>';
    hint.textContent = "";
    return;
  }
  hint.textContent =
    "Позиций: " +
    items.length +
    ". Отмечай купленное — список сохранится в браузере.";
  host.innerHTML =
    '<ul class="shop-list">' +
    items
      .map((it) => {
        let amount = it.hasNum
          ? formatQty(it.min, it.max, it.unit, it.approx)
          : it.label || "по вкусу";
        if (it.hasNum && it.unmeasured.length)
          amount += " + " + (it.label || "по вкусу");
        const parts = [];
        if (it.sources.length) parts.push(it.sources.join(" · "));
        const extra = it.unmeasured.filter((t) => t !== it.name);
        if (extra.length) {
          parts.push(
            it.label === "вес не указан"
              ? extra.join(" · ")
              : "по вкусу: " + extra.join(" · "),
          );
        }
        const isBought = bought.has(it.name);
        return (
          '<li class="shop-item' +
          (isBought ? " bought" : "") +
          '">' +
          '<label><input type="checkbox" data-buy="' +
          it.name +
          '"' +
          (isBought ? " checked" : "") +
          '><span class="pname">' +
          it.name +
          "</span></label>" +
          '<span class="pamount">' +
          amount +
          "</span>" +
          '<div class="src">' +
          parts.join(" · ") +
          "</div>" +
          "</li>"
        );
      })
      .join("") +
    "</ul>";
}

function render() {
  renderComponents();
  renderShopping();
  save();
}

function buildText() {
  const items = aggregate();
  if (!items.length) return "Список покупок пуст.";
  return items
    .map((it) => {
      let amount = it.hasNum
        ? formatQty(it.min, it.max, it.unit, it.approx)
        : it.label || "по вкусу";
      if (it.hasNum && it.unmeasured.length)
        amount += " + " + (it.label || "по вкусу");
      return "— " + it.name + ": " + amount;
    })
    .join("\n");
}

function save() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ state: state, bought: Array.from(bought) }),
    );
  } catch (e) {}
}

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const data = JSON.parse(raw);
    if (data.state) {
      Object.keys(state).forEach((id) => {
        if (typeof data.state[id] === "number")
          state[id] = data.state[id];
      });
    }
    if (Array.isArray(data.bought))
      data.bought.forEach((n) => bought.add(n));
  } catch (e) {}
}

let toastTimer;
function toast(message) {
  let el = document.querySelector(".toast");
  if (!el) {
    el = document.createElement("div");
    el.className = "toast";
    document.body.appendChild(el);
  }
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 1800);
}

async function copyList() {
  const text = buildText();
  try {
    await navigator.clipboard.writeText(text);
    toast("Список скопирован");
  } catch (e) {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      toast("Список скопирован");
    } catch (_) {
      toast("Не удалось скопировать");
    }
    ta.remove();
  }
}

document.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-act]");
  if (!btn) return;
  const id = btn.dataset.id;
  if (!(id in state)) return;
  const act = btn.dataset.act;
  if (act === "add") state[id] = 1;
  if (act === "inc") state[id] = Math.min(12, state[id] + 1);
  if (act === "dec") state[id] = Math.max(0, state[id] - 1);
  render();
});

document.addEventListener("change", (e) => {
  if (e.target.matches("[data-buy]")) {
    const name = e.target.dataset.buy;
    if (e.target.checked) bought.add(name);
    else bought.delete(name);
    renderShopping();
    save();
  }
  if (e.target.matches("[data-grocery-bought]")) {
    const index = parseInt(e.target.dataset.groceryBought, 10);
    if (!Number.isNaN(index) && groceryList[index]) {
      groceryList[index].bought = e.target.checked;
      renderGroceryList();
      saveGroceryList();
    }
  }
});

$("#copy").addEventListener("click", copyList);
$("#clear").addEventListener("click", () => {
  COMPONENTS.forEach((c) => {
    state[c.id] = 0;
  });
  bought.clear();
  render();
  toast("Список очищен");
});

const TAB_KEY = "cook-active-tab-v1";
const tabButtons = document.querySelectorAll("[data-tab]");
const tabPanels = {
  prep: document.getElementById("panel-prep"),
  grocery: document.getElementById("panel-grocery"),
  menu: document.getElementById("panel-menu"),
};

function activateTab(key) {
  const btn = Array.from(tabButtons).find(
    (b) => b.dataset.tab === key,
  );
  if (!btn) return;
  tabButtons.forEach((b) => {
    const active = b === btn;
    b.classList.toggle("active", active);
    b.setAttribute("aria-selected", active ? "true" : "false");
  });
  Object.entries(tabPanels).forEach(([k, el]) => {
    el.classList.toggle("hidden", k !== key);
  });
  try {
    localStorage.setItem(TAB_KEY, key);
  } catch (e) {}
}

tabButtons.forEach((btn, index) => {
  btn.addEventListener("click", () => activateTab(btn.dataset.tab));
  btn.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next =
      e.key === "ArrowRight"
        ? (index + 1) % tabButtons.length
        : (index - 1 + tabButtons.length) % tabButtons.length;
    tabButtons[next].focus();
    tabButtons[next].click();
  });
});

const WEEK_KEY = "cook-week-plan-v1";

function emptyMenu() {
  return {
    breakfast: null,
    snack: [],
    lunch: { garnish: null, protein: null },
    dinner: { garnish: null, protein: null },
  };
}

function parseAmount(amount) {
  const text = String(amount || "").replace(/,/g, ".");
  const match = text.match(
    /(\d+(?:\.\d+)?)\s*(?:[–-]\s*\d+(?:\.\d+)?)?\s*(г|шт|мл|уп)?/,
  );
  if (!match) return { qty: 1, unit: "шт" };
  const qty = parseFloat(match[1]);
  return {
    qty: qty > 0 ? qty : 1,
    unit: match[2] || "шт",
  };
}

function makePlanItem(name, amount) {
  const parsed = parseAmount(amount);
  return {
    name: name,
    amount: amount,
    qty: parsed.qty,
    base: parsed.qty,
    unit: parsed.unit,
  };
}

function normalizePlanItem(item) {
  if (!item) return null;
  const parsed = parseAmount(item.amount || "");
  return {
    name: item.name,
    amount: item.amount || "",
    qty: typeof item.qty === "number" ? item.qty : parsed.qty,
    base: typeof item.base === "number" ? item.base : parsed.qty,
    unit: item.unit || parsed.unit,
  };
}

let weekMenu = emptyMenu();
let pendingGarnish = null;

function saveWeek() {
  try {
    localStorage.setItem(WEEK_KEY, JSON.stringify({ menu: weekMenu }));
  } catch (e) {}
}

function loadWeek() {
  try {
    const raw = localStorage.getItem(WEEK_KEY);
    if (!raw) return;
    const data = JSON.parse(raw);
    const source = data.menu || (data.plan && data.plan.mon);
    if (!source) return;
    weekMenu = Object.assign(emptyMenu(), source);
    weekMenu.breakfast = normalizePlanItem(source.breakfast);
    weekMenu.snack = (
      Array.isArray(source.snack)
        ? source.snack
        : source.snack
          ? [source.snack]
          : []
    )
      .map(normalizePlanItem)
      .filter(Boolean);
    weekMenu.lunch = {
      garnish: normalizePlanItem(source.lunch && source.lunch.garnish),
      protein: normalizePlanItem(source.lunch && source.lunch.protein),
    };
    weekMenu.dinner = {
      garnish: normalizePlanItem(source.dinner && source.dinner.garnish),
      protein: normalizePlanItem(source.dinner && source.dinner.protein),
    };
  } catch (e) {}
}

function menuItemType(item) {
  const section = item.closest(".menu-section");
  if (!section) return null;
  if (section.classList.contains("grocery-section")) return null;
  const title = section.querySelector(".menu-section-title");
  if (!title) return null;
  const text = title.textContent.toLowerCase();
  if (text.includes("завтрак")) return "breakfast";
  if (text.includes("перекус")) return "snack";
  if (text.includes("гарниры")) return "garnish";
  if (text.includes("белок")) return "protein";
  return null;
}

function menuItemName(item) {
  const el = item.querySelector(".menu-item-name");
  return el ? el.textContent.trim().replace(/\s+/g, " ") : "";
}

function menuItemAmount(item) {
  const el = item.querySelector(".menu-item-amount");
  return el ? el.textContent.trim().replace(/\s+/g, " ") : "";
}

function handleMenuPick(type, name, amount) {
  if (type === "breakfast") {
    weekMenu.breakfast = makePlanItem(name, amount);
    toast("Завтрак: " + name);
  } else if (type === "snack") {
    if (!Array.isArray(weekMenu.snack)) weekMenu.snack = [];
    if (!weekMenu.snack.some((s) => s.name === name)) {
      weekMenu.snack.push(makePlanItem(name, amount));
      toast("Перекус: " + name);
    } else {
      toast("Уже в перекусе");
    }
  } else if (type === "garnish") {
    pendingGarnish = makePlanItem(name, amount);
    toast("Гарнир выбран — теперь белок");
  } else if (type === "protein") {
    if (!pendingGarnish) {
      toast("Сначала выбери гарнир");
      return;
    }
    const pair = {
      garnish: pendingGarnish,
      protein: makePlanItem(name, amount),
    };
    let target;
    if (!weekMenu.lunch.garnish || !weekMenu.lunch.protein)
      target = "lunch";
    else if (!weekMenu.dinner.garnish || !weekMenu.dinner.protein)
      target = "dinner";
    else target = "dinner";
    weekMenu[target] = pair;
    pendingGarnish = null;
    toast(target === "lunch" ? "Обед собран" : "Ужин собран");
  }
  renderWeek();
  saveWeek();
  renderNutrition();
}

function planItemHTML(item, key) {
  const label = item.unit === "г" ? "Вес:" : "Кол-во:";
  return (
    '<span class="plan-item">' +
    item.name +
    "</span>" +
    '<span class="plan-qty-wrap">' +
    '<span class="plan-qty-label">' +
    label +
    "</span>" +
    '<input type="number" class="plan-qty" data-plan-qty="' +
    key +
    '" min="0.1" step="0.1" value="' +
    item.qty +
    '">' +
    '<span class="plan-unit">' +
    item.unit +
    "</span>" +
    "</span>"
  );
}

function renderWeek() {
  const planHost = $("#week-plan");
  const hintHost = $("#week-hint");
  if (!planHost) return;
  const slots = [
    { key: "breakfast", label: "Завтрак" },
    { key: "lunch", label: "Обед" },
    { key: "dinner", label: "Ужин" },
    { key: "snack", label: "Перекус" },
  ];
  planHost.innerHTML =
    '<div class="week-plan-card">' +
    slots
      .map((slot) => {
        let value = '<span class="week-slot-empty">—</span>';
        let remove = "";
        if (slot.key === "breakfast") {
          const item = weekMenu.breakfast;
          if (item) {
            value = planItemHTML(item, "breakfast");
            remove =
              '<button class="slot-remove" data-remove="breakfast" type="button" aria-label="Убрать">×</button>';
          }
        } else if (slot.key === "snack") {
          const snacks = Array.isArray(weekMenu.snack) ? weekMenu.snack : [];
          if (snacks.length) {
            value =
              '<div class="snack-plan-list">' +
              snacks
                .map(
                  (snack, index) =>
                    '<div class="snack-plan-item">' +
                    planItemHTML(snack, "snack:" + index) +
                    '<button class="slot-remove" data-remove-snack="' +
                    index +
                    '" type="button" aria-label="Убрать">×</button></div>',
                )
                .join("") +
              "</div>";
          }
        } else {
          const pair = weekMenu[slot.key];
          if (pair.garnish && pair.protein) {
            value =
              planItemHTML(pair.garnish, slot.key + ":garnish") +
              '<span class="plan-plus"> + </span>' +
              planItemHTML(pair.protein, slot.key + ":protein");
            remove =
              '<button class="slot-remove" data-remove="' +
              slot.key +
              '" type="button" aria-label="Убрать">×</button>';
          }
        }
        return (
          '<div class="week-slot"><span class="week-slot-label">' +
          slot.label +
          '</span><div class="week-slot-value">' +
          value +
          "</div>" +
          remove +
          "</div>"
        );
      })
      .join("") +
    "</div>";
  if (hintHost) {
    hintHost.textContent = pendingGarnish
      ? "Выбран гарнир: " +
        pendingGarnish.name +
        ". Теперь выбери белок — пара уйдёт в обед или ужин."
      : "";
  }
  document.querySelectorAll(".menu-item").forEach((item) => {
    const type = menuItemType(item);
    const name = menuItemName(item);
    let inPlan = false;
    if (type === "breakfast")
      inPlan = !!(
        weekMenu.breakfast && weekMenu.breakfast.name === name
      );
    if (type === "snack")
      inPlan = !!(
        Array.isArray(weekMenu.snack) &&
        weekMenu.snack.some((s) => s.name === name)
      );
    if (type === "garnish")
      inPlan = !!(
        (weekMenu.lunch.garnish &&
          weekMenu.lunch.garnish.name === name) ||
        (weekMenu.dinner.garnish &&
          weekMenu.dinner.garnish.name === name) ||
        (pendingGarnish && pendingGarnish.name === name)
      );
    if (type === "protein")
      inPlan = !!(
        (weekMenu.lunch.protein &&
          weekMenu.lunch.protein.name === name) ||
        (weekMenu.dinner.protein &&
          weekMenu.dinner.protein.name === name)
      );
    item.classList.toggle("in-plan", inPlan);
  });
}

document.addEventListener("click", (e) => {
  const menuItem = e.target.closest(".menu-item");
  if (menuItem) {
    const type = menuItemType(menuItem);
    if (type) {
      handleMenuPick(
        type,
        menuItemName(menuItem),
        menuItemAmount(menuItem),
      );
    }
    return;
  }
  const removeSnackBtn = e.target.closest("[data-remove-snack]");
  if (removeSnackBtn) {
    const index = parseInt(removeSnackBtn.dataset.removeSnack, 10);
    if (!Number.isNaN(index) && Array.isArray(weekMenu.snack)) {
      weekMenu.snack.splice(index, 1);
      renderWeek();
      saveWeek();
      renderNutrition();
    }
    return;
  }
  const removeBtn = e.target.closest("[data-remove]");
  if (removeBtn) {
    const key = removeBtn.dataset.remove;
    if (key === "breakfast") weekMenu.breakfast = null;
    else if (key === "snack") weekMenu.snack = [];
    else weekMenu[key] = { garnish: null, protein: null };
    renderWeek();
    saveWeek();
    renderNutrition();
    return;
  }
  if (e.target.closest("#clear-day")) {
    weekMenu = emptyMenu();
    pendingGarnish = null;
    renderWeek();
    saveWeek();
    renderNutrition();
    toast("Меню очищено");
  }
});

const GROCERY = [
  {
    title: "🌾 Крупы и бобовые",
    unit: "кг",
    items: [
      { name: "Рис", icon: "🍚", note: "белый, бурый, круглозёрный" },
      { name: "Гречка", icon: "🌾", note: "ядрица, продел" },
      { name: "Булгур", icon: "🌾" },
      { name: "Перловка", icon: "🌾" },
      { name: "Пшено", icon: "🌾" },
      {
        name: "Овсяные хлопья",
        icon: "🥣",
        note: "геркулес, быстрого приготовления",
      },
      { name: "Манная крупа", icon: "🥣" },
    ],
  },
  {
    title: "🍝 Макароны и лапша",
    unit: "уп",
    items: [
      { name: "Макароны", icon: "🍝", note: "спагетти, пенне, рожки, фузилли" },
      { name: "Лапша", icon: "🍜", note: "яичная, рисовая, гречневая" },
    ],
  },
  {
    title: "🧂 Мука, сахар, соль",
    unit: "кг",
    items: [
      {
        name: "Мука пшеничная",
        icon: "🌾",
        note: "высший сорт, цельнозерновая",
      },
      { name: "Сахар", icon: "🍬", note: "белый, тростниковый" },
      { name: "Соль", icon: "🧂", note: "поваренная, морская" },
    ],
  },
  {
    title: "🧁 Добавки для выпечки",
    unit: "уп",
    items: [
      { name: "Сода", icon: "🧁" },
      { name: "Разрыхлитель", icon: "🧁" },
      { name: "Дрожжи", icon: "🍞", note: "сухие, прессованные" },
      { name: "Ванилин, ванильный сахар", icon: "🍦" },
    ],
  },
  {
    title: "🫗 Масла, соусы, уксус",
    unit: "шт",
    items: [
      {
        name: "Масло растительное",
        icon: "🫒",
        note: "подсолнечное, оливковое",
      },
      { name: "Томатная паста", icon: "🍅" },
      { name: "Уксус", icon: "🧴", note: "9%, яблочный, бальзамический" },
    ],
  },
  {
    title: "🌶️ Специи и приправы",
    unit: "уп",
    items: [
      { name: "Перец", icon: "🌶️", note: "чёрный, красный, паприка" },
      { name: "Лавровый лист", icon: "🌿" },
      { name: "Смесь специй", icon: "🧂" },
      { name: "Бульонные кубики или паста", icon: "🍲" },
    ],
  },
  {
    title: "🥫 Консервы и баночное",
    unit: "шт",
    items: [
      { name: "Горошек зелёный", icon: "🫛" },
      { name: "Кукуруза", icon: "🌽" },
      { name: "Фасоль консервированная", icon: "🫘" },
    ],
  },
];

const NUTRITION = {
  "Творог с бананом": {
    kcal: 300,
    protein: 25,
    fat: 8,
    carbs: 35,
    fiber: 3,
    veg: 0,
  },
  Сырники: { kcal: 350, protein: 20, fat: 15, carbs: 40, fiber: 2, veg: 0 },
  Сырки: { kcal: 250, protein: 10, fat: 12, carbs: 30, fiber: 1, veg: 0 },
  "Блины с творогом": {
    kcal: 350,
    protein: 18,
    fat: 12,
    carbs: 45,
    fiber: 2,
    veg: 0,
  },
  "Блины с мясом": {
    kcal: 400,
    protein: 22,
    fat: 18,
    carbs: 40,
    fiber: 2,
    veg: 0,
  },
  "2 яйца": { kcal: 140, protein: 12, fat: 10, carbs: 1, fiber: 0, veg: 0 },
  "Квашеная капуста": {
    kcal: 20,
    protein: 1,
    fat: 0,
    carbs: 4,
    fiber: 2,
    veg: 100,
  },
  "Салат со свёклой и сыром": {
    kcal: 200,
    protein: 7,
    fat: 12,
    carbs: 12,
    fiber: 2,
    veg: 150,
  },
  "Лаваш с ветчиной и сыром": {
    kcal: 350,
    protein: 18,
    fat: 15,
    carbs: 35,
    fiber: 2,
    veg: 30,
  },
  "Протеиновый пудинг + Dr. Corner": {
    kcal: 150,
    protein: 20,
    fat: 5,
    carbs: 8,
    fiber: 1,
    veg: 0,
  },
  "Рис отварной": {
    kcal: 200,
    protein: 4,
    fat: 1,
    carbs: 42,
    fiber: 1,
    veg: 0,
  },
  Макароны: { kcal: 230, protein: 8, fat: 1, carbs: 45, fiber: 2, veg: 0 },
  "Гречка отварная": {
    kcal: 170,
    protein: 6,
    fat: 1,
    carbs: 35,
    fiber: 5,
    veg: 0,
  },
  "Перловка отварная": {
    kcal: 190,
    protein: 6,
    fat: 1,
    carbs: 40,
    fiber: 6,
    veg: 0,
  },
  "Булгур с киноа («Националь»)": {
    kcal: 200,
    protein: 6,
    fat: 1,
    carbs: 40,
    fiber: 5,
    veg: 0,
  },
  "Картофель отварной/запечённый": {
    kcal: 170,
    protein: 4,
    fat: 0,
    carbs: 40,
    fiber: 4,
    veg: 200,
  },
  "Рагу овощное": {
    kcal: 120,
    protein: 4,
    fat: 3,
    carbs: 20,
    fiber: 8,
    veg: 225,
  },
  "Капуста тушёная": {
    kcal: 80,
    protein: 2,
    fat: 2,
    carbs: 12,
    fiber: 4,
    veg: 150,
  },
  "Овощной салат": {
    kcal: 50,
    protein: 2,
    fat: 2,
    carbs: 8,
    fiber: 3,
    veg: 175,
  },
  "Куриная грудка": {
    kcal: 200,
    protein: 30,
    fat: 5,
    carbs: 0,
    fiber: 0,
    veg: 0,
  },
  "Куриная грудка варёно-копчёная (Волковская)": {
    kcal: 180,
    protein: 25,
    fat: 6,
    carbs: 1,
    fiber: 0,
    veg: 0,
  },
  "Куриные котлеты": {
    kcal: 220,
    protein: 25,
    fat: 10,
    carbs: 8,
    fiber: 1,
    veg: 30,
  },
  "Куриные фрикадельки/тефтели на пару": {
    kcal: 200,
    protein: 25,
    fat: 8,
    carbs: 6,
    fiber: 1,
    veg: 20,
  },
  "Свиная запеканка": {
    kcal: 250,
    protein: 18,
    fat: 15,
    carbs: 12,
    fiber: 1,
    veg: 30,
  },
  "Запеканка куриная": {
    kcal: 180,
    protein: 20,
    fat: 8,
    carbs: 6,
    fiber: 1,
    veg: 40,
  },
  "Оладьи из печени": {
    kcal: 220,
    protein: 18,
    fat: 10,
    carbs: 15,
    fiber: 2,
    veg: 40,
  },
  "Минтай (филе)": {
    kcal: 100,
    protein: 20,
    fat: 1,
    carbs: 0,
    fiber: 0,
    veg: 0,
  },
  "Кальмары, фаршированные гречкой и яйцом": {
    kcal: 220,
    protein: 20,
    fat: 6,
    carbs: 20,
    fiber: 2,
    veg: 0,
  },
  "Куриное филе в кунжутном соусе": {
    kcal: 250,
    protein: 30,
    fat: 10,
    carbs: 10,
    fiber: 1,
    veg: 0,
  },
};

function renderGrocery() {
  const host = $("#grocery");
  if (!host) return;
  host.innerHTML = GROCERY.map(
    (section) =>
      '<div class="menu-section grocery-section"><h3 class="menu-section-title">' +
      section.title +
      '</h3><div class="menu-items">' +
      section.items
        .map((item) => {
          const entry = groceryList.find(
            (e) => e.name === item.name && e.unit === "шт",
          );
          const qty = entry ? entry.qty : 0;
          const control =
            qty > 0
              ? '<div class="grocery-control">' +
                '<button class="step" data-grocery-dec="' +
                item.name +
                '" type="button" aria-label="Меньше">−</button>' +
                '<span class="count">' +
                qty +
                "</span>" +
                '<button class="step" data-grocery-inc="' +
                item.name +
                '" type="button" aria-label="Больше">+</button>' +
                "</div>"
              : '<div class="grocery-control">' +
                '<button class="grocery-add" data-grocery-add="' +
                item.name +
                '" type="button">Добавить</button>' +
                "</div>";
          return (
            '<div class="grocery-card">' +
            '<span class="grocery-icon">' +
            item.icon +
            "</span>" +
            '<div class="grocery-info"><div class="grocery-name">' +
            item.name +
            "</div>" +
            (item.note
              ? '<div class="grocery-note">' + item.note + "</div>"
              : "") +
            "</div>" +
            control +
            "</div>"
          );
        })
        .join("") +
      "</div></div>",
  ).join("");
}

const GROCERY_LIST_KEY = "cook-grocery-list-v1";
let groceryList = [];

function formatNum(n) {
  return String(Math.round(n * 100) / 100).replace(".", ",");
}

function saveGroceryList() {
  try {
    localStorage.setItem(GROCERY_LIST_KEY, JSON.stringify(groceryList));
  } catch (e) {}
}

function loadGroceryList() {
  try {
    const raw = localStorage.getItem(GROCERY_LIST_KEY);
    if (!raw) return;
    const data = JSON.parse(raw);
    if (Array.isArray(data)) {
      groceryList = data.filter(
        (entry) =>
          entry &&
          typeof entry.name === "string" &&
          typeof entry.qty === "number" &&
          typeof entry.unit === "string",
      );
    }
  } catch (e) {}
}

function renderGroceryList() {
  const host = $("#grocery-list");
  if (!host) return;
  const hint = $("#grocery-hint");
  if (hint) {
    const boughtCount = groceryList.filter((e) => e.bought).length;
    hint.textContent = groceryList.length
      ? "Позиций: " + groceryList.length + " · куплено: " + boughtCount
      : "";
  }
  if (!groceryList.length) {
    host.innerHTML =
      '<p class="grocery-list-empty">Пока ничего не добавлено — нажми «+» у продукта.</p>';
    return;
  }
  host.innerHTML =
    '<div class="grocery-list">' +
    groceryList
      .map((entry, index) => {
        const bought = !!entry.bought;
        return (
          '<div class="grocery-list-item' +
          (bought ? " bought" : "") +
          '">' +
          '<label class="grocery-list-check">' +
          '<input type="checkbox" data-grocery-bought="' +
          index +
          '"' +
          (bought ? " checked" : "") +
          ">" +
          '<span class="grocery-list-icon">' +
          entry.icon +
          "</span>" +
          '<span class="grocery-list-name">' +
          entry.name +
          "</span>" +
          "</label>" +
          '<span class="grocery-list-qty">' +
          formatNum(entry.qty) +
          " " +
          entry.unit +
          "</span>" +
          '<button class="slot-remove" data-remove-grocery="' +
          index +
          '" type="button" aria-label="Убрать">×</button>' +
          "</div>"
        );
      })
      .join("") +
    "</div>";
}

function changeGroceryQty(name, delta) {
  const section = GROCERY.find((s) =>
    s.items.some((item) => item.name === name),
  );
  if (!section) return;
  const item = section.items.find((i) => i.name === name);
  if (!item) return;
  let entry = groceryList.find(
    (entry) => entry.name === name && entry.unit === "шт",
  );
  if (!entry) {
    if (delta <= 0) return;
    entry = {
      name: name,
      icon: item.icon,
      qty: 0,
      unit: "шт",
      bought: false,
    };
    groceryList.push(entry);
  }
  entry.qty += delta;
  entry.bought = false;
  if (entry.qty <= 0) {
    groceryList = groceryList.filter((e) => e !== entry);
  }
  renderGrocery();
  renderGroceryList();
  saveGroceryList();
}

const TARGETS_KEY = "cook-nutrition-targets-v2";
const DEFAULT_TARGETS = {
  kcal: 1700,
  protein: 120,
  fat: 50,
  carbs: 190,
  fiber: 25,
};
const targets = Object.assign({}, DEFAULT_TARGETS);

function loadTargets() {
  try {
    const raw = localStorage.getItem(TARGETS_KEY);
    if (!raw) return;
    const data = JSON.parse(raw);
    Object.keys(DEFAULT_TARGETS).forEach((key) => {
      if (typeof data[key] === "number") targets[key] = data[key];
    });
  } catch (e) {}
}

function saveTargets() {
  try {
    localStorage.setItem(TARGETS_KEY, JSON.stringify(targets));
  } catch (e) {}
}

function syncTargetInputs() {
  Object.keys(DEFAULT_TARGETS).forEach((key) => {
    const el = document.getElementById("target-" + key);
    if (el) el.value = targets[key];
  });
}

function selectedMenuItems() {
  const items = [];
  if (weekMenu.breakfast) items.push(weekMenu.breakfast);
  if (Array.isArray(weekMenu.snack)) {
    weekMenu.snack.forEach((snack) => items.push(snack));
  }
  if (weekMenu.lunch.garnish) items.push(weekMenu.lunch.garnish);
  if (weekMenu.lunch.protein) items.push(weekMenu.lunch.protein);
  if (weekMenu.dinner.garnish) items.push(weekMenu.dinner.garnish);
  if (weekMenu.dinner.protein) items.push(weekMenu.dinner.protein);
  return items;
}

function scaledNutrition(item) {
  const n = NUTRITION[item.name];
  if (!n) return null;
  const base = item.base || 1;
  const qty = item.qty || base;
  const factor = qty / base;
  return {
    kcal: n.kcal * factor,
    protein: n.protein * factor,
    fat: n.fat * factor,
    carbs: n.carbs * factor,
    fiber: n.fiber * factor,
  };
}

function menuNutrition() {
  const total = { kcal: 0, protein: 0, fat: 0, carbs: 0, fiber: 0 };
  selectedMenuItems().forEach((item) => {
    const n = scaledNutrition(item);
    if (!n) return;
    total.kcal += n.kcal;
    total.protein += n.protein;
    total.fat += n.fat;
    total.carbs += n.carbs;
    total.fiber += n.fiber;
  });
  return total;
}

function nutritionCard(title, data) {
  const rows = [
    ["Калории", data.kcal, "ккал"],
    ["Белки", data.protein, "г"],
    ["Жиры", data.fat, "г"],
    ["Углеводы", data.carbs, "г"],
    ["Клетчатка", data.fiber, "г"],
  ];
  return (
    '<div class="nutrition-card"><h4>' +
    title +
    "</h4>" +
    rows
      .map(
        (row) =>
          '<div class="nut-row"><span>' +
          row[0] +
          "</span><span>" +
          formatNum(row[1]) +
          " " +
          row[2] +
          "</span></div>",
      )
      .join("") +
    "</div>"
  );
}

function balanceItem(label, value, target, unit) {
  const diff = target - value;
  const ok = diff <= 0;
  return (
    '<div class="balance-item ' +
    (ok ? "good" : "bad") +
    '">' +
    label +
    ": " +
    formatNum(value) +
    " / " +
    formatNum(target) +
    " " +
    unit +
    " — " +
    (ok ? "норма" : "не хватает " + formatNum(diff) + " " + unit) +
    "</div>"
  );
}

function renderNutrition() {
  const host = $("#nutrition-summary");
  if (!host) return;
  const day = menuNutrition();
  if (day.kcal <= 0) {
    host.innerHTML =
      '<p class="empty">Меню пока пустое — выбери блюда выше.</p>';
    return;
  }
  const kcalOk =
    day.kcal >= targets.kcal * 0.9 && day.kcal <= targets.kcal * 1.1;
  let kcalText;
  if (kcalOk) kcalText = "норма";
  else if (day.kcal < targets.kcal * 0.9)
    kcalText = "не хватает " + formatNum(targets.kcal - day.kcal) + " ккал";
  else kcalText = "перебор " + formatNum(day.kcal - targets.kcal) + " ккал";
  const portions = selectedMenuItems()
    .map((item) => {
      const n = scaledNutrition(item);
      if (!n) return "";
      return (
        '<div class="nut-row"><span>' +
        item.name +
        " (" +
        formatNum(item.qty) +
        " " +
        item.unit +
        ")</span><span>" +
        formatNum(n.kcal) +
        " ккал · Б" +
        formatNum(n.protein) +
        " Ж" +
        formatNum(n.fat) +
        " У" +
        formatNum(n.carbs) +
        "</span></div>"
      );
    })
    .join("");
  host.innerHTML =
    '<div class="nutrition-grid">' +
    nutritionCard("На день", day) +
    "</div>" +
    '<div class="nutrition-card nutrition-portions"><h4>По порциям</h4>' +
    portions +
    "</div>" +
    '<div class="balance-card"><h4>Баланс</h4>' +
    '<div class="balance-item ' +
    (kcalOk ? "good" : "bad") +
    '">Калории: ' +
    formatNum(day.kcal) +
    " / " +
    formatNum(targets.kcal) +
    " ккал — " +
    kcalText +
    "</div>" +
    balanceItem("Белок", day.protein, targets.protein, "г") +
    balanceItem("Клетчатка", day.fiber, targets.fiber, "г") +
    "</div>";
}

document.addEventListener("input", (e) => {
  const id = e.target.id;
  if (!id || id.indexOf("target-") !== 0) return;
  const key = id.slice(7);
  if (!(key in DEFAULT_TARGETS)) return;
  const value = parseFloat(e.target.value);
  if (Number.isNaN(value) || value < 0) return;
  targets[key] = value;
  saveTargets();
  renderNutrition();
});

document.addEventListener("input", (e) => {
  const key = e.target.dataset.planQty;
  if (!key) return;
  const value = parseFloat(e.target.value);
  if (Number.isNaN(value) || value <= 0) return;
  const parts = key.split(":");
  if (parts[0] === "snack") {
    const index = parseInt(parts[1], 10);
    if (weekMenu.snack[index]) weekMenu.snack[index].qty = value;
  } else if (parts.length === 2) {
    const slot = parts[0];
    const part = parts[1];
    if (weekMenu[slot] && weekMenu[slot][part]) {
      weekMenu[slot][part].qty = value;
    }
  } else if (weekMenu[parts[0]]) {
    weekMenu[parts[0]].qty = value;
  }
  saveWeek();
  renderNutrition();
});

document.addEventListener("click", (e) => {
  const addBtn = e.target.closest("[data-grocery-add]");
  if (addBtn) {
    changeGroceryQty(addBtn.dataset.groceryAdd, 1);
    return;
  }
  const incBtn = e.target.closest("[data-grocery-inc]");
  if (incBtn) {
    changeGroceryQty(incBtn.dataset.groceryInc, 1);
    return;
  }
  const decBtn = e.target.closest("[data-grocery-dec]");
  if (decBtn) {
    changeGroceryQty(decBtn.dataset.groceryDec, -1);
    return;
  }
  const removeBtn = e.target.closest("[data-remove-grocery]");
  if (removeBtn) {
    const index = parseInt(removeBtn.dataset.removeGrocery, 10);
    if (!Number.isNaN(index)) {
      groceryList.splice(index, 1);
      renderGrocery();
      renderGroceryList();
      saveGroceryList();
    }
    return;
  }
  if (e.target.closest("#grocery-clear")) {
    groceryList = [];
    renderGrocery();
    renderGroceryList();
    saveGroceryList();
    toast("Список покупок очищен");
    return;
  }
});

load();
renderComponents();
renderShopping();
loadWeek();
renderWeek();
loadTargets();
syncTargetInputs();
renderNutrition();
renderGrocery();
loadGroceryList();
renderGroceryList();

try {
  const savedTab = localStorage.getItem(TAB_KEY);
  if (savedTab && tabPanels[savedTab]) activateTab(savedTab);
} catch (e) {}
