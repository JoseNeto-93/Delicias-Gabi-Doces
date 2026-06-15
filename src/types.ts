export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  category: "bolos" | "tortas" | "doces" | "sobremesas" | "kits";
  image: string;
  isPopular?: boolean;
  tag?: string;
}

export interface ReviewItem {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
  avatar: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
  colsSpan?: string; // For gorgeous grid variation
  rowsSpan?: string;
}

export interface DifferentialItem {
  id: string;
  title: string;
  description: string;
  iconName: string; // Dynamic rendering via Lucide-react
}
