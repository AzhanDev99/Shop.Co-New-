import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebaseConfig";
import Categorypage from "./Categorypage";
import type { Product } from "../types";

function Casual() {
  const [casualData, setCasualData] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCasualProducts = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "products"));
        const allProducts: Product[] = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as Product[];

        // ✅ Filter for casual category (case insensitive)
        const casualProducts = allProducts.filter(
          (p) => p.category?.toLowerCase() === "casual"
        );

        setCasualData(casualProducts);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCasualProducts();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[80vh]">
        <p className="text-lg font-semibold">Loading products...</p>
      </div>
    );
  }

  return (
    <Categorypage
      text="Casual"
      data={casualData}
      filters={["T-shirt", "Hoodie", "Short-tshirt", "Oversize"]}
    />
  );
}

export default Casual;
