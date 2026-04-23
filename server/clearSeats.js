import mongoose from "mongoose";
import Show from "./models/Show.js";
import dotenv from "dotenv";

dotenv.config();

const clearSeats = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to DB...");

    const result = await Show.updateMany({}, { $set: { occupiedSeats: {} } });
    console.log(`Cleared occupied seats for ${result.modifiedCount} shows.`);

    process.exit();
  } catch (error) {
    console.error("Error:", error);
    process.exit(1);
  }
};

clearSeats();
