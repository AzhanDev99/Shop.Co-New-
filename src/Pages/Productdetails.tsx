import { useLocation, useParams } from "react-router-dom";
import Sizebutton from "../Components/Sizebutton";
import toast from "react-hot-toast";
import { useCart } from "../Context/CartContext";
import QuantityComponent from "../Components/QuantityComponent";
import { useEffect, useState } from "react";
import { Star } from "lucide-react";
import Productdeatilpageimages from "../Components/Productdeatilpageimages";
import { useAuth } from "../Context/AuthContext";
import { db } from "../firebaseConfig";
import { doc, getDoc } from "firebase/firestore";
import type { Product } from "../types";

// interface Product {
//   id: string ;
//   title: string;
//   price: number;
//   details: string;
//   category: string;
//   img: string;
//   rating?: number;
//   sizes?: string[];
//   quantity: number;

// }

function Productdetails() {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const { product: locationProduct } = location.state || {};
  const { addToCart } = useCart();
  const { user } = useAuth();

  const [productData, setProductData] = useState<Product | null>(
    locationProduct || null
  );
  const [loading, setLoading] = useState(!locationProduct);
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);

  // 🔹 Fetch product from Firebase if not passed via state
  useEffect(() => {
    const fetchProduct = async () => {
      if (locationProduct) return; // already have product data
      if (!id) return;

      try {
        const productRef = doc(db, "products", id);
        const docSnap = await getDoc(productRef);

        if (docSnap.exists()) {
          setProductData({ id: docSnap.id, ...docSnap.data() } as Product);
        } else {
          console.error("Product not found in Firestore");
        }
      } catch (error) {
        console.error("Error fetching product:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id, locationProduct]);

  if (loading) {
    return (
      <div className='flex justify-center items-center h-[80vh]'>
        <p className='text-lg font-semibold'>Loading product details...</p>
      </div>
    );
  }

  if (!productData) {
    return (
      <h1 className='text-center mt-10 text-xl font-bold'>Product Not Found</h1>
    );
  }

  return (
    <div className='h-fit w-full md:px-25 md:pb-16 md:mb-4'>
      <div className='text-xl text-black opacity-30 md:px-4 md:pl-13 pl-8 pt-4'>
        Product Details
      </div>

      <div className='md:flex md:p-10 p-5'>
        {/* 🔹 Images */}
        <div className='w-full md:w-[50%] gap-4 h-fit md:pr-5 flex flex-col-reverse md:flex-row items-center justify-between '>
          <div className='flex flex-row md:flex-col gap-5 justify-center'>
            {[1, 2, 3].map((i) => (
              <Productdeatilpageimages
                key={i}
                image={productData.img}
                imgalt={productData.title}
              />
            ))}
          </div>
          <div>
            <img
              className='w-full md:w-[375px] md:h-[400px] rounded-3xl object-cover'
              src={productData.img}
              alt={productData.title}
            />
          </div>
        </div>

        {/* 🔹 Details */}
        <div className='w-full md:w-[50%] h-fit pt-3 pl-4'>
          <h1 className='text-[40px] font-bold'>{productData.title}</h1>

          <h1 className='flex'>
            {Array.from({ length: 5 }, (_, i) => (
              <Star
                key={i}
                size={18}
                className={
                  i < (productData.rating || 0)
                    ? "text-yellow-500 fill-yellow-500"
                    : "text-black fill-transparent"
                }
              />
            ))}
          </h1>

          <h1 className='text-[25px] font-semibold'>${productData.price}</h1>
          <p className='py-1.5'>
            {productData.details || "No details available."}
          </p>

          <div className='pr-5 pt-4 pb-2'>
            <h1 className='h-0.5 w-[100%] bg-black opacity-10 '></h1>
          </div>

          {/* 🔹 Sizes */}
          <div>
            <h1 className='pb-3 text-2xl font-semibold pl-2'>Choose Size</h1>
            <div className='flex gap-5 flex-wrap'>
              {(productData.sizes && productData.sizes.length > 0
                ? productData.sizes
                : ["Free Size"]
              ).map((size) => (
                <Sizebutton
                  key={size}
                  text={size}
                  onClick={() => setSelectedSize(size)}
                  selected={selectedSize === size}
                />
              ))}
            </div>

            <div className='pr-5 pt-6'>
              <h1 className='h-0.5 w-[100%] bg-black opacity-10 '></h1>
            </div>

            {/* 🔹 Quantity + Add to Cart */}
            <div className='flex justify-between pr-4 pt-7'>
              <QuantityComponent
                quantity={quantity}
                Onincrement={() => setQuantity((q) => q + 1)}
                Ondecrement={() => setQuantity((q) => Math.max(1, q - 1))}
              />

              <button
                className='bg-black text-white px-15 border-2 border-black/60 md:px-32 py-2 rounded-3xl whitespace-nowrap active:bg-white active:text-black hover:text-black hover:bg-black/10  transition duration-100'
                onClick={() => {
                  if (!selectedSize) {
                    toast.error("Kindly select the size first");
                    return;
                  } else if (!user) {
                    toast.error("Kindly login first");
                    return;
                  }
                  addToCart({
                    ...productData,
                    quantity,
                    size: selectedSize,
                  });
                  toast.success("Added to cart successfully!");
                }}>
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className='py-4 center'>
        <h1 className='h-0.5 w-[80%] bg-black opacity-30 '></h1>
      </div>
    </div>
  );
}

export default Productdetails;
