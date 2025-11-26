// src/components/ProtectedAdminRoute.tsx
import { Navigate } from "react-router-dom";

interface Props {
  children: React.ReactNode;
  isAdmin: boolean;
  loading: boolean;
}

export const ProtectedAdminRoute = ({ children, isAdmin, loading }: Props) => {
  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-gray-600 text-lg">Checking admin access...</p>
      </div>
    );
  }

  // agar admin nahi to home page par redirect kar do
  if (!isAdmin) {
    return <Navigate to="/" replace />;
  }

  // agar admin hai to children render karo
  return <>{children}</>;
};
