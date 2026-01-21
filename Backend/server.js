import express from "express";
import cors from "cors";
import dotenv from "dotenv";

const app = express();

const PORT = 4000;

app.use(cors());

//Connect DB

//Middleware
app.use(express.json());

//Routes
app.get("/", (req, res) => {
  res.send("API Working");
});

app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});
