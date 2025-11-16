const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const orders = []; // store order data here

app.get('/', (req, res) => {
  res.send("Pizza GT backend is running!");
});

app.post('/order', (req, res) => {
  const { name, email, product } = req.body;

  if (!name || !email || !product) {
    return res.status(400).json({ error: "Missing information" });
  }

  const order = {
    name,
    email,
    product,
    time: new Date().toISOString()
  };

  orders.push(order);
  console.log("🧾 New order received:", order);

  res.json({ message: "Order received successfully!" });
});

app.listen(3000, () => {
  console.log("🚀 Pizza GT backend is running on http://localhost:3000");
});
