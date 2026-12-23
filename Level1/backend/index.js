import express from "express";
import dotenv from "dotenv";
import { connectdb } from "./configs/db.js";
import productRouter from "./routes/product.route.js";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

app.get('/',(req,res)=>{
    res.send('Hello World')
})

app.use('/product', productRouter);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  connectdb();
})

