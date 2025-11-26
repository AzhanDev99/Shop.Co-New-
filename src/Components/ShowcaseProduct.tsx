import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebaseConfig";
import ProductCard from "./ProductCard";

type ShowcaseProductProps = {
  ProductMainHeading?: string;
  viewallbutton?: string;
  to: string;
  filtertype: "NewArrival" | "BestProducts";
};

interface Product {
  id: string;
  title: string;
  price: number;
  category: string;
  img: string;
  date?: string;
  rating?: number;
}

function ShowcaseProduct({
  ProductMainHeading,
  viewallbutton,
  to,
  filtertype,
}: ShowcaseProductProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "products"));
        const fetchedProducts: Product[] = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as Product[];

        setProducts(fetchedProducts);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[200px]">
        <p className="text-gray-500">Loading products...</p>
      </div>
    );
  }

  let filteredProducts: Product[] = [];

  if (filtertype === "NewArrival") {
    // 🔹 Sort by date (latest first) & take 4
    filteredProducts = [...products]
      .filter((p) => p.date)
      .sort(
        (a, b) =>
          new Date(b.date as string).getTime() -
          new Date(a.date as string).getTime()
      )
      .slice(0, 4);
  } else if (filtertype === "BestProducts") {
    // 🔹 Products with rating >= 4 or 5
    filteredProducts = products
      .filter((item) => item.rating && item.rating >= 4)
      .slice(0, 4);
  }

  return (
    <div className="h-fit flex items-center gap-7 justify-evenly flex-col">
      <h1 className="text-3xl md:text-5xl pb-0 md:pb-9 md:pt-7 pt-3 FontAntonio font-extrabold">
        {ProductMainHeading}
      </h1>

      <div className="flex gap-[20px] w-[90%] md:w-fit overflow-x-auto">
        {filteredProducts.map((product) => (
          <Link
            key={product.id}
            to={`/Productdetails/${product.id}`}
            state={{ product }}
            className="block"
          >
            <ProductCard
              image={product.img}
              producttitle={product.title}
              ProductRatings={product.rating || 0}
              ProductPrize={`$${product.price}`}
            />
          </Link>
        ))}
      </div>

      <Link to={to}>
        <button
          className="w-[150px] md:my-6 h-[48px] border-black/10 border-2 rounded-[62px] 
          font-semibold scale-100 cursor-pointer
          hover:bg-black hover:text-white hover:scale-105 
          active:bg-white active:font-bold active:text-black
          transition duration-200"
        >
          {viewallbutton}
        </button>
      </Link>
    </div>
  );
}

export default ShowcaseProduct;
