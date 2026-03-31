import mongoose from "mongoose";
import { v4 as uuidv4 } from "uuid";
import bcrypt from "bcrypt";

const clinicSchema = new mongoose.Schema({
  clinicId: { type: String, unique: true, default: uuidv4 },
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  qrUrl: { type: String },
  createdAt: { type: Date, default: Date.now },
});


// static signup method for clinic registration

clinicSchema.statics.signup = async function (name, email, password) {
  const existingClinic = await this.findOne({ email });
  if (existingClinic) {
    throw new Error("Clinic with this email already exists");
  }

  //mypassword hashing logic here
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);

  const clinic = await this.create({ name, email, password: hashedPassword });
  return clinic;
};

export default mongoose.model("Clinic", clinicSchema, "Clinic");
