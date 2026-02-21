import { Schema, model } from "mongoose";

const courseSchema = new Schema(
    {
        title: { type: String, required: true, trim: true, unique: true },
        price: { type: Number, required: true, min: 0 },
        duration: { type: Number }
    },
    {
        timestamps: true,
        toObject: { virtuals: true },
        toJSON: { virtuals: true }
    }
);

courseSchema.virtual("Groups", {
    ref: "Group",
    localField: "_id",
    foreignField: "course"
})


export default model("Course", courseSchema);
