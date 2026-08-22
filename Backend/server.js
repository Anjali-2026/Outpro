const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const authRoutes = require("./routes/auth");
require("dotenv").config();

const app = express();

app.use(cors(app.use(cors({
  origin: "https://outpro-eta.vercel.app",
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));));
app.use(express.json());
app.use("/api/auth", authRoutes);


app.get("/", (req, res) => {
  res.send("Outpro Backend is running!");
});

const PORT = process.env.PORT || 5000;

mongoose
.connect(process.env.MONGO_URI)
.then(()=>{
  console.log("MongoDB connected successfully");
})
.catch((error)=>{
  console.log("MongoDB connection error:", error.message);
});


app.listen(PORT, "0.0.0.0" , ()=> {
  console.log(`Server running on port ${PORT}`);
});