import mongoose from "mongoose";

const studentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, unique: true },
    age: { type: Number, min: 0 },
    class: { type: String, required: true, trim: true },
  },
  { timestamps: true },
);

export const Student = mongoose.model("Student", studentSchema);
