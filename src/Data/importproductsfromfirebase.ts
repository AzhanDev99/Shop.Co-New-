// import { useEffect, useState } from "react";
// import { collection, getDocs } from "firebase/firestore";
// import { db } from "../firebase";
// import type { Product } from "../types"; // ✅ use the shared type

// export default function useProducts() {
//   const [products, setProducts] = useState<Product[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);

//   useEffect(() => {
//     const fetchProducts = async () => {
//       try {
//         const snapshot = await getDocs(collection(db, "products"));
//         const data = snapshot.docs.map((doc) => ({
//           id: doc.id, // Firestore gives string IDs
//           ...(doc.data() as Omit<Product, "id">),
//         }));
//         setProducts(data);
//       } catch (err: any) {
//         console.error("Error fetching products:", err);
//         setError(err.message);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchProducts();
//   }, []);





//   return { products, loading, error };
// }
