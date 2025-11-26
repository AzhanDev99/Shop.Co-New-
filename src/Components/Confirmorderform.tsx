// gpt code 
import { useState } from "react";
import { useCart } from "../Context/CartContext";
import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import toast from "react-hot-toast";

type OrderFormProps = {
  onClose: () => void;
  handlePlaceOrder: () => void;
   totalAmount: number;
};

function OrderForm({ onClose, handlePlaceOrder,totalAmount }: OrderFormProps) {
  const { confirmOrder } = useCart();
  const stripe = useStripe();
  const elements = useElements();

  const [formData, setFormData] = useState({
    name: "",
    number: "",
    address: "",
    city: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 💳 Stripe + Order handling
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setLoading(true);

    try {
      // 🔹 1. Call Stripe server to create a payment intent
      const res = await fetch("http://localhost:4000/create-payment-intent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: Math.round(totalAmount * 100) }), // $10 → 1000 cents
      });

      const data = await res.json();
      const clientSecret = data.clientSecret;
      const cardElement = elements.getElement(CardElement);

      if (!cardElement) return;

      // 🔹 2. Confirm card payment
      const result = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: cardElement,
          billing_details: {
            name: formData.name,
          },
        },
      });

      if (result.error) {
        toast.error(result.error.message || "Payment failed");
      } else if (result.paymentIntent?.status === "succeeded") {
        // ✅ 3. Payment Success → Save order in Firebase or local context
        confirmOrder();
        handlePlaceOrder();
        console.log("Order Data:", formData);
        onClose();
      }
    } catch (err) {
      toast.error("Something went wrong");
      console.error(err);
    }

    setLoading(false);
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white p-6 rounded shadow-lg w-full max-w-md">
        <h2 className="text-xl font-bold mb-4">Confirm Your Order</h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            className="border p-2 rounded"
            required
          />
          <input
            type="text"
            name="number"
            placeholder="Phone Number"
            value={formData.number}
            onChange={handleChange}
            className="border p-2 rounded"
            required
          />
          <textarea
            name="address"
            placeholder="House Address"
            value={formData.address}
            onChange={handleChange}
            className="border p-2 rounded"
            required
          />
          <input
            type="text"
            name="city"
            placeholder="City"
            value={formData.city}
            onChange={handleChange}
            className="border p-2 rounded"
            required
          />

          {/* 💳 Stripe Card Input */}
          <div className="border p-3 rounded mb-3">
            <CardElement />
          </div>

          <div className="flex justify-between mt-4">
            <button
              type="button"
              onClick={onClose}
              className="bg-black font-bold text-white px-4 py-2 rounded hover:bg-red-800 transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading || !stripe}
              className="bg-white text-black font-bold border-2 border-black px-4 py-2 rounded hover:bg-black hover:text-white transition-all active:bg-gray-400 active:text-black"
            >
              {loading ? "Processing..." : `Pay $${totalAmount.toFixed(2)}`}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default OrderForm;
