import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "../src/Pages/Home";
import { Toaster } from "react-hot-toast";
import About from "../src/Pages/About";
import Casual from "./Pages/Casual";
import Formal from "./Pages/Formal";
import Party from "./Pages/Party";
import Gym from "./Pages/Gym";
import Productdetails from "./Pages/Productdetails";
import Addtocart from "./Pages/Addtocart";
import ProdctPage from "./Pages/ProdctPage";
import Signup from "./Pages/SignUp";
import Login from "./Pages/Login";
import Ordershistory from "./Pages/Ordershistory";
import ProtectedRoute from "./Components/ProtectedRoute";
import AdminDashboard from "./Pages/Admin/admindashboard";
import AddProduct from "./Pages/Admin/AddProduct";
import ProductsList from "./Pages/Admin/ProductsList";
import Orders from "./Pages/Admin/Orders";
import { ProtectedAdminRoute } from "./Components/ProtectedAdminRoute";
import useAdminStatus from "./useAdminStatus";
import useUserData from "./UseUserData";
import AdminLayout from "./Layouts/AdminLayout";
import AppLayout from "./Layouts/AppLayout";
import EditProduct from "./Pages/Admin/Editproduct";

function App() {
  const { isAdmin, loading } = useAdminStatus();
  const { userData } = useUserData();

  console.log("Current User:", userData);
  return (
    <>
      <BrowserRouter>
        {/* <Navbar /> */}
        <Routes>
          <Route element={<AppLayout />}>
            <Route path='/' element={<Home />}></Route>
            <Route path='/About' element={<About />}></Route>
            <Route path='/ProdctPage' element={<ProdctPage />}></Route>
            <Route path='/Productdetails/:id' element={<Productdetails />}></Route>
            <Route path='/Casual' element={<Casual />}></Route>
            <Route path='/Formal' element={<Formal />}></Route>
            <Route path='/Party' element={<Party />}></Route>
            <Route path='/Gym' element={<Gym />}></Route>

            <Route
              path='/cart'
              element={
                <ProtectedRoute>
                  <Addtocart />
                </ProtectedRoute>
              }></Route>
            <Route
              path='/history'
              element={
                <ProtectedRoute>
                  <Ordershistory />
                </ProtectedRoute>
              }
            />

            <Route path='/login' element={<Login />} />
            <Route path='/signup' element={<Signup />} />
          </Route>

          {/* Admin */}
          <Route element={<AdminLayout />}>
            <Route
              path='/AdminDashboard'
              element={
                <ProtectedAdminRoute isAdmin={isAdmin} loading={loading}>
                  <AdminDashboard />
                </ProtectedAdminRoute>
              }
            />
            <Route path='/add-product' element={<AddProduct />} />
            <Route path='/products' element={<ProductsList />} />
            <Route path='/orders' element={<Orders />} />
            <Route path='/admin/product/:id' element={<EditProduct />} />
          </Route>
        </Routes>
        <Toaster position='top-center' reverseOrder={false} />
      </BrowserRouter>
    </>
  );
}

export default App;
