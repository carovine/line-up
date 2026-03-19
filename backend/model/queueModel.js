import mongoose from "mongoose";
import { v4 as uuidv4 } from "uuid";

const queueSchema = new mongoose.Schema({
  clinicId: { type: String, required: true },
  patientId: { type: String, unique: true, default: uuidv4 },
  number: { type: String, required: true, unique: true },
  position: { type: Number, required: true },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Queue", queueSchema, "Queue");
