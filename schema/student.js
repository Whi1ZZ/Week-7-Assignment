import mongoose from "mongoose";

export const userSchema = new mongoose.Schema({
  name: {
    type: String,
    unique: true,
    required: true,
  },
  department: String,
  level: Number
});
