// ye file hm ny products ko json se firebase mie upload krny ky liy use kri ha ab hm is file ko comment kr rhy hai taky agr future mie new products upload krny hoon to ye file kaam aye



// import { collection, addDoc, getDocs, query, where } from "firebase/firestore";
// import { db } from "./firebase";
// import productsData from "../src/Data/Product.json";

// const uploadProducts = async () => {
//   try {
//     for (const product of productsData) {
//       // 🔍 check if same title already exists
//       const q = query(
//         collection(db, "products"),
//         where("title", "==", product.title)
//       );
//       const snapshot = await getDocs(q);

//       if (snapshot.empty) {
//         await addDoc(collection(db, "products"), product);
//         console.log(`✅ Added: ${product.title}`);
//       } else {
//         console.log(`⚠️ Skipped duplicate: ${product.title}`);
//       }
//     }
//     console.log("🎉 Upload process finished!");
//   } catch (error) {
//     console.error("❌ Error uploading products:", error);
//   }
// };

// uploadProducts();






