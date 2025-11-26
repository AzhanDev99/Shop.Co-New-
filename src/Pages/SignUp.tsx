import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../firebaseConfig";
import backgroundimage from "../assets/Projectimages/loginpage-bg-image.jpg";
import { useNavigate } from "react-router-dom";
import { doc, setDoc } from "firebase/firestore";
import toast from "react-hot-toast";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  // const handleSignup = async (e: React.FormEvent) => {
  //   e.preventDefault();
  //   try {
  //     await createUserWithEmailAndPassword(auth, email, password);
  //     alert("Account created successfully!");
  //     navigate("/login");
  //   } catch (error: any) {
  //     alert(error.message);
  //   }
  // };

  
const handleSignup = async (e: React.FormEvent) => {
  e.preventDefault();
  try {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );
    const user = userCredential.user;

    // ✅ Save user info in Firestore
    await setDoc(doc(db, "users", user.uid), {
      email: user.email,
      role: "user", // 👈 Default role for all new users
      createdAt: new Date(),
    });

    toast.success("Signup successful!");
  } catch (error: any) {
    console.error(error.message);
    toast.error("Signup failed!");
  }
};

  return (
       <div className='flex items-center justify-center  relative'>
      <div className='h-[100vh] w-full bg-cover bg-center -z-10'>
        <img src={backgroundimage} alt='' />
      </div>
 <div className="absolute">
      <form
        onSubmit={handleSignup}
        className="bg-white shadow-md p-6 rounded-2xl  h-[70vh] w-80 flex flex-col gap-8 justify-center"
      >
        <h2 className="text-2xl font-bold text-center">Signup</h2>
        <input
          type="email"
          placeholder="Email"
          className="border rounded-lg p-2"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          className="border rounded-lg p-2"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button className="bg-black/10 text-black font-bold py-2 rounded-lg hover:bg-black hover:text-white transition">
          Create Account
        </button>
        <p
          className="text-sm text-center text-black cursor-pointer active:text-blue-700 active:bg-black/10"
          onClick={() => navigate("/login")}
        >
          Already have an account? Login
        </p>
      </form>
    </div>
    </div>

  );
}















