import type { Product } from '../types/product'

export const products: Product[] = [
  {
    id: 'product-001', title: 'Беспроводные наушники',
    description: 'Чёрные Bluetooth-наушники с зарядным футляром.',
    price: 2490, oldPrice: 2990, category: 'Электроника', sellerId: 'seller-01',
    stock: 15, rating: 4.7, isFeatured: true,
  },
  {
    id: 'product-002', title: 'Городской рюкзак',
    description: 'Рюкзак на 18 литров с отделением для ноутбука.',
    price: 3190, oldPrice: null, category: 'Аксессуары', sellerId: 'seller-02',
    stock: 8, rating: 4.8, isFeatured: false,
  },
  {
    id: 'product-003', title: 'Настольная лампа',
    description: 'Лампа с регулируемым наклоном и тёплым светом.',
    price: 1890, oldPrice: 2290, category: 'Для дома', sellerId: 'seller-01',
    stock: 0, rating: 4.6, isFeatured: false,
  },
  {
    id: 'product-004', title: 'Повседневные кроссовки',
    description: 'Лёгкие кроссовки с сетчатым верхом, размер 42.',
    price: 3990, oldPrice: 4590, category: 'Обувь', sellerId: 'seller-03',
    stock: 5, rating: 4.5, isFeatured: true,
  },
  {
    id: 'product-005', title: 'Термокружка',
    description: 'Стальная кружка на 450 мл с герметичной крышкой.',
    price: 1190, oldPrice: null, category: 'Для дома', sellerId: 'seller-02',
    stock: 20, rating: 4.9, isFeatured: false,
  },
  {
    id: 'product-006', title: 'Механическая клавиатура',
    description: 'Компактная проводная клавиатура с русской раскладкой.',
    price: 4590, oldPrice: null, category: 'Электроника', sellerId: 'seller-01',
    stock: 6, rating: 4.8, isFeatured: true,
  },
]

export function getProductsMock(): Promise<Product[]> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(products), 400)
  })
}
