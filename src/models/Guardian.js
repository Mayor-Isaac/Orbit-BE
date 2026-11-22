import mongoose from "mongoose";

const guardianSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true },
    password: { type: String, required: true, trim: true },
    relationshipToStudent: {
      type: String,
      required: true,
      options: ["parent", "guardian", "teacher"],
    },
    email: { type: String, trim: true, unique: true },
  },
  { timestamps: true },
);

export const Guardian = mongoose.model("Guardian", guardianSchema);
