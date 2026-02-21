import { Schema, model } from "mongoose";

const teacherSchema = new Schema(
    {
        fullName: { type: String, required: true, trim: true },
        phone: { type: String, trim: true, unique: true },
        spespecialty: { type: String, trim: true, default: "" }
    },
    { timestamps: true,
        toObject: { virtuals: true },
        toJSON: { virtuals: true }
     }
);
teacherSchema.virtual("Groups", {
    ref: "Group",
    localField: "_id",
    foreignField: "teacher"
})

export default model("Teacher", teacherSchema);
