import AdminDashboard from "./admindashboard";
import { useState, type ChangeEvent } from "react";
import { db } from "../../firebaseConfig";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { toast } from "react-hot-toast";
import axios from "axios";

interface ProductFormData {
  title: string;
  price: string;
  category: string;
  details: string;
  sizes: string;
  colors: string;
  // quantity: string;
  rating: string;
  img: File | null;
}

const AddProduct = () => {
  const [formData, setFormData] = useState<ProductFormData>({
    title: "",
    price: "",
    category: "",
    details: "",
    sizes: "",
    colors: "",
    // quantity: "",
    rating: "",
    img: null,
  });

  // 🖼️ State for image preview
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value, files } = e.target;

    if (name === "img" && files && files[0]) {
      const selectedFile = files[0];
      setFormData({ ...formData, img: selectedFile });

      // 👇 create preview URL
      const previewURL = URL.createObjectURL(selectedFile);
      setImagePreview(previewURL);
      console.log("📸 Image selected:", selectedFile.name);
    } else {
      setFormData({ ...formData, [name]: value });
      console.log(`✏️ ${name} = ${value}`);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setUploading(true);
    console.log("🚀 Form submitted with data:", formData);

    try {
      if (!formData.img) {
        toast.error("Please upload a product image");
        setUploading(false);
        return;
      }

      const imageData = new FormData();
      imageData.append("file", formData.img);
      imageData.append("upload_preset", "ecommerce_uploads");

      const response = await axios.post(
        `https://api.cloudinary.com/v1_1/dbhgrhlcl/image/upload`,
        imageData
      );

      const imageUrl = response.data.secure_url;

      await addDoc(collection(db, "products"), {
        title: formData.title,
        price: Number(formData.price),
        category: formData.category,
        details: formData.details,
        sizes: formData.sizes.split(",").map((s) => s.trim()),
        colors: formData.colors.split(",").map((c) => c.trim()),
        // quantity: Number(formData.quantity),
        rating: Number(formData.rating) || 0,
        img: imageUrl,
        date: serverTimestamp(),
      });

      toast.success("🎉 Product added successfully!");
      setFormData({
        title: "",
        price: "",
        category: "",
        details: "",
        sizes: "",
        colors: "",
        // quantity: "",
        rating: "",
        img: null,
      });
      setImagePreview(null); // reset image preview
    } catch (error: any) {
      toast.error("Error adding product: " + (error.message || "Unknown"));
    } finally {
      setUploading(false);
    }
  };

  return (
    <AdminDashboard>
      <div className='w-full mx-auto bg-white p-6 rounded-xl shadow-md'>
        <h2 className='text-2xl font-bold mb-4'>Add New Product</h2>

        <form onSubmit={handleSubmit} className='gap-5 '>
          <div className='flex'>
            {/* ✅ Image Upload + Preview */}
            <div className='mb-5 '>
              <label className='block text-[15px] mb-1 font-bold'>
                Add Product Image
              </label>
              <input
                type='file'
                name='img'
                accept='image/*'
                onChange={handleChange}
                required
              />
              {imagePreview && (
                <div className='mt-3 '>
                  <img
                    src={imagePreview}
                    alt='Preview'
                    className='w-[250px] h-[350px] object-cover rounded-md border'
                  />
                </div>
              )}
            </div>

<div className="space-y-4 pb-4">
  {/* 🔹 Title, Price, Category, Colors, Quantity, Rating, Details */}
  {["title", "price", "category", "colors",  "rating", "details"].map(
    (field) => (
      <input
        key={field}
        type="text"
        name={field}
        value={(formData as any)[field]}
        onChange={handleChange}
        placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
        className="w-full border p-2 rounded"
        required={field !== "rating"}
      />
    )
  )}

  {/* 🔹 Category Dropdown */}
  <label className="block text-[15px] font-bold">Select Category</label>
  <select
    name="category"
    value={formData.category}
    onChange={(e) =>
      setFormData({ ...formData, category: e.target.value })
    }
    className="w-full border p-2 rounded"
    required
  >
    <option value="">Select Category</option>
    <option value="casual">Casual</option>
    <option value="formal">Formal</option>
    <option value="party">Party</option>
    <option value="gym">Gym</option>
  </select>

  {/* 🔹 Sizes Checkbox */}
  <label className="block text-[15px] font-bold">Select Sizes</label>
  <div className="flex gap-4">
    {["Small","Medium", "Large", "X-Large","XX-Large"].map((size) => (
      <label key={size} className="flex items-center gap-2">
        <input
          type="checkbox"
          value={size}
          checked={formData.sizes.includes(size)}
          onChange={(e) => {
            const { value, checked } = e.target;
            const selectedSizes = formData.sizes
              ? formData.sizes.split(",")
              : [];
            let updatedSizes;
            if (checked) {
              updatedSizes = [...selectedSizes, value];
            } else {
              updatedSizes = selectedSizes.filter((s) => s !== value);
            }
            setFormData({ ...formData, sizes: updatedSizes.join(",") });
          }}
        />
        {size.charAt(0).toUpperCase() + size.slice(1)}
      </label>
    ))}
  </div>
</div>
          </div>

          <button
            type='submit'
            disabled={uploading}
            className='bg-black/30 text-black font-bold px-4 py-2 rounded w-full hover:bg-black hover:text-white transition-all active:bg-black active:text-white'>
            {uploading ? "Uploading..." : "Add Product"}
          </button>
        </form>
      </div>
    </AdminDashboard>
  );
};

export default AddProduct;
