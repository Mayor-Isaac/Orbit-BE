import mongoose from "mongoose";

const studentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, unique: true },
    age: { type: Number, required: true, min: 0 },
    class: { type: String, required: true, min: 0, default: 1 }
  },
  { timestamps: true },
);

export const Student = mongoose.model("Student", studentSchema);
