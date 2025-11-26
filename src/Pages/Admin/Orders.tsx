// src/pages/Orders.tsx

import AdminDashboard from "./admindashboard";
import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../firebaseConfig";
import { format } from "date-fns";

type Order = {
  id: string;
  createdAt: any;
  email: string;
  total: number;
  userId: string;
  items: {
    id: string;
    title: string;
    img: string;
    price: number;
    quantity: number;
    size: string;
    category: string;
  }[];
};

const Orders = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const snapshot = await getDocs(collection(db, "orders"));
        const orderList = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as Order[];
        setOrders(orderList);
      } catch (error) {
        console.error("Error fetching orders:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  if (loading)
    return (
      <AdminDashboard>
        <p className='text-center mt-10'>Loading orders...</p>
      </AdminDashboard>
    );

  return (
    <AdminDashboard>
      <div className='p-6'>
        <h1 className='text-3xl  font-bold mb-6'>Orders</h1>

        <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
          {orders.map((order) => (
            <div
              key={order.id}
              className='bg-white shadow-md rounded-lg p-4 border'>
              <div className='flex flex-col justify-between items-center mb-3'>
                <h2>
                  <span className='font-semibold text-lg'>Order ID</span>:
                  <span> {order.id}</span>
                </h2>
                <h2 className='text-sm text-gray-500'>
                  {order.createdAt?.seconds
                    ? format(new Date(order.createdAt.seconds * 1000), "PPpp")
                    : "N/A"}
                </h2>
              </div>

              <p className='text-gray-700'><span className="text-[15px] font-bold text-black">User Email</span>: {order.email}</p>
              <p className='text-gray-700'><span className="text-[15px] font-bold text-black">User ID</span>: {order.userId}</p>
              <p className='text-gray-700'> <span className="text-[15px] font-bold text-black">Total Amount</span>:
                <span className='font-semibold'>${order.total}</span>
              </p>
              <p className='text-sm text-gray-700 mb-2'>
                 <span className="text-[15px] font-bold text-black">Total Items</span>: {order.items?.length || 0}
              </p>

              {/* Items List */}
              <div className='border-t pt-3 mt-3 flex flex-col justify-between items-center'>
                <h3 className='font-semibold  text-2xl mb-2'>Items</h3>
                <div className='space-y-2 max-h-48 overflow-y-auto'>
                  {order.items?.map((item, index) => (
                    <div key={index} className='flex items-center gap-3'>
                      <img
                        src={item.img}
                        alt={item.title}
                        className='w-14 h-14 object-cover rounded'
                      />
                      <div>
                        <p className='text-sm font-medium'>{item.title}</p>
                        <p className='text-xs text-gray-500'>
                          {item.category} • Size: {item.size} • Qty:{" "}
                          {item.quantity}
                        </p>
                        <p className='text-xs text-gray-600'>${item.price}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {orders.length === 0 && (
          <p className='text-center text-gray-500 mt-10'>No orders found.</p>
        )}
      </div>
    </AdminDashboard>
  );
};

export default Orders;
