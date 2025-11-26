import AdminDashboard from "./admindashboard";
import { useEffect, useState } from "react";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import { db } from "../../firebaseConfig";
import { Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

interface Product {
  id: string;
  title: string;
  price: number;
  category: string;
  img: string;
}

type Props = {};

const ProductsList = (props: Props) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 10;

  // Calculate total pages
  const totalPages = Math.ceil(products.length / productsPerPage);

  // Get current page products
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = products.slice(
    indexOfFirstProduct,
    indexOfLastProduct
  );

  // 🔹 Fetch products from Firestore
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
      toast.error("Failed to fetch products!");
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Delete product
  const handleDelete = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        await deleteDoc(doc(db, "products", id));
        setProducts((prev) => prev.filter((product) => product.id !== id));
        toast.success("Product deleted successfully!");
      } catch (error) {
        console.error("Error deleting product:", error);
        toast.error("Failed to delete product!");
      }
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  if (loading) {
    return (
      <div className='flex justify-center items-center h-[80vh]'>
        <p className='text-lg font-semibold'>Loading products...</p>
      </div>
    );
  }

  return (
    <AdminDashboard>
      <div className=''>
        <h1 className='text-3xl py-4 justify-center flex font-bold mb-6'>All Products</h1>

        {products.length === 0 ? (
          <p>No products found!</p>
        ) : (
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
            {currentProducts.map((product) => (
  <Link
  to={`/admin/product/${product.id}`}
  state={{ product }}
  key={product.id}
  className='bg-white shadow-md rounded-xl overflow-hidden border border-gray-100 hover:shadow-lg transition duration-200'>
                  <img
                  src={product.img}
                  alt={product.title}
                  className='w-full h-48 object-cover'
                />
                <div className='p-4 space-y-2'>
                  <h2 className='font-bold text-lg'>{product.title}</h2>
                  <p className='text-gray-600 capitalize'>
                    Category: {product.category}
                  </p>
                  <p className='text-gray-800 font-semibold'>
                    Price: ${product.price}
                  </p>
                  <button
                    onClick={() => handleDelete(product.id)}
                    className='mt-2 flex items-center gap-2 bg-red-100 text-red-600 px-3 py-1 rounded-md hover:bg-red-200 transition'>
                    <Trash2 size={18} /> Delete
                  </button>
                </div>
              
  
  </Link>
            ))}
          </div>
        )}
      </div>
      <div className='flex justify-center items-center gap-2 mt-6 py-2'>
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
          className='px-4 py-2 bg-gray-200 rounded disabled:opacity-50'>
          Previous
        </button>

        {[...Array(totalPages)].map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentPage(index + 1)}
            className={`px-4 py-2 rounded ${
              currentPage === index + 1 ? "bg-black text-white" : "bg-gray-200"
            }`}>
            {index + 1}
          </button>
        ))}

        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(currentPage + 1)}
          className='px-4 py-2 bg-gray-200 rounded disabled:opacity-50'>
          Next
        </button>
      </div>
    </AdminDashboard>
  );
};

export default ProductsList;