import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../firebaseConfig";
import { useNavigate } from "react-router-dom";
import backgroundimage from "../assets/Projectimages/loginpage-bg-image.jpg";
import toast from "react-hot-toast";
import { doc, getDoc } from "firebase/firestore";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  // const handleLogin = async (e: React.FormEvent) => {
  //   e.preventDefault();
  //   try {
  //     await signInWithEmailAndPassword(auth, email, password);
  //     alert("Login successful!");
  //     navigate("/");
  //   } catch (error: any) {
  //     alert(error.message);
  //   }
  // };

const handleLogin = async (e: React.FormEvent) => {
  e.preventDefault();
  try {
    const userCredential = await signInWithEmailAndPassword(
      auth,
      email,
      password
    );
    const user = userCredential.user;

    // ✅ Fetch user data
    const tokenResult = await user.getIdTokenResult(true);
    const adminClaim = !!tokenResult.claims.admin;

    const userDoc = await getDoc(doc(db, "users", user.uid));
    const role = userDoc.exists() ? userDoc.data().role : "user";

    // ✅ Redirect based on role
    if (adminClaim || role === "admin") {
      navigate("/AdminDashboard");
    } else {
      navigate("/");
    }

    toast.success("Login successful!");
  } catch (error: any) {
    console.error(error.message);
    toast.error("Login failed!");
  }
};


  return (

    <div className='flex items-center justify-center  relative'>
      <div className='h-[100vh] w-full bg-cover bg-center -z-10'>
        <img src={backgroundimage} alt='' />
      </div>

      <div className='absolute '>
        <form
          onSubmit={handleLogin}
          className='bg-white shadow-md p-6 rounded-2xl h-[70vh] w-80 flex flex-col gap-8 justify-center'>
          <h2 className='text-2xl font-bold text-center'>Login</h2>
          <input
            type='email'
            placeholder='Email'
            className='border rounded-lg p-2'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type='password'
            placeholder='Password'
            className='border rounded-lg p-2'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button className='bg-black/10 text-black font-bold py-2 rounded-lg hover:bg-black hover:text-white transition'>
            Login
          </button>
          <p
            className='text-sm text-center text-black cursor-pointer active:text-blue-700 active:bg-black/10'
            onClick={() => navigate("/signup")}>
            Don’t have an account? Signup
          </p>
        </form>
      </div>
    </div>
  );
}
