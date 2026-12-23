export type ContactVariant =
  'general' | 'web' | 'development' | 'graphic' | 'production' | 'security';
export type ContactOption = { value: string; title: string; detail: string; price: string | null };
const help: ContactOption = {
  value: 'custom',
  title: 'Допоможіть обрати',
  detail: 'Підберемо рішення під вашу задачу',
  price: null,
};
export const contactOptions: Record<ContactVariant, ContactOption[]> = {
  security: [],
  general: [
    { value: 'sites', title: 'Сайти', detail: 'Лендінги та сайти для бізнесу', price: null },
    {
      value: 'development',
      title: 'Розробка',
      detail: 'Застосунки, платформи, боти та інтеграції',
      price: null,
    },
    {
      value: 'security',
      title: 'Аудит безпеки',
      detail: 'Перевірка сайтів і застосунків',
      price: null,
    },
    {
      value: 'content',
      title: 'Контент-продакшн',
      detail: 'Стратегія, сценарії та відеоконтент',
      price: null,
    },
    {
      value: 'graphic',
      title: 'Графічний дизайн',
      detail: 'Соцмережі, реклама та презентації',
      price: null,
    },
    { value: 'branding', title: 'Брендинг', detail: 'Логотип і фірмовий стиль', price: null },
    help,
  ],
  graphic: [
    {
      value: 'graphic-social',
      title: 'Оформлення соцмереж',
      detail: 'Профіль, дописи, Stories та каруселі',
      price: null,
    },
    {
      value: 'graphic-ads',
      title: 'Рекламні креативи',
      detail: 'Реклама, банери та адаптації',
      price: null,
    },
    {
      value: 'graphic-slides',
      title: 'Презентація',
      detail: 'Слайди, пропозиції та інфографіка',
      price: null,
    },
    {
      value: 'graphic-covers',
      title: 'Обкладинки та канали',
      detail: 'YouTube, Reels і подкасти',
      price: null,
    },
    {
      value: 'graphic-products',
      title: 'Картки товарів',
      detail: 'Маркетплейси, каталоги та банери',
      price: null,
    },
    {
      value: 'graphic-print',
      title: 'Дизайн для друку',
      detail: 'Візитки, буклети, меню та постери',
      price: null,
    },
    {
      value: 'graphic-help',
      title: 'Допоможіть обрати дизайн',
      detail: 'Визначимо, які матеріали потрібні вашому бізнесу',
      price: null,
    },
  ],
  production: [
    {
      value: 'content-scripts',
      title: 'Сценарії',
      detail: 'Ідеї, тексти та послідовність кадрів',
      price: null,
    },
    {
      value: 'content-strategy',
      title: 'Стратегія та план',
      detail: 'Тематичні напрями та план на місяць',
      price: null,
    },
    {
      value: 'content-editing',
      title: 'Відеомонтаж',
      detail: 'Reels, YouTube, подкасти та інтерв’ю',
      price: null,
    },
    {
      value: 'content-ads',
      title: 'Рекламні відео',
      detail: 'UGC, Meta Ads і варіанти для тестів',
      price: null,
    },
    {
      value: 'content-repurpose',
      title: 'Короткі ролики з довгих записів',
      detail: 'Відбір фрагментів, кадрування та субтитри',
      price: null,
    },
    {
      value: 'content-ai',
      title: 'AI-відео та мовні версії',
      detail: 'Аватари, озвучення й мовні версії',
      price: null,
    },
    {
      value: 'content-monthly',
      title: 'Контент на місяць',
      detail: 'План, сценарії, монтаж та адаптації',
      price: null,
    },
    {
      value: 'content-help',
      title: 'Потрібна допомога з вибором',
      detail: 'Визначимо, який контент потрібен бізнесу',
      price: null,
    },
  ],
  development: [
    {
      value: 'development',
      title: 'Розробка під ключ',
      detail: 'Сайти, вебсервіси, застосунки та інтеграції',
      price: null,
    },
    help,
  ],
  web: [
    {
      value: 'start',
      title: 'Лендінг',
      detail: 'Одна сторінка під цільову дію',
      price: 'від $500',
    },
    {
      value: 'business',
      title: 'Сайт компанії',
      detail: 'Структура під послуги вашої компанії',
      price: 'від $1200',
    },
    {
      value: 'corporate',
      title: 'Корпоративний сайт / каталог',
      detail: 'Каталог, контент та інтеграції',
      price: 'від $2500',
    },
    {
      value: 'commerce',
      title: 'Магазин / сервіс / кабінет',
      detail: 'Індивідуальна оцінка функціональності',
      price: 'від $3500',
    },
    {
      value: 'brand-site',
      title: 'Бренд + сайт',
      detail: 'Фірмовий стиль і сайт компанії',
      price: 'від $1600',
    },
    {
      value: 'custom',
      title: 'Допоможіть обрати',
      detail: 'Підберемо рішення під вашу задачу',
      price: null,
    },
  ],
};
export const contactCopy = {
  security: {
    heading: 'Обговоримо аудит безпеки',
    label: 'Об’єкт перевірки',
    legend: 'Оберіть об’єкт перевірки',
    placeholder: 'Що потрібно перевірити? Не надсилайте паролі чи ключі доступу.',
    benefit: 'Уточнимо, як працює ваш продукт і які дані потребують захисту.',
    next: 'Погодимо межі перевірки, строки та вартість аудиту.',
  },
  general: {
    heading: 'Знайдемо рішення для вашого бізнесу',
    label: 'Яка послуга вас цікавить?',
    legend: 'Оберіть послугу',
    placeholder: 'Розкажіть про вашу задачу, цілі та бажані строки',
    benefit: 'Обговоримо ваші цілі та підберемо послуги під потреби бізнесу.',
    next: 'Визначимо обсяг робіт, строки й вартість. Погодимо умови співпраці та наступні кроки.',
  },
  graphic: {
    heading: 'Обговоримо ваш дизайн',
    label: 'Напрям дизайну',
    legend: 'Оберіть напрям дизайну',
    placeholder:
      'Які матеріали потрібні, скільки форматів і до якої дати? Можна додати посилання на ваш бренд або приклади.',
    benefit: 'Уточнимо задачу, формати й матеріали, які вже має ваш бренд.',
    next: 'Погодимо перелік макетів, строки, вартість і раунди правок до початку роботи.',
  },
  production: {
    heading: 'Обговоримо ваш контент',
    label: 'Що плануєте створити?',
    legend: 'Оберіть задачу з контенту',
    placeholder: 'Яке відео потрібне, де плануєте його використовувати та які матеріали вже є?',
    benefit: 'Уточнимо аудиторію, канали й матеріали, які вже маєте. Допоможемо визначити формат.',
    next: 'Погодимо кількість і тривалість роликів, версії, строки, вартість і раунди правок.',
  },
  development: {
    heading: 'Обговоримо вашу розробку за 15 хвилин',
    label: 'Що плануєте розробити?',
    legend: 'Оберіть напрям',
    placeholder: 'Розкажіть про продукт, потрібні функції, інтеграції та бажані строки',
    benefit: 'Обговоримо ваш продукт і допоможемо визначити потрібні можливості.',
    next: 'Погодимо функціональність, етапи, строки та вартість розробки до початку роботи.',
  },
  web: {
    heading: 'Обговорімо ваш сайт',
    label: 'Формат вашого сайту',
    legend: 'Оберіть формат сайту',
    placeholder: 'Який сайт вам потрібен? Розкажіть про бізнес і потрібні можливості',
    benefit:
      'Обговоримо бізнес, аудиторію та цілі. Допоможемо визначити потрібний формат і функції.',
    next: 'Уточнимо цілі, потрібні функції та бюджет. Підготуємо обсяг робіт, вартість і план реалізації.',
  },
};
