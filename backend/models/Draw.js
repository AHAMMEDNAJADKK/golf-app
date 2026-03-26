import mongoose from "mongoose";

const drawSchema = new mongoose.Schema({
  drawNumbers: [Number],

  results: [
    {
      userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
      },
      matchCount: Number,
      prizeType: String
    }
  ],

  isPublished: {
    type: Boolean,
    default: false
  }

}, { timestamps: true });

export default mongoose.model("Draw", drawSchema);