export interface ProductDeal {
  id: string;
  name: string;
  price: string;
  originalPrice: string;
  discount: string;
  image: string;
  width: number;
  isHero?: boolean;
}

export const SCENE1_PRODUCTS: ProductDeal[] = [
  {
    id: "rayban-pre",
    name: "Ray-Ban Meta Wayfarer",
    price: "$284",
    originalPrice: "$379",
    discount: "-25%",
    image: "assets/products/rayban.png",
    width: 217,
  },
  {
    id: "kitchenaid",
    name: "KitchenAid Artisan",
    price: "$299.99",
    originalPrice: "$449.99",
    discount: "-33%",
    image: "assets/products/kitchenaid.png",
    width: 142,
  },
  {
    id: "lecreuset",
    name: "Le Creuset Dutch Oven",
    price: "$299.95",
    originalPrice: "$460",
    discount: "-35%",
    image: "assets/products/lecreuset.png",
    width: 142,
  },
  {
    id: "stanley",
    name: "Stanley Quencher",
    price: "$31.50",
    originalPrice: "$45",
    discount: "-30%",
    image: "assets/products/stanley.png",
    width: 142,
  },
  {
    id: "switch2",
    name: "Nintendo Switch 2",
    price: "$399.99",
    originalPrice: "$449.99",
    discount: "-11%",
    image: "assets/products/switch2.png",
    width: 220,
  },
  {
    id: "airpodsmax",
    name: "AirPods Max",
    price: "$429",
    originalPrice: "$549",
    discount: "-22%",
    image: "assets/products/airpodsmax.png",
    width: 158,
    isHero: true,
  },
  {
    id: "airpodspro",
    name: "AirPods Pro 3",
    price: "$199",
    originalPrice: "$249",
    discount: "-20%",
    image: "assets/products/airpodspro.png",
    width: 164,
  },
  {
    id: "rayban",
    name: "Ray-Ban Meta Wayfarer",
    price: "$284",
    originalPrice: "$379",
    discount: "-25%",
    image: "assets/products/rayban.png",
    width: 217,
  },
  {
    id: "kitchenaid-post",
    name: "KitchenAid Artisan",
    price: "$299.99",
    originalPrice: "$449.99",
    discount: "-33%",
    image: "assets/products/kitchenaid.png",
    width: 142,
  },
];

export type StoreLogoId = "walmart" | "sephora" | "target" | "nike" | "amazon" | "bestbuy";

export interface CouponCardData {
  id: StoreLogoId;
  store: string;
  code: string;
  discount: string;
}

/**
 * Exact upward rotation order observed in Scene 2 (frames 201..401):
 * Walmart -> Sephora -> Target -> Nike -> Amazon -> Best Buy (settled center).
 * Above Best Buy at settle: Amazon (-1), Nike (-2).
 * Below Best Buy at settle: Walmart (+1), Sephora (+2), Target (+3).
 */
export const SCENE2_COUPONS: CouponCardData[] = [
  { id: "walmart", store: "Walmart", code: "WPLUS20", discount: "$20 off" },
  { id: "sephora", store: "Sephora", code: "YAYHOLIDAY", discount: "20% off" },
  { id: "target", store: "Target", code: "SAVE10", discount: "$10 off" },
  { id: "nike", store: "Nike", code: "BLACK25", discount: "25% off" },
  { id: "amazon", store: "Amazon", code: "AMZBF20", discount: "20% off" },
  { id: "bestbuy", store: "Best Buy", code: "BBYBF50", discount: "$50 off" },
];

export interface CouponTableRow {
  code: string;
  discount: string;
  datesStart: string;
  datesEnd: string;
  verified: string;
  source: string;
}

export const SCENE4_TABLE_ROWS: CouponTableRow[] = [
  {
    code: "BLACK25",
    discount: "25% off sitewide",
    datesStart: "Nov 24",
    datesEnd: "Nov 30",
    verified: "1h ago",
    source: "Honey",
  },
  {
    code: "FRIDAY20",
    discount: "$20 off $100+",
    datesStart: "Nov 27",
    datesEnd: "Nov 28",
    verified: "3h ago",
    source: "Slickdeals",
  },
  {
    code: "MEMBER10",
    discount: "10% off for members",
    datesStart: "Nov 21",
    datesEnd: "Dec 1",
    verified: "5h ago",
    source: "CouponFollow",
  },
  {
    code: "RUN15",
    discount: "15% off running",
    datesStart: "Nov 25",
    datesEnd: "Nov 29",
    verified: "8h ago",
    source: "DealNews",
  },
];
