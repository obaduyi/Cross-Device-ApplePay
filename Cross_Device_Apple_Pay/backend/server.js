
import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import { v4 as uuid } from "uuid";
import { validateMerchant } from "./merchant-validation.js";

const app = express();
app.use(cors());
app.use(bodyParser.json());

const sessions = {}; // mapping desktop session → checkout session URL

// Step 1: Desktop requests a session URL for QR code
app.post("/api/create-session", (req, res) => {
  const id = uuid();
  const sessionUrl = `https://yourdomain.com/mobile/checkout.html?sid=${id}`;
  sessions[id] = { created: Date.now() };
  res.json({ sessionUrl });
});

// Step 2: Mobile page requests merchant validation
app.post("/api/validate-merchant", async (req, res) => {
  const { validationURL } = req.body;
  const result = await validateMerchant(validationURL);
  res.json(result);
});

// Step 3: Mobile page sends Apple Pay token for processing
app.post("/api/process-payment", async (req, res) => {
  console.log("Received Apple Pay token:", req.body.token);

  // Send to your PSP (Stripe/Adyen/etc.)
  // For demo, always succeed.
  return res.json({ status: "success" });
});

// Step 4: Desktop polls for payment status
app.get("/api/session-status/:sid", (req, res) => {
  // In real version, link this to DB/payments
  res.json({ paid: false });
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
``
