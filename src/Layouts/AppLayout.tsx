import { Outlet } from "react-router-dom";
import Navbar from "../Pages/Navbar";
import Footer from "../Pages/Footer";

export default function AppLayout() {
  return (
    <>
      <Navbar />
      <Outlet /> {/* sab normal pages yahan render honge */}
      <Footer />
    </>
  );
}
