import { useEffect, useState } from "react";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../firebaseConfig";
import { useAuth } from "../Context/AuthContext";

export default function History() {
  const { user } = useAuth();
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    const fetchOrders = async () => {
      if (!user) return;
      const q = query(
        collection(db, "orders"),
        where("userId", "==", user.uid)
      );
      const querySnapshot = await getDocs(q);
      const userOrders = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setOrders(userOrders);
    };

    fetchOrders();
  }, [user]);

  if (!user)
    return (
      <p className='text-center mt-10'>Please login to view your orders.</p>
    );

  return (
    <div className='p-6 flex flex-col items-center'>
      <h2 className='text-3xl uppercase font-bold  mb-4'>Order History</h2>

      {orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        orders.map((order) => (
          <div
            key={order.id}
            className='flex justify-between border-2 border-black/10 p-4 mb-3 rounded-lg shadow-sm w-[70%] '>
            <div>
              <ul className='mt-2 list-disc ml-6'>
                {order?.items?.map((item: any, i: number) => (
                  <li key={i} className='flex items-center gap-4 mb-2'>
                    <img
                      src={item.img}
                      alt={item.title}
                      className='w-16 h-16 object-cover rounded'
                    />
                    <div className="flex flex-col">
                      <div className="flex" ><p className="font-bold">Product Name </p> : {item.title}</div>
                      <div className="flex" ><p className="font-bold">Price</p> : ${item.price}</div>
                      <div className="flex" ><p className="font-bold">Size</p> : {item.size}</div>
                    </div>
<p></p>
                  </li>
                ))}
              </ul>
            </div>
            <div className='flex flex-col justify-between items-center'>
              <p>
                <strong>Date:</strong>{" "}
                {order.createdAt.toDate().toLocaleString()}
              </p>
              <p>
                <strong>Total:</strong> ${order.total}
              </p>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
