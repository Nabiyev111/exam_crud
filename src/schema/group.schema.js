import { Schema, model } from "mongoose";

const groupSchema = new Schema(
    {
        name: { type: String, required: true, trim: true, unique: true },
        course: { type: Schema.Types.ObjectId, ref: "Course", required: true },
        teacher: { type: Schema.Types.ObjectId, ref: "Teacher", required: true },
        startedDate: { type: Date },
        isActive: { type: Boolean, required: true }
    },
    { timestamps: true,
        toObject: { virtuals: true },
        toJSON: { virtuals: true }
     }
);
groupSchema.virtual("students", {
    ref: "Student",
    localField: "_id",
    foreignField: "group"
})

export default model("Group", groupSchema);
