// ============================================================
// ДАННЫЕ ПРИЛОЖЕНИЯ
// Замените картинки на свои: положите файлы в /assets и укажите
// путь вида "assets/hand-step1.jpg" вместо placeholder(...).
// Для раскрасок используйте PNG (лучше всего печатается).
// ============================================================

// Генератор картинки-заглушки (просто чтобы демо работало из коробки)
function placeholder(bg, label) {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='400' height='300'>
    <rect width='100%' height='100%' fill='${bg}'/>
    <text x='50%' y='50%' font-family='sans-serif' font-size='20'
      fill='#332A26' text-anchor='middle' dominant-baseline='middle'>${label}</text>
  </svg>`;
  return "data:image/svg+xml;base64," + btoa(unescape(encodeURIComponent(svg)));
}

const LESSONS = [
  {
    id: "hand",
    title: "Как нарисовать руку",
    sub: "5 шагов · для начинающих",
    cover: placeholder("#F1E6D3", "Рука"),
    steps: [
      { img: placeholder("#F1E6D3", "Шаг 1"), text: "Начните с простого овала — это будет ладонь." },
      { img: placeholder("#F1E6D3", "Шаг 2"), text: "От овала проведите 4 прямые линии для пальцев и одну — для большого пальца сбоку." },
      { img: placeholder("#F1E6D3", "Шаг 3"), text: "Добавьте объём: обрисуйте каждый палец двумя параллельными линиями." },
      { img: placeholder("#F1E6D3", "Шаг 4"), text: "Скруглите кончики пальцев и добавьте небольшие сгибы-суставы." },
      { img: placeholder("#F1E6D3", "Шаг 5"), text: "Сотрите вспомогательные линии и обведите контур мягким карандашом." }
    ]
  },
  {
    id: "flower",
    title: "Простой цветок",
    sub: "4 шага · для начинающих",
    cover: placeholder("#EC9A8F", "Цветок"),
    steps: [
      { img: placeholder("#EC9A8F", "Шаг 1"), text: "Нарисуйте небольшой круг в центре листа — это сердцевина." },
      { img: placeholder("#EC9A8F", "Шаг 2"), text: "Вокруг круга нарисуйте 5-6 лепестков в форме капли." },
      { img: placeholder("#EC9A8F", "Шаг 3"), text: "Добавьте стебель и два листика по бокам." },
      { img: placeholder("#EC9A8F", "Шаг 4"), text: "Обведите контур и добавьте лёгкую штриховку для объёма." }
    ]
  }
];

const CATEGORIES = [
  {
    id: "flowers",
    name: "Цветы",
    cover: placeholder("#EC9A8F", "Цветы"),
    pages: [
      { title: "Пион", img: placeholder("#EC9A8F", "Пион") },
      { title: "Ромашка", img: placeholder("#EC9A8F", "Ромашка") }
    ]
  },
  {
    id: "animals",
    name: "Животные",
    cover: placeholder("#8FAE8B", "Животные"),
    pages: [
      { title: "Лиса", img: placeholder("#8FAE8B", "Лиса") },
      { title: "Кот", img: placeholder("#8FAE8B", "Кот") }
    ]
  },
  {
    id: "mandalas",
    name: "Мандалы",
    cover: placeholder("#8AA8C8", "Мандалы"),
    pages: [
      { title: "Мандала №1", img: placeholder("#8AA8C8", "Мандала 1") },
      { title: "Мандала №2", img: placeholder("#8AA8C8", "Мандала 2") }
    ]
  }
];
