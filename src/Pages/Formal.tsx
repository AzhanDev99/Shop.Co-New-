// import { products } from "../Data/Product";
// import Categorypage from "./Categorypage";

// function Formal (){

//     const formaldata = products.filter((p)=>p.category ==="formal")
// return(
//         <>
//         <Categorypage
//         text="Formal" 
//         data={formaldata}
//         filters={["blazer", "suit", "coat"]}
//         />
//         </>
// )

// }
// export default Formal;


import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebaseConfig";
import Categorypage from "./Categorypage";
import type { Product } from "../types";

// interface Product {
//   id: string;
//   title: string;
//   price: number;
//   category: string;
//   img: string;
//   rating?: number;
//   sizes?: string[];
//   type?: string;
// }

function Formal() {
  const [formalData, setFormalData] = useState<Product[]>([]);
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
          (p) => p.category?.toLowerCase() === "formal"
        );

        setFormalData(casualProducts);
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
      text="Formal"
      data={formalData}
      filters={["T-shirt", "Hoodie", "Short-tshirt", "Oversize"]}
    />
  );
}

export default Formal;