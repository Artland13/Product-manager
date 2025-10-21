import { Product } from "../types/product";

export let products: Product[] = [
  {
    id: 1,
    title: "Рюкзак Fjallraven - Foldsack No. 1",
    price: 109.95,
    description:
      "Идеальный рюкзак для повседневного использования и прогулок в лесу. Внутри есть защищенный отсек для ноутбука до 15 дюймов, удобное отделение для повседневных вещей.",
    category: "мужская одежда",
    image:
      "https://avatars.mds.yandex.net/get-mpic/5057162/2a0000019525c595971cda018589f93b3eec/orig",
    rating: { rate: 3.9, count: 120 },
  },
  {
    id: 2,
    title: "Мужская футболка Premium Slim Fit",
    price: 22.3,
    description:
      "Облегающий стиль, контрастный реглан с длинным рукавом, планка с тремя пуговицами, легкая и мягкая ткань для дышащего и комфортного ношения.",
    category: "мужская одежда",
    image:
      "https://avatars.mds.yandex.net/i?id=e77e58e804a0b92b2b89d115939afeb6_l-5294211-images-thumbs&n=13",
    rating: { rate: 4.1, count: 259 },
  },
  {
    id: 3,
    title: "Женская куртка с капюшоном",
    price: 55.99,
    description:
      "Легкая куртка из мягкого материала с капюшоном. Идеально подходит для весенних и осенних прогулок. Водоотталкивающая пропитка.",
    category: "женская одежда",
    image: "https://ir.ozone.ru/s3/multimedia-6/6702655506.jpg",
    rating: { rate: 4.3, count: 187 },
  },
  {
    id: 4,
    title: "Серебряное кольцо с фианитом",
    price: 89.99,
    description:
      "Элегантное серебряное кольцо с искусственным фианитом. Идеальный аксессуар для особых случаев и повседневного ношения.",
    category: "украшения",
    image:
      "https://img.joomcdn.net/c27a75f3358e546531d4eb4b51b44caffc93196e_original.jpeg",
    rating: { rate: 4.6, count: 94 },
  },
  {
    id: 5,
    title: "SSD накопитель 512GB",
    price: 149.99,
    description:
      "Высокоскоростной твердотельный накопитель объемом 512GB. Отличное решение для ускорения работы компьютера и хранения данных.",
    category: "электроника",
    image:
      "https://avatars.mds.yandex.net/get-mpic/5234762/2a00000197f8361f0abcc3ea52497b2465dd/orig",
    rating: { rate: 4.8, count: 213 },
  },
];

export const getNextId = (): number => {
  const maxId = products.reduce((max, product) => {
    const id = typeof product.id === "number" ? product.id : 0;
    return id > max ? id : max;
  }, 0);
  return maxId + 1;
};

export const findProductIndexById = (id: string | number): number => {
  return products.findIndex((p) => p.id.toString() === id.toString());
};

export const findProductById = (id: string | number): Product | undefined => {
  return products.find((p) => p.id.toString() === id.toString());
};
