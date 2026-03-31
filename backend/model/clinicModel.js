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
  if (!name || !email || !password) {
    throw new Error("All fields must be filled");
  }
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

// static login method for clinic authentication
clinicSchema.statics.login = async function (email, password) {
  if (!email || !password) {
    throw new Error("All fields must be filled");
  }
  const clinic = await this.findOne({ email });
  if (!clinic) {
    throw new Error("Clinic not found");
  }

  const isMatch = await bcrypt.compare(password, clinic.password);
  if (!isMatch) {
    throw new Error("Wrong password");
  }

  return clinic;
};

export default mongoose.model("Clinic", clinicSchema, "Clinic");
