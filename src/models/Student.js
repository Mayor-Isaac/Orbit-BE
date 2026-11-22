import mongoose from "mongoose";

const studentSchema = new mongoose.Schema(
  {
    firstName: { type: String, required: true, trim: true },
    classLevel: { type: String, required: true, trim: true },
    targetExam: { type: String, options: ["waec", "neco", "jamb", "none"] },
    guardianConsent: { type: Boolean, required: true, options: [true, false] },
    schoolName: { type: String, trim: true },
    gender: {
      type: String,
      options: ["parent", "guardian", "teacher"],
    },
  },
  { timestamps: true },
);

export const Student = mongoose.model("Student", studentSchema);
