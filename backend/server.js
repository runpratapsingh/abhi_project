import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import authRouter from "./routes/auth/authRoute.js";
import adminProductsRouter from "./routes/admin/productsRoute.js";
import shopRouter from "./routes/shop/productRoute.js";
import shopCartRouter from "./routes/shop/cartRoutes.js";
import shopAddressRouter from "./routes/shop/addressRoute.js";
import shopOrderRouter from "./routes/shop/orderRoute.js";
import adminOrderRouter from "./routes/admin/orderRoute.js";
import shopSearchRouter from "./routes/shop/searchRoutes.js";
import shopReviewRouter from "./routes/shop/reviewRoutes.js";
import featureRouter from "./routes/comman/featuresRoute.js";
import { Product } from "./models/productsModel.js";
import { Feature } from "./models/feturesModel.js";

dotenv.config();

const app = express();

app.use(express.json());
app.use(cookieParser());
// app.use(express.urlencoded({extends:true}))
app.use(
  cors({
    origin: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: [
      "Content-Type",
      "Authorization",
      "Cache-Control",
      "Expires",
      "Pragma",
    ],
    credentials: true,
  }),
);

const features = [
  {
    image: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da",
  },
  {
    image: "https://images.unsplash.com/photo-1607083206968-13611e3d76db",
  },
  {
    image: "https://images.unsplash.com/photo-1556740749-887f6717d7e4",
  },
  {
    image: "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a",
  },
  {
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b",
  },
];

const seedFeatures = async () => {
  const count = await Feature.countDocuments();

  if (count === 0) {
    await Feature.insertMany(features);
    console.log("Feature banners inserted");
  }
};

//db connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Mongo db Connected");
    seedFeatures();
  })
  .catch((err) => {
    console.log("Error in mongo db connection : " + err);
  });

//routes
app.use("/api/auth", authRouter);
app.use("/api/admin/products", adminProductsRouter);
app.use("/api/admin/order", adminOrderRouter);

app.use("/api/shop/products", shopRouter);
app.use("/api/shop/cart", shopCartRouter);
app.use("/api/shop/address", shopAddressRouter);
app.use("/api/shop/order", shopOrderRouter);
app.use("/api/shop/search", shopSearchRouter);
app.use("/api/shop/review", shopReviewRouter);
app.use("/api/comman/feature", featureRouter);

app.listen(process.env.PORT, () =>
  console.log(`server is running on port ${process.env.PORT}`),
);
