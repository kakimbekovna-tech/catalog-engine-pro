import type { CatalogItem } from "@/types/catalog";

export const CATALOG_ITEMS: CatalogItem[] = [
  {
    id: "1",
    title: "Студийный свет Pro Kit",
    category: "Оборудование",
    price: 45000,
    priceUnit: "шт.",
    status: { label: "В наличии", color: "green" },
    rating: 4.8,
    reviewsCount: 124,
    shortDescription:
      "Комплект непрерывного освещения для фото и видеосъёмки в студии или на локации.",
    specs: {
      Мощность: "3 × 150 Вт",
      Цветовая_температура: "3200–5600 K",
      Комплектация: "Softbox, стойки, пульт",
      Гарантия: "24 месяца",
    },
    imageUrl:
      "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=800&q=80",
  },
  {
    id: "2",
    title: "Ноутбук Graphite 14",
    category: "Оборудование",
    price: 389000,
    priceUnit: "шт.",
    status: { label: "Хит", color: "purple" },
    rating: 4.9,
    reviewsCount: 312,
    shortDescription:
      "Лёгкий рабочий ноутбук с долгим временем автономной работы и ярким дисплеем.",
    specs: {
      Процессор: "8 ядер / 16 потоков",
      Память: "16 ГБ LPDDR5",
      Накопитель: "512 ГБ SSD",
      Экран: '14" 2.8K OLED',
    },
    imageUrl:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&q=80",
  },
  {
    id: "3",
    title: "Беспроводные наушники Aura",
    category: "Оборудование",
    price: 52000,
    priceUnit: "шт.",
    status: { label: "В наличии", color: "green" },
    rating: 4.6,
    reviewsCount: 89,
    shortDescription:
      "Накладные наушники с активным шумоподавлением и до 30 часов автономности.",
    specs: {
      Тип: "Over-ear",
      ANC: "Да",
      Автономность: "30 часов",
      Подключение: "Bluetooth 5.3",
    },
    imageUrl:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80",
  },
  {
    id: "4",
    title: "Консультация по стратегии",
    category: "Услуги",
    price: 35000,
    priceUnit: "час",
    status: { label: "Онлайн", color: "blue" },
    rating: 5.0,
    reviewsCount: 47,
    shortDescription:
      "Индивидуальная сессия с экспертом: цели, приоритеты и план на ближайший квартал.",
    specs: {
      Формат: "Zoom / очно",
      Длительность: "60 минут",
      Материалы: "Чек-лист + запись",
      Язык: "Русский / English",
    },
    imageUrl:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80",
  },
  {
    id: "5",
    title: "Дизайн лендинга",
    category: "Услуги",
    price: 180000,
    priceUnit: "услуга",
    status: { label: "Под заказ", color: "amber" },
    rating: 4.7,
    reviewsCount: 63,
    shortDescription:
      "Полный цикл: исследование, wireframes, UI-макеты и передача в разработку.",
    specs: {
      Срок: "10–14 рабочих дней",
      Макеты: "Desktop + Mobile",
      Правки: "2 раунда",
      Формат: "Figma",
    },
    imageUrl:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80",
  },
  {
    id: "6",
    title: "Съёмка контента под ключ",
    category: "Услуги",
    price: 95000,
    priceUnit: "смена",
    status: { label: "В наличии", color: "green" },
    rating: 4.8,
    reviewsCount: 28,
    shortDescription:
      "Команда фотографа и ассистента: локация, свет, ретушь и готовые кадры.",
    specs: {
      Длительность: "8 часов",
      Кадры: "от 40 отретушированных",
      Оборудование: "Включено",
      Локация: "Студия или выезд",
    },
    imageUrl:
      "https://images.unsplash.com/photo-1542038784476-1fd5c9d7c4f0?w=800&q=80",
  },
  {
    id: "7",
    title: "Керамическая ваза Arc",
    category: "Интерьер",
    price: 18500,
    priceUnit: "шт.",
    status: { label: "В наличии", color: "green" },
    rating: 4.5,
    reviewsCount: 41,
    shortDescription:
      "Ручная работа, матовая глазурь. Подходит для сухоцветов и минималистичных интерьеров.",
    specs: {
      Высота: "28 см",
      Материал: "Керамика",
      Цвет: "Песочный",
      Уход: "Влажная салфетка",
    },
    imageUrl:
      "https://images.unsplash.com/photo-1578500494198-374bba041dfe?w=800&q=80",
  },
  {
    id: "8",
    title: "Торшер Line Soft",
    category: "Интерьер",
    price: 42000,
    priceUnit: "шт.",
    status: { label: "Мало", color: "amber" },
    rating: 4.4,
    reviewsCount: 19,
    shortDescription:
      "Напольный светильник с тёплым рассеянным светом и регулируемой высотой.",
    specs: {
      Высота: "140–165 см",
      Мощность: "E27, до 40 Вт",
      Материал: "Металл + текстиль",
      Цвет: "Чёрный / бежевый",
    },
    imageUrl:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&q=80",
  },
  {
    id: "9",
    title: "Текстильный плед Merino",
    category: "Интерьер",
    price: 24900,
    priceUnit: "шт.",
    status: { label: "В наличии", color: "green" },
    rating: 4.7,
    reviewsCount: 76,
    shortDescription:
      "Плед из мериносовой шерсти — мягкий, дышащий, идеален для дивана и путешествий.",
    specs: {
      Размер: "150 × 200 см",
      Состав: "100% меринос",
      Плотность: "350 г/м²",
      Уход: "Химчистка / ручная стирка",
    },
    imageUrl:
      "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=800&q=80",
  },
  {
    id: "10",
    title: "Курс «Основы аналитики»",
    category: "Обучение",
    price: 29000,
    priceUnit: "услуга",
    status: { label: "Онлайн", color: "blue" },
    rating: 4.9,
    reviewsCount: 210,
    shortDescription:
      "Практический курс: метрики, дашборды и принятие решений на данных.",
    specs: {
      Длительность: "4 недели",
      Формат: "Видео + задания",
      Сертификат: "Да",
      Уровень: "Начальный+",
    },
    imageUrl:
      "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&q=80",
  },
  {
    id: "11",
    title: "Воркшоп по презентациям",
    category: "Обучение",
    price: 15000,
    priceUnit: "час",
    status: { label: "Скоро", color: "gray" },
    rating: 4.6,
    reviewsCount: 34,
    shortDescription:
      "Живой воркшоп: структура слайдов, визуальная иерархия и сторителлинг.",
    specs: {
      Группа: "до 12 человек",
      Длительность: "3 часа",
      Материалы: "Шаблон + чек-лист",
      Формат: "Офлайн / гибрид",
    },
    imageUrl:
      "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&q=80",
  },
  {
    id: "12",
    title: "Менторство 1:1",
    category: "Обучение",
    price: 45000,
    priceUnit: "смена",
    status: { label: "В наличии", color: "green" },
    rating: 5.0,
    reviewsCount: 18,
    shortDescription:
      "Сопровождение проекта или карьеры: разборы, обратная связь и план роста.",
    specs: {
      Частота: "1 сессия / неделя",
      Канал: "Telegram + Zoom",
      Длительность: "4 недели",
      Результат: "Дорожная карта",
    },
    imageUrl:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80",
  },
  {
    id: "13",
    title: "Монитор WideView 27",
    category: "Оборудование",
    price: 129000,
    priceUnit: "шт.",
    status: { label: "Хит", color: "purple" },
    rating: 4.8,
    reviewsCount: 155,
    shortDescription:
      "27-дюймовый IPS-монитор с точной цветопередачей для дизайна и монтажа.",
    specs: {
      Диагональ: "27\"",
      Разрешение: "2560 × 1440",
      Панель: "IPS, 99% sRGB",
      Порты: "HDMI, DP, USB-C",
    },
    imageUrl:
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&q=80",
  },
  {
    id: "14",
    title: "Набор свечей Amber Set",
    category: "Интерьер",
    price: 8900,
    priceUnit: "шт.",
    status: { label: "В наличии", color: "green" },
    rating: 4.3,
    reviewsCount: 92,
    shortDescription:
      "Три ароматические свечи с древесно-цитрусовыми нотами в стеклянных сосудах.",
    specs: {
      Количество: "3 шт.",
      Время_горения: "≈ 35 ч каждая",
      Воск: "Соевый",
      Аромат: "Амбра / бергамот",
    },
    imageUrl:
      "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=800&q=80",
  },
];
