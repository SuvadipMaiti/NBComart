import express from "express";
import cors from "cors";
import morgan from "morgan";
import {
  requestLogger,
  errorLogger,
  initConsoleLogger,
  initGlobalErrorHandlers,
} from "./utils/loggers";
import { errorHandler } from "./middleware/error.middleware";
import authRoutes from "./routes/auth.route";
import userRoutes from "./routes/user.route";
import shopRoutes from "./routes/shop.route";
import productRoutes from "./routes/product.route";
import productReviewRoutes from "./routes/productReview.route";
import productVariantRoutes from "./routes/productVariant.route";
import categoryRoutes from "./routes/category.route";
import sliderRoutes from "./routes/slider.route";
import deliveryLocationRoutes from "./routes/deliveryLocation.route";
import cartRoutes from "./routes/cart.route";
import checkoutRoutes from "./routes/checkout.route";
import orderRoutes from "./routes/order.route";
import chatRoutes from "./routes/chat.route";
import jokeRoutes from "./routes/joke.route";
import jobRoutes from "./routes/job.route";
import sitemapRoutes from "./routes/sitemap.route";
import toolRoutes from "./routes/tool.route";
import notificationRoutes from "./routes/notification.route";
import backupRoutes from "./routes/backup.route";

const app = express();

// CORS
app.use(
  cors({
    origin: ["http://localhost:3000", "https://nbcomart.com"],
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
    credentials: true,
    allowedHeaders:
      'Content-Type, Authorization, Origin, X-Requested-With, Accept',
  })
);

// INIT GLOBAL LOGGING (VERY IMPORTANT)
initConsoleLogger();
initGlobalErrorHandlers();

app.use(requestLogger);
app.use(express.json({ limit: '50mb' }));
app.use(morgan("dev"));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));
app.use("/uploads", express.static("uploads"));


// routes
// user
app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
// seller
app.use("/api/shop", shopRoutes);
app.use("/api/product", productRoutes);
app.use("/api/product-review", productReviewRoutes);
app.use("/api/product-variant", productVariantRoutes);
app.use("/api/category", categoryRoutes);
app.use("/api/slider", sliderRoutes);
app.use("/api/delivery-location", deliveryLocationRoutes);

app.use("/api/cart", cartRoutes);
app.use("/api/checkout", checkoutRoutes);
app.use("/api/order", orderRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/joke", jokeRoutes);
app.use("/api/job", jobRoutes);
app.use("/api/sitemap", sitemapRoutes);
app.use("/api/tool", toolRoutes);
app.use("/api/notification", notificationRoutes);
app.use("/api/backup", backupRoutes);

app.get("/", (req, res) => {
  res.send("API is running...");
});

// GLOBAL ERROR HANDLER (must be last)
app.use(errorHandler);
// ERROR HANDLER (ALWAYS LAST)
app.use(errorLogger);

export default app;