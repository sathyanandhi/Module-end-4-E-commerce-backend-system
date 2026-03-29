const express=require("express");
const connectDB = require("./config/dbConnection");
const userroute=require("./routes/authenticationRoutes")
const userprofile=require("./routes/userProfileRoutes")
const productroute=require("./routes/productRoutes")
const orderroute=require("./routes/orderRoutes")


const app=express();
app.use(express.json());
require("dotenv").config();
port=process.env.PORT;
connectDB();
app.use("/ecomusers",userroute)
app.use("/ecomprofile",userprofile)
app.use("/products",productroute)
app.use("/orders",orderroute)

// app.use('/',authentication)
app.listen(port,()=>console.log("server is running in ",port));



