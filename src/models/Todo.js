import mongoose from "mongoose";

const DATE_KEY_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

const todoSchema = new mongoose.Schema(
  {
    text: {
      type: String,
      required: [true, "할 일 내용은 필수입니다."],
      trim: true,
      maxlength: [500, "할 일은 500자 이하여야 합니다."],
    },
    completed: {
      type: Boolean,
      default: false,
    },
    date: {
      type: String,
      required: [true, "날짜는 필수입니다."],
      validate: {
        validator: (value) => DATE_KEY_PATTERN.test(value),
        message: "날짜는 YYYY-MM-DD 형식이어야 합니다.",
      },
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

todoSchema.index({ date: 1, createdAt: -1 });

export default mongoose.model("Todo", todoSchema);
