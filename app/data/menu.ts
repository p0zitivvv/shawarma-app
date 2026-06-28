export interface MenuItem {
  id: string;
  name: string;
  description: string;
  weight: string;
  price: number;
  image: string;
  category: CategoryId;
}

export type CategoryId = 'rolls' | 'baked' | 'sets' | 'sushi' | 'drinks';

export interface Category {
  id: CategoryId;
  label: string;
}

export const categories: Category[] = [
  { id: 'rolls', label: 'Роллы' },
  { id: 'baked', label: 'Запечённые роллы' },
  { id: 'sets', label: 'Сеты' },
  { id: 'sushi', label: 'Суши' },
  { id: 'drinks', label: 'Напитки' },
];

export const menuItems: MenuItem[] = [
  // Rolls
  {
    id: 'r1',
    name: 'Филадельфия',
    description: 'Лосось, огурец, сливочный сыр, авокадо',
    weight: '320 г',
    price: 3500,
    image: '/philadelphia.jpg',
    category: 'rolls',
  },
  {
    id: 'r2',
    name: 'Калифорния',
    description: 'Краб, авокадо, огурец, икра тобико',
    weight: '300 г',
    price: 3200,
    image: '/california.jpg',
    category: 'rolls',
  },
  {
    id: 'r3',
    name: 'Дракон',
    description: 'Угорь, авокадо, огурец, соус унаги',
    weight: '310 г',
    price: 4200,
    image: '/philadelphia.jpg',
    category: 'rolls',
  },
  {
    id: 'r4',
    name: 'Радуга',
    description: 'Лосось, тунец, краб, авокадо, кунжут',
    weight: '280 г',
    price: 3800,
    image: '/california.jpg',
    category: 'rolls',
  },
  {
    id: 'r5',
    name: 'Харуки',
    description: 'Тунец, манго, огурец, кунжутный соус',
    weight: '290 г',
    price: 4000,
    image: '/philadelphia.jpg',
    category: 'rolls',
  },
  // Baked rolls
  {
    id: 'b1',
    name: 'Запечённая Филадельфия',
    description: 'Лосось, сливочный сыр, срирача, икра тобико',
    weight: '330 г',
    price: 4000,
    image: '/baked.jpg',
    category: 'baked',
  },
  {
    id: 'b2',
    name: 'Вулкан',
    description: 'Краб, маки, майонез, унаги, запечённый',
    weight: '320 г',
    price: 3700,
    image: '/baked.jpg',
    category: 'baked',
  },
  {
    id: 'b3',
    name: 'Дракон запечённый',
    description: 'Угорь, запечённый с соусом терияки, кунжут',
    weight: '340 г',
    price: 4500,
    image: '/baked.jpg',
    category: 'baked',
  },
  {
    id: 'b4',
    name: 'Лava Roll',
    description: 'Креветка тигровая, лосось слабосоленый, спайси соус',
    weight: '310 г',
    price: 4200,
    image: '/baked.jpg',
    category: 'baked',
  },
  // Sets
  {
    id: 's1',
    name: 'Сет "Токио"',
    description: '64 кусочка: Филадельфия, Калифорния, Дракон, Нигири',
    weight: '1280 г',
    price: 12500,
    image: '/set.jpg',
    category: 'sets',
  },
  {
    id: 's2',
    name: 'Сет "Осака"',
    description: '48 кусочков: Запечённые роллы + нигири ассорти',
    weight: '960 г',
    price: 9800,
    image: '/set.jpg',
    category: 'sets',
  },
  {
    id: 's3',
    name: 'Сет "Киото"',
    description: '32 кусочка: Классические роллы + мисо-суп',
    weight: '700 г',
    price: 7200,
    image: '/set.jpg',
    category: 'sets',
  },
  // Sushi
  {
    id: 'su1',
    name: 'Нигири лосось',
    description: 'Слабосоленый лосось на рисовой подушке',
    weight: '40 г / шт',
    price: 450,
    image: '/nigiri.jpg',
    category: 'sushi',
  },
  {
    id: 'su2',
    name: 'Нигири тунец',
    description: 'Свежий тунец на рисовой подушке',
    weight: '40 г / шт',
    price: 490,
    image: '/nigiri.jpg',
    category: 'sushi',
  },
  {
    id: 'su3',
    name: 'Нигири угорь',
    description: 'Угорь с соусом унаги на рисовой подушке',
    weight: '40 г / шт',
    price: 520,
    image: '/nigiri.jpg',
    category: 'sushi',
  },
  {
    id: 'su4',
    name: 'Нигири креветка',
    description: 'Тигровая креветка на рисовой подушке',
    weight: '40 г / шт',
    price: 480,
    image: '/nigiri.jpg',
    category: 'sushi',
  },
  // Drinks
  {
    id: 'd1',
    name: 'Coca-Cola',
    description: 'Классическая газированная Cola 0.5л',
    weight: '500 мл',
    price: 600,
    image: '',
    category: 'drinks',
  },
  {
    id: 'd2',
    name: 'Зелёный чай',
    description: 'Японский сенча, горячий',
    weight: '250 мл',
    price: 400,
    image: '',
    category: 'drinks',
  },
  {
    id: 'd3',
    name: 'Сок апельсиновый',
    description: 'Свежевыжатый апельсиновый сок',
    weight: '300 мл',
    price: 700,
    image: '',
    category: 'drinks',
  },
  {
    id: 'd4',
    name: 'Вода Evian',
    description: 'Минеральная вода без газа',
    weight: '500 мл',
    price: 350,
    image: '',
    category: 'drinks',
  },
];
