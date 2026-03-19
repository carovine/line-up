import mongoose from "mongoose";
import { v4 as uuidv4 } from "uuid";

const clinicSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  clinicId: { type: String, unique: true, default: uuidv4 },
  qrUrl: { type: String },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Clinic", clinicSchema,"Clinic");
