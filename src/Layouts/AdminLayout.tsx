import { Outlet } from "react-router-dom";

export default function AdminLayout() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Yahan apna admin sidebar ya top navbar add kar sakta hai */}
      {/* Example: <AdminSidebar /> */}

      <div className="flex-1 p-6">
        <Outlet /> {/* Yahan nested admin pages render honge */}
      </div>
    </div>
  );
}
