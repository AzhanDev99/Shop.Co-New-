// // src/useAdminStatus.tsx
// import { useEffect, useState } from "react";
// import { auth } from "./firebase";
// import { onAuthStateChanged, type User } from "firebase/auth";

// export default function useAdminStatus() {
//   const [isAdmin, setIsAdmin] = useState(false);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const unsubscribe = onAuthStateChanged(auth, async (user: User | null) => {
//       if (user) {
//         const tokenResult = await user.getIdTokenResult(true);
//         setIsAdmin(!!tokenResult.claims.admin);
//       } else {
//         setIsAdmin(false);
//       }
//       setLoading(false);
//     });

//     return () => unsubscribe();
//   }, []);

//   return { isAdmin, loading };
// }


// src/useAdminStatus.tsx
import { useEffect, useState } from "react";
import { auth, db } from "./firebase";
import { onAuthStateChanged,type User } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";

export default function useAdminStatus() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user: User | null) => {
      if (user) {
        try {
          // ✅ Get ID token claims
          const tokenResult = await user.getIdTokenResult(true);
          let adminClaim = !!tokenResult.claims.admin;

          // ✅ Get user doc from Firestore
          const userRef = doc(db, "users", user.uid);
          const userSnap = await getDoc(userRef);
          const firestoreRole = userSnap.exists()
            ? userSnap.data().role
            : "user";

          // ✅ Determine admin status
          setIsAdmin(adminClaim || firestoreRole === "admin");
        } catch (err) {
          console.error("Error checking admin status:", err);
          setIsAdmin(false);
        }
      } else {
        setIsAdmin(false);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return { isAdmin, loading };
}
