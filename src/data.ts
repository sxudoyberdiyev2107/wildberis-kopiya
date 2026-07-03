import { Product, UserProfile } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Умная швабра с отжимом и 4 насадками для мытья полов',
    price: 1250,
    originalPrice: 2500,
    rating: 4.8,
    reviewsCount: 120,
    image: 'https://lh3.googleusercontent.com/aida/AP1WRLvBN2On96UKV6w1_Rg91bn28QkV3eNRteAHpgkgGiSVYlU5qBskpBzF3Sp8EjQhV8rBs-LLYkein5virjOTgTV7KYS0coffmd0W6UFdJ_eIV4p44Qc60VkQLlD4glAN2vNSBnCRMe5OihTujGqlcCBNu7SNZYEFFJaLe8eK7Fx_qp-rXRqcF_RqFyPisMQBAUtnJarNNGL-yI_V2ESxs4xZAx9wQ9UI4165qeCdvVUnisIsKpDVAjrAUf8',
    badge: 'Sale',
    category: 'Home',
    description: 'Инновационная умная швабра с системой автоматического отжима и ведром с двумя отсеками. Позволяет мыть полы чистой водой, не пачкая руки. В комплекте идут 4 сменные насадки из микрофибры высокой плотности, которые отлично впитывают влагу и собирают пыль.',
    specs: {
      'Тип уборки': 'Влажная и сухая',
      'Материал швабры': 'Нержавеющая сталь, ударопрочный ABS-пластик',
      'Объем ведра': '8 литров',
      'Количество насадок': '4 шт',
      'Длина ручки': '128 см',
      'Гарантия': '2 года'
    }
  },
  {
    id: '2',
    name: 'Гель для душа с кислотами против воспалений 240мл',
    price: 890,
    rating: 4.9,
    reviewsCount: 450,
    image: 'https://lh3.googleusercontent.com/aida/AP1WRLvFiybVuRnwe3pl_Z63nFWJDg9MrbZgz92g_G1Ezfhd8BiUfAn_G0zGzaU5RKXgbWqMqEXMtp70R3Ljajwgi-CS83x66_goZzXZE8GuH0-rZwxEAA-ESyIa7lcQXs9bnEGyH8w3kuH_nd_UjmiXqAxYWDydleXRm0bi7G2rKtXMq_KjP2mlZ68ZZfCh14JaQn_EaWad32d5KTsnj1p42rye8o0WhAlCFlldG9TNrfKebxD3SpD-cBoQMPo',
    category: 'Fashion',
    description: 'Очищающий гель для душа с комплексом кислот (AHA, BHA, PHA) от Geltek. Идеально борется с высыпаниями на теле, гиперкератозом и вросшими волосами. Бережно отшелушивает омертвевшие клетки, выравнивает тон кожи, оставляя ее гладкой и сияющей.',
    specs: {
      'Объем': '240 мл',
      'Активные компоненты': 'Салициловая кислота (BHA), Гликолевая кислота (AHA), Глюконолактон (PHA)',
      'Тип кожи': 'Для проблемной, склонной к жирности и воспалениям',
      'Страна производства': 'Россия',
      'Эффект': 'Противовоспалительный, отшелушивающий'
    }
  },
  {
    id: '3',
    name: 'Каша безмолочная гречневая для детей с 4 месяцев 190г',
    price: 145,
    rating: 5.0,
    reviewsCount: 2000,
    image: 'https://lh3.googleusercontent.com/aida/AP1WRLtjplKNJxwXWFPhzFXUoTu0f2HZ3NvMC9xinCKKXkEkuUH23aZA0wWl-3wC1z3uWgItH8BEc3tM0V6fHVGiSYqRR0JkSu31I5XR6dy0EJHW6tLzWlKnuEZtOYLWINub36Wn1AkLhSDBcUK56XT_dO6FIUsIm9x3GRSAxVgKa0sV-ZHw-oj0utmSOy42FzThyRuuiUdUtzdmFCJ__4sCUmY-V2ggkwubXDM3MT2bn8RsVU8wXXqrW-H3Mw',
    category: 'Kids',
    description: 'Полезная детская кашка ФрутоНяня гречневая безмолочная — это идеальный первый прикорм для вашего малыша. Натуральный состав без добавления сахара, консервантов и ГМО. Легко усваивается, богата витаминами и минералами для здорового роста и развития.',
    specs: {
      'Вес': '190 г',
      'Рекомендуемый возраст': 'С 4 месяцев',
      'Вид крупы': 'Гречневая',
      'Особенности продукта': 'Без молока, без сахара, гипоаллергенный',
      'Срок годности': '12 месяцев'
    }
  },
  {
    id: '4',
    name: 'Костюм спортивный летний unisex маскхалат',
    price: 3400,
    originalPrice: 5000,
    rating: 4.7,
    reviewsCount: 89,
    image: 'https://lh3.googleusercontent.com/aida/AP1WRLvBvoNmHL9RU5xvP_HEvFFCFS9yzw-AMPcF8c0cI0d-VQcYLhB1z2iBuxI4wVMwhlhmUyLDnwQEUR5_dWnoaoKnpM6hMtfRO7qvsBCs4qb5_Brr0uWeL4tHE7uQdF79X2803cLkgbMyDShJtDVSPVij6TGYNfOi6rbqQ9b-oHT2XWS8CNjMMFxvW_uNv_H0o_7otyhz_N1xcp6BrI_cfUGM73D6p_TmSAwUOzHBGzIEQy1tahipbF6ieN4',
    badge: 'Хит',
    category: 'Fashion',
    description: 'Универсальный летний маскировочный костюм (маскхалат) свободного кроя. В комплекте куртка на молнии с капюшоном и удобные брюки на манжетах. Изготовлен из легкой дышащей ткани, отлично подходит для активного отдыха, походов, рыбалки и прогулок.',
    specs: {
      'Комплектация': 'Куртка, брюки',
      'Сезон': 'Лето, демисезон',
      'Материал': 'Хлопок 65%, полиэстер 35%',
      'Пол': 'Унисекс',
      'Стиль': 'Спортивный, милитари'
    }
  },
  {
    id: '5',
    name: 'Шуруповерт аккумуляторный бесщеточный 24V беспроводной',
    price: 4990,
    originalPrice: 7500,
    rating: 4.8,
    reviewsCount: 340,
    image: 'https://lh3.googleusercontent.com/aida/AP1WRLs8a9Igp4mdGPdCs41-EqTQOTzAMtK2NFYUEyVZ8rjhjpJ0Nf0C1LMnzqElNCFU3-hJRdfZqKJKRSDb4LB4kwNja0DRUBX-LhdDjz8pYTf6vz1SWyO-U6dXBQ6nowQR9wMw5e1du5oGRwEdI5QYUuET5hQmugkknBKrZpPfT_Q4pXrvM9oIgXvpjc-RipndZy2Y3pzuyzZJXUTqLF3YDtzDqvZkfghw2irC91RCIVhkqWhRAWAhF2yAy5U',
    category: 'Tech',
    description: 'Мощный профессиональный бесщеточный шуруповерт 24V. Отличается повышенным ресурсом работы, крутящим моментом и экономичным расходом энергии аккумулятора. Быстрозажимной патрон, подсветка рабочей зоны и 2 емких аккумулятора в комплекте.',
    specs: {
      'Напряжение аккумулятора': '24 В',
      'Тип двигателя': 'Бесщеточный',
      'Максимальный крутящий момент': '45 Н*м',
      'Емкость аккумулятора': '2.0 Ач',
      'Количество скоростей': '2 скорости'
    }
  },
  // Extra Tech Products
  {
    id: 'tech_1',
    name: 'Умные часы Smart Watch Pro AMOLED',
    price: 6490,
    originalPrice: 11990,
    rating: 4.7,
    reviewsCount: 1102,
    image: 'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?w=600&auto=format&fit=crop&q=60',
    badge: '-45%',
    category: 'Tech',
    description: 'Современные умные часы с ярким AMOLED экраном и функцией Always-On Display. Круглосуточный мониторинг пульса, уровня кислорода в крови, анализ сна и более 100 спортивных режимов. Влагозащита по стандарту IP68.',
    specs: {
      'Экран': '1.43" AMOLED',
      'Время автономной работы': 'до 10 дней',
      'Влагозащита': 'IP68',
      'Совместимость': 'iOS, Android'
    }
  },
  {
    id: 'tech_2',
    name: 'Беспроводные наушники ANC SoundBass Air',
    price: 2990,
    originalPrice: 4990,
    rating: 4.6,
    reviewsCount: 840,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=60',
    category: 'Tech',
    description: 'Полноразмерные беспроводные наушники с активным шумоподавлением (ANC) и глубоким басом. Эргономичные амбушюры из эко-кожи обеспечивают комфорт на весь день. Быстрая зарядка Type-C.',
    specs: {
      'Тип подключения': 'Bluetooth 5.3 / AUX',
      'Шумоподавление': 'Активное (ANC)',
      'Время работы': 'до 40 часов (без ANC)',
      'Динамик': '40 мм'
    }
  },
  // Extra Fashion Products
  {
    id: 'fash_1',
    name: 'Рюкзак городской унисекс влагозащитный',
    price: 1890,
    originalPrice: 3200,
    rating: 4.8,
    reviewsCount: 1540,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&auto=format&fit=crop&q=60',
    badge: 'Популярно',
    category: 'Fashion',
    description: 'Стильный и вместительный городской рюкзак из водоотталкивающего нейлона. Оснащен мягким отделением для ноутбука до 15.6 дюймов, скрытым карманом для ценных вещей и USB-портом для зарядки смартфона на ходу.',
    specs: {
      'Материал': 'Влагозащитный Оксфорд',
      'Объем': '20 литров',
      'Отделение для ноутбука': 'Да, до 15.6"',
      'Размеры': '42 х 30 х 14 см'
    }
  },
  {
    id: 'fash_2',
    name: 'Солнцезащитные очки классические черные авиаторы',
    price: 990,
    originalPrice: 1990,
    rating: 4.5,
    reviewsCount: 320,
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&auto=format&fit=crop&q=60',
    category: 'Fashion',
    description: 'Легендарные очки-авиаторы с поляризационными линзами. Превосходная защита от ультрафиолета UV400, прочная металлическая оправа и мягкие носоупоры для идеальной посадки. Подходят под любой образ.',
    specs: {
      'Материал оправы': 'Гипоаллергенный металл',
      'Тип линз': 'Поляризационные TAC',
      'Защита': 'UV400 (100% защита от солнца)',
      'Форма': 'Авиатор (Капли)'
    }
  },
  // Extra Home Products
  {
    id: 'home_1',
    name: 'Ароматическая свеча в соевом воске "Табак и Ваниль"',
    price: 650,
    rating: 4.9,
    reviewsCount: 912,
    image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?w=600&auto=format&fit=crop&q=60',
    badge: 'Новинка',
    category: 'Home',
    description: 'Аромасвеча ручной работы из 100% натурального соевого воска с деревянным фитилем, который уютно потрескивает при горении, создавая эффект камина. Изысканный премиальный аромат Tobacco Vanilla наполнит дом уютом.',
    specs: {
      'Материал свечи': '100% соевый воск, деревянный фитиль',
      'Время горения': 'до 40 часов',
      'Объем': '200 мл',
      'Аромат': 'Ваниль, специи, табачный лист, какао'
    }
  },
  {
    id: 'home_2',
    name: 'Постельное белье Евро сатин премиум-хлопок',
    price: 3200,
    originalPrice: 5900,
    rating: 4.9,
    reviewsCount: 2011,
    image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=600&auto=format&fit=crop&q=60',
    category: 'Home',
    description: 'Комплект постельного белья из натурального премиального сатина повышенной плотности. Обладает мягким шелковистым блеском, невероятно приятен к телу, не линяет и не садится при стирке. Презентабельная подарочная упаковка.',
    specs: {
      'Размер комплекта': 'Евро',
      'Ткань': 'Сатин (100% хлопок)',
      'Размер пододеяльника': '200 х 220 см',
      'Размер наволочек': '70 х 70 см (2 шт)'
    }
  },
  // Extra Kids Products
  {
    id: 'kids_1',
    name: 'Мягкая игрушка плюшевый мишка 50см',
    price: 1190,
    originalPrice: 2190,
    rating: 4.9,
    reviewsCount: 1845,
    image: 'https://images.unsplash.com/photo-1559251606-c623743a6d76?w=600&auto=format&fit=crop&q=60',
    badge: 'Любимое',
    category: 'Kids',
    description: 'Невероятно мягкий и обнимательный плюшевый медвежонок. Изготовлен из гипоаллергенных премиум-материалов. Идеальный подарок для малышей и взрослых. Наполнитель равномерно распределен, игрушка держит форму.',
    specs: {
      'Высота игрушки': '50 см',
      'Материал': 'Мягкий плюш, искусственный мех',
      'Наполнитель': 'Холлофайбер гипоаллергенный',
      'Возрастные ограничения': '0+'
    }
  },
  {
    id: 'kids_2',
    name: 'Деревянный конструктор-город 50 деталей',
    price: 1350,
    rating: 4.8,
    reviewsCount: 420,
    image: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=600&auto=format&fit=crop&q=60',
    category: 'Kids',
    description: 'Развивающий деревянный конструктор из экологически чистого бука. Помогает малышу развивать пространственное мышление, мелкую моторику и воображение. Покрыт безопасными красками на водной основе.',
    specs: {
      'Количество деталей': '50 шт',
      'Материал': 'Дерево (бук)',
      'Упаковка': 'Ведерко с крышкой-сортером',
      'Страна бренда': 'Россия'
    }
  }
];

export const INITIAL_USER: UserProfile = {
  name: 'Александр Ковалев',
  phone: '+7 (999) 123-45-67',
  email: 'alexander@example.com',
  address: 'г. Москва, ул. Ленина, д. 25, кв. 142',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=60',
  balance: 15400,
  bonuses: 350
};
