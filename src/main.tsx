import React from "react";
// import { createRoot } from 'react-dom/client'
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { CartProvider } from "./Context/CartContext.tsx";
import { AuthProvider } from "./Context/AuthContext.tsx";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";

const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement
);
const stripePromise = loadStripe(
  "pk_test_51SHvA7JfOjMBgPIBvFLTckKbfn0hZqf2jyk95SqC3zqwKGknTs10nTJXmZecOcYVvjLxqqMW1tN712GmrT3YRC4s00CDYzMaOE"
);

root.render(
  <React.StrictMode>
    <AuthProvider>
      <CartProvider>
        <Elements stripe={stripePromise}>
          <App />
        </Elements>
      </CartProvider>
    </AuthProvider>
  </React.StrictMode>
);
