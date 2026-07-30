import { Product } from "@/types/product";
export type { Product };

export const products: Product[] = [
  {
    id: "creed-aventus",
    name: "Creed Aventus Eau de Parfum",
    brand: "Creed",
    category: "New Arrivals",
    gender: "Men",
    price: 48500,
    discountPrice: 45000,
    rating: 4.9,
    reviewsCount: 128,
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=600&q=80",
    isNew: true,
    description: "The exceptional Aventus was inspired by the dramatic life of a historic emperor, celebrating strength, power and success."
  },
  {
    id: "dior-sauvage",
    name: "Dior Sauvage Eau de Parfum",
    brand: "Dior",
    category: "Best Sellers",
    gender: "Men",
    price: 36000,
    discountPrice: 32500,
    rating: 4.8,
    reviewsCount: 245,
    image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=600&q=80",
    isNew: false,
    description: "A powerful freshness of Sauvage, radiating new sensual and mysterious facets, amply renewing itself with the signature of an ingenious composition."
  },
  {
    id: "bleu-de-chanel",
    name: "Bleu de Chanel Eau de Parfum",
    brand: "Chanel",
    category: "New Arrivals",
    gender: "Men",
    price: 42000,
    rating: 4.9,
    reviewsCount: 192,
    image: "https://images.unsplash.com/photo-1615655404746-8f030db8c47b?auto=format&fit=crop&w=600&q=80",
    isNew: true,
    description: "An ode to masculine freedom expressed in a woody aromatic fragrance with a captivating trail. A timeless scent housed in a bottle of deep and mysterious blue."
  },
  {
    id: "ysl-y",
    name: "Yves Saint Laurent Y Eau de Parfum",
    brand: "Yves Saint Laurent",
    category: "Best Sellers",
    gender: "Men",
    price: 34500,
    rating: 4.7,
    reviewsCount: 104,
    image: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=600&q=80",
    isNew: false,
    description: "A bold fragrance representing the YSL signature masculine scent. Bright and fresh top notes contrast with a rich, dark woody base."
  },
  {
    id: "tom-ford-oud-wood",
    name: "Tom Ford Oud Wood Eau de Parfum",
    brand: "Tom Ford",
    category: "Best Sellers",
    gender: "Unisex",
    price: 52000,
    discountPrice: 49000,
    rating: 4.8,
    reviewsCount: 88,
    image: "https://images.unsplash.com/photo-1616949755610-8c9bbc08f138?auto=format&fit=crop&w=600&q=80",
    isNew: false,
    description: "One of the most rare, precious, and expensive ingredients in a perfumer's arsenal, oud wood is often burned in incense-filled temples."
  },
  {
    id: "versace-eros",
    name: "Versace Eros Eau de Toilette",
    brand: "Versace",
    category: "Offers",
    gender: "Men",
    price: 24000,
    discountPrice: 21500,
    rating: 4.6,
    reviewsCount: 312,
    image: "https://images.unsplash.com/photo-1588405748373-122b2321bc31?auto=format&fit=crop&w=600&q=80",
    isNew: false,
    description: "Eros is the fragrance that interprets sublime masculinity through a luminous aura with an intense, vibrant, and glowing freshness."
  },
  {
    id: "dior-jadore",
    name: "Dior J'adore Eau de Parfum",
    brand: "Dior",
    category: "New Arrivals",
    gender: "Women",
    price: 38000,
    rating: 4.8,
    reviewsCount: 167,
    image: "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?auto=format&fit=crop&w=600&q=80",
    isNew: true,
    description: "The iconic house of Dior feminine fragrance. A finely crafted bouquet, down to the last detail, like a custom-made flower."
  },
  {
    id: "chanel-coco-mademoiselle",
    name: "Chanel Coco Mademoiselle",
    brand: "Chanel",
    category: "Best Sellers",
    gender: "Women",
    price: 44000,
    rating: 4.9,
    reviewsCount: 215,
    image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=600&q=80",
    isNew: false,
    description: "The essence of a bold and free woman. A feminine characterful woody and ambery oriental with an extreme character."
  },
  {
    id: "armaf-club-de-nuit",
    name: "Armaf Club de Nuit Intense Man",
    brand: "Armaf",
    category: "Offers",
    gender: "Men",
    price: 9500,
    discountPrice: 8200,
    rating: 4.5,
    reviewsCount: 412,
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=600&q=80",
    isNew: false,
    description: "A woody spicy fragrance for men. The scent is robust and long-lasting, presenting a luxury signature opening with apple, bergamot, and lemon."
  },
  {
    id: "rasasi-hawas",
    name: "Rasasi Hawas for Him",
    brand: "Rasasi",
    category: "Offers",
    gender: "Men",
    price: 14000,
    discountPrice: 12800,
    rating: 4.7,
    reviewsCount: 289,
    image: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=600&q=80",
    isNew: false,
    description: "Hawas for Him blends cinnamon, bergamot, orange blossom, grey amber and sandalwood to create an aquatic scent designed to embody masculine strength."
  },
  {
    id: "tom-ford-lost-cherry",
    name: "Tom Ford Lost Cherry Eau de Parfum",
    brand: "Tom Ford",
    category: "New Arrivals",
    gender: "Women",
    price: 58000,
    rating: 4.8,
    reviewsCount: 64,
    image: "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?auto=format&fit=crop&w=600&q=80",
    isNew: true,
    description: "Lost Cherry's candy-like gleam of exotic black cherry and liqueur touched with teasing almond gives way to a Turkish rose and jasmine blend."
  },
  {
    id: "ysl-libre",
    name: "Yves Saint Laurent Libre Intense",
    brand: "Yves Saint Laurent",
    category: "Best Sellers",
    gender: "Women",
    price: 37000,
    discountPrice: 34000,
    rating: 4.8,
    reviewsCount: 143,
    image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=600&q=80",
    isNew: false,
    description: "The perfume of a strong, bold and free woman experiencing her freedom at its most extreme. The tension between French lavender and sensual Moroccan orange blossom."
  }
];

export const BRANDS = ["Dior", "Creed", "Yves Saint Laurent", "Versace", "Chanel", "Tom Ford", "Armaf", "Rasasi"];
export const CATEGORIES = ["Men", "Women", "Unisex", "Gift Sets", "Best Sellers", "New Arrivals", "Offers"];
export const GENDERS = ["Men", "Women", "Unisex"];
