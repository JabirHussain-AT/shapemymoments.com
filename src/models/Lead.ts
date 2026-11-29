import mongoose, { Schema, models, model } from "mongoose";

export interface ILead {
  _id: mongoose.Types.ObjectId;
  name: string;
  phone: string;
  email?: string;
  location?: string;
  eventType?: string;
  message?: string;
  source: "landing" | "quick-enquiry" | "whatsapp" | "other";
  status: "NEW" | "CONTACTED" | "CONVERTED" | "CLOSED";
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const LeadSchema = new Schema<ILead>(
  {
    name: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String, lowercase: true },
    location: String,
    eventType: String,
    message: String,
    source: {
      type: String,
      enum: ["landing", "quick-enquiry", "whatsapp", "other"],
      default: "other",
      index: true,
    },
    status: {
      type: String,
      enum: ["NEW", "CONTACTED", "CONVERTED", "CLOSED"],
      default: "NEW",
      index: true,
    },
    notes: String,
  },
  { timestamps: true }
);

export const Lead = models.Lead || model<ILead>("Lead", LeadSchema);
