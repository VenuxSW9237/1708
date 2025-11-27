export interface Product {
  id: string;
  name: string;
  category: string;
  priceStart: number;
  description: string;
  image: string;
  rating?: number;
  reviews?: number;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  avatar: string;
}

export interface QuoteFormData {
  productType: string;
  quantity: number;
  size: string;
  material: string;
  name: string;
  email: string;
  details: string;
}

export interface Order {
  id: string;
  customerName: string;
  email: string;
  productCategory: string;
  productName?: string;
  quantity: number;
  material: string;
  details: string;
  status: 'Pending' | 'Processing' | 'Completed' | 'Cancelled';
  date: string;
}

export interface DataContextType {
  products: Product[];
  orders: Order[];
  isAuthenticated: boolean;
  login: (password: string) => boolean;
  logout: () => void;
  updateProduct: (id: string, data: Partial<Product>) => void;
  addProduct: (product: Product) => void;
  addOrder: (order: Omit<Order, 'id' | 'date' | 'status'>) => void;
  updateOrderStatus: (id: string, status: Order['status']) => void;
  deleteOrder: (id: string) => void;
}