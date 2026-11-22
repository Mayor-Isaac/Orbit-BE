import mongoose from "mongoose";

const studentSchema = new mongoose.Schema(
  {
    firstName: { type: String, required: true, trim: true },
    classLevel: { type: String, required: true, trim: true },
    targetExam: { type: String, options: ["waec", "neco", "jamb", "none"] },
    guardianId: { type: mongoose.Schema.Types.ObjectId, ref: "Guardian" },
    guardianConsent: { type: Boolean, required: true, options: [true, false] },
    schoolName: { type: String, trim: true },
    gender: {
      type: String,
      options: ["male", "female", "prefer not to say"],
    },
  },
  { timestamps: true },
);

export const Student = mongoose.model("Student", studentSchema);
