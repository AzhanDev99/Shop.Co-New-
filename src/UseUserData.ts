import { useEffect, useState } from "react";

import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "./firebaseConfig";

interface UserData {
  email: string | null;
  role: string | null;
  uid: string | null;
}

export default function useUserData() {
  const [userData, setUserData] = useState<UserData>({
    email: null,
    role: null,
    uid: null,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        // ✅ Firestore se role nikaal rahe hain
        const userDoc = await getDoc(doc(db, "users", user.uid));
        const role = userDoc.exists() ? userDoc.data().role : null;

        setUserData({
          email: user.email,
          role: role,
          uid: user.uid,
        });
      } else {
        setUserData({ email: null, role: null, uid: null });
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return { userData, loading };
}
