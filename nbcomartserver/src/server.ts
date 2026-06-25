// Set the default time zone to UTC
process.env.TZ = 'UTC';
import dotenv from "dotenv";
dotenv.config({override: true});
import app from "./app";
import connectDB from "./config/db";

connectDB();
const PORT = process.env.PORT || 5000;


app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});