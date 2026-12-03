import mongoose from "mongoose";

const bloodRequestSchema = new mongoose.Schema({
  trackingId: { type: String, required: true, unique: true },
  patientName: { type: String, required: true, trim: true },
  bloodGroup: { type: String, required: true },
  units: { type: Number, required: true, min: 1 },
  hospital: { type: String, required: true },
  city: { type: String, required: true },
  contactName: { type: String, required: true },
  contactPhone: { type: String, required: true },
  requiredDate: { type: Date, required: true },
  status: { type: String, default: "Pending" },
  details: { type: String, default: "" }
}, { timestamps: true });

const BloodRequest = mongoose.model("BloodRequest", bloodRequestSchema, "bloodrequests");
export default BloodRequest;
