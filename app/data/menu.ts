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
  { id: 'rolls', label: 'Шаурма' },
  { id: 'baked', label: 'Донеры' },
  { id: 'sets', label: 'Комбо' },
  { id: 'sushi', label: 'Закуски' },
  { id: 'drinks', label: 'Напитки' },
];

export const menuItems: MenuItem[] = [
  // Rolls -> Shawarma
  {
    id: 'r1',
    name: 'Классическая Шаурма',
    description: 'Куриное филе, свежие овощи, фирменный чесночный соус',
    weight: '350 г',
    price: 1500,
    image: '/philadelphia.jpg',
    category: 'rolls',
  },
  {
    id: 'r2',
    name: 'Сырная Шаурма',
    description: 'Куриное филе, сыр моцарелла, овощи, сырный соус',
    weight: '380 г',
    price: 1800,
    image: '/california.jpg',
    category: 'rolls',
  },
  {
    id: 'r3',
    name: 'Острая Шаурма',
    description: 'Говядина, халапеньо, овощи, острый соус',
    weight: '360 г',
    price: 2000,
    image: '/philadelphia.jpg',
    category: 'rolls',
  },
  {
    id: 'r4',
    name: 'Двойная Мясная',
    description: 'Двойная порция курицы и говядины, овощи, фирменный соус',
    weight: '500 г',
    price: 2500,
    image: '/california.jpg',
    category: 'rolls',
  },

  // Baked -> Doners
  {
    id: 'b1',
    name: 'Донер Классический',
    description: 'Курица на вертеле, свежие томаты, огурцы, в пышной пите',
    weight: '400 г',
    price: 1700,
    image: '/baked.jpg',
    category: 'baked',
  },
  {
    id: 'b2',
    name: 'Донер с Говядиной',
    description: 'Сочная говядина, фирменный соус, овощи в пите',
    weight: '420 г',
    price: 2200,
    image: '/baked.jpg',
    category: 'baked',
  },
  {
    id: 'b3',
    name: 'Сырный Донер',
    description: 'Курица, тянущийся сыр, томаты, белый соус',
    weight: '430 г',
    price: 2000,
    image: '/baked.jpg',
    category: 'baked',
  },

  // Sets -> Combos
  {
    id: 's1',
    name: 'Комбо Студенческий',
    description: 'Классическая шаурма + картофель фри + Cola 0.5',
    weight: '700 г',
    price: 2500,
    image: '/set.jpg',
    category: 'sets',
  },
  {
    id: 's2',
    name: 'Комбо на Двоих',
    description: '2 Двойные шаурмы + 2 картошки фри + 2 Напитка',
    weight: '1400 г',
    price: 5500,
    image: '/set.jpg',
    category: 'sets',
  },

  // Sushi -> Snacks
  {
    id: 'su1',
    name: 'Картофель Фри',
    description: 'Хрустящий картофель, порция',
    weight: '150 г',
    price: 700,
    image: '/nigiri.jpg',
    category: 'sushi',
  },
  {
    id: 'su2',
    name: 'Сырные Палочки',
    description: 'Тянущийся сыр моцарелла в панировке',
    weight: '200 г',
    price: 1200,
    image: '/nigiri.jpg',
    category: 'sushi',
  },
  {
    id: 'su3',
    name: 'Наггетсы',
    description: 'Куриные наггетсы с соусом на выбор',
    weight: '180 г',
    price: 1000,
    image: '/nigiri.jpg',
    category: 'sushi',
  },

  // Drinks
  {
    id: 'd1',
    name: 'Cola',
    description: 'Классическая кола',
    weight: '500 мл',
    price: 600,
    image: '/baked.jpg',
    category: 'drinks',
  },
  {
    id: 'd2',
    name: 'Ice Tea',
    description: 'Холодный чай персик/лимон',
    weight: '500 мл',
    price: 500,
    image: '/baked.jpg',
    category: 'drinks',
  },
  {
    id: 'd3',
    name: 'Айран',
    description: 'Домашний освежающий айран',
    weight: '400 мл',
    price: 450,
    image: '/baked.jpg',
    category: 'drinks',
  },
];
