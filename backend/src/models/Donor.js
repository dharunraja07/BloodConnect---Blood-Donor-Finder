import mongoose from "mongoose";

const donorSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  age: { type: Number, required: true, min: 18 },
  gender: { type: String, required: true },
  bloodGroup: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String, default: "" },
  city: { type: String, required: true },
  available: { type: Boolean, default: true }
}, { timestamps: true });

const Donor = mongoose.model("Donor", donorSchema, "donors");
export default Donor;
