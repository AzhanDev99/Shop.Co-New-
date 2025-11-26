// AdminDashboard.tsx
import { Package, ShoppingCart, PlusCircle, LogOut } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

function AdminDashboard({ children }: any) {
  const location = useLocation();

  const links = [
    { to: "/products", label: "Products", icon: <Package size={18} /> },
    {
      to: "/add-product",
      label: "Add Product",
      icon: <PlusCircle size={18} />,
    },
    { to: "/orders", label: "Orders", icon: <ShoppingCart size={18} /> },
    
  ];

  return (
    <div className='flex h-full bg-gray-300 px-2'>
      {/* Sidebar */}
      <aside className='w-64 mt-2 bg-white rounded-[50px] p-4 shadow-lg'>
        <h2 className='text-2xl font-bold mb-6 flex justify-center'>
          Admin Panel
        </h2>
        <ul className='space-y-3'>
          {links.map((link) => {
            const isActive = location.pathname === link.to;
            return (
              <li
                key={link.to}
                className={`border-2 flex justify-center py-5 rounded-[30px] scale-100 transition-all text-2xl ${
                  isActive
                    ? "bg-black text-white"
                    : "bg-black/10 text-black hover:bg-white hover:scale-95"
                }`}>
                <Link to={link.to} className='flex items-center gap-2'>
                  {link.icon}
                  {link.label}
                </Link> 
              </li>
            );
          })}

          <Link to={"/login"}>
            <li className='bg-black/10 border-2 flex justify-center py-5 rounded-[30px] scale-100 transition-all text-2xl hover:bg-white hover:scale-95'>
              <button className='flex items-center gap-2 text-red-500'>
                <LogOut size={18} />
                Logout
              </button>
            </li>
          </Link>
        </ul>
      </aside>

      {/* Main Content */}
      <main className='flex-1 px-6 pt-2'>{children}</main>
    </div>
  );
}

export default AdminDashboard;
