import { useLocation, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { db } from "../../firebaseConfig";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { toast } from "react-hot-toast";
import AdminDashboard from "./admindashboard";

const EditProduct = () => {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const { product: locationProduct } = location.state || {};

  const [formData, setFormData] = useState<any>(locationProduct || null);
  const [loading, setLoading] = useState(!locationProduct);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      if (locationProduct) return; // already have product data
      if (!id) return;

      try {
        // 🔹 Handle both numeric IDs (old JSON) and Firestore auto IDs
        const docId = isNaN(Number(id)) ? id : id.toString();

        const docRef = doc(db, "products", docId);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          setFormData({ id: docSnap.id, ...docSnap.data() });
        } else {
          toast.error("Product not found!");
        }
      } catch (error) {
        toast.error("Error fetching product");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id, locationProduct]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev: any) => ({ ...prev, [name]: value }));
  };

  const handleUpdate = async () => {
    if (!formData || !id) return;
    setSaving(true);

    try {
      // 🔹 Again handle both numeric & Firestore IDs
      const docId = isNaN(Number(id)) ? id : id.toString();
      const docRef = doc(db, "products", docId);

      await updateDoc(docRef, {
        title: formData.title,
        price: Number(formData.price),
        category: formData.category,
        details: formData.details,
      });

      toast.success("✅ Product updated successfully!");
    } catch (error) {
      console.error("❌ Error updating product:", error);
      toast.error("Error updating product!");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p>Loading product...</p>;

  return (
    <AdminDashboard>
      <div className="max-w-lg mx-auto bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-4">Edit Product</h2>

        <input
          type="text"
          name="title"
          value={formData?.title || ""}
          onChange={handleChange}
          placeholder="Title"
          className="border p-2 rounded w-full mb-3"
        />
        <input
          type="text"
          name="price"
          value={formData?.price || ""}
          onChange={handleChange}
          placeholder="Price"
          className="border p-2 rounded w-full mb-3"
        />
        <input
          type="text"
          name="category"
          value={formData?.category || ""}
          onChange={handleChange}
          placeholder="Category"
          className="border p-2 rounded w-full mb-3"
        />
        <input
          type="text"
          name="details"
          value={formData?.details || ""}
          onChange={handleChange}
          placeholder="Details"
          className="border p-2 rounded w-full mb-3"
        />

        <button
          onClick={handleUpdate}
          disabled={saving}
          className="bg-blue-600 text-white py-2 rounded w-full hover:bg-blue-700"
        >
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </div>
    </AdminDashboard>
  );
};

export default EditProduct;
