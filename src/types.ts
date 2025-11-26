export type CartItem = {
  id: string | number;
  title: string;
  price: number;
  qty: string |number;
  img?: string;
  size?: string;
};

export type OrderData = {
  name: string;
  number: string;
  address: string;
  city: string;
};

export type Order = {
  id: string;
  items: CartItem[];
  customer: OrderData;
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
  createdAt: string; // ISO string
  status: "pending" | "confirmed" | "shipped";
};

// export type Product = {
//   id: string;
//   title: string;
//   img: string;
//   price: number;
//   rating: number;
//   sizes: string[];
//   type: string;
//   details?: string;
//   category?: string;
//   quantity?: number;
// };
export type Product = {
  id: string;
  category?: "casual" | "formal" | "party" | "gym" ;
  img: string;
  title: string;
  price: number;
  rating: number;
  date?: string;
  details?: string;
  quantity?: number;
  sizes: string[];
  colors?: string[];
  type:string 
  // casual
    | "T-shirt  "
    | "Short-tshirt"
    | "Hoodie"
    | "Oversize"


    // formal
    | "blazer"
    | "suit"
    | "coat"

    // party
    | "jacket"
    | "traditional"
    | "shirt"
    | "jumpsuit"
    // gym
    | "tshirt"
    | "hoodie"
    | "shorts"
    | "tanktop";
};