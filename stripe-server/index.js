import express from "express";
import Stripe from "stripe";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

app.use(
  cors({
    origin: "http://localhost:5173", // Vite frontend ka URL
    methods: ["POST", "GET"],
    allowedHeaders: ["Content-Type"],
  })
);
app.use(express.json());

// ✅ Create Payment Intent API
app.post("/create-payment-intent", async (req, res) => {
  try {
    const { amount } = req.body;
    console.log("Creating PaymentIntent for amount:", amount);

    const paymentIntent = await stripe.paymentIntents.create({
      amount: amount,
      currency: "usd",
      payment_method_types: ["card"],
    });

    res.send({ clientSecret: paymentIntent.client_secret });
  } catch (err) {
    console.log("Stripe error:", err.message);
    res.status(500).send({ error: err.message });
  }
});
app.listen(4000, () => console.log("🚀 Stripe server running on port 4000"));
