import { Schema, model } from "mongoose";

const paymentSchema = new Schema(
    {
        student: { type: Schema.Types.ObjectId, ref: "Student", required: true },
        amount: { type: Number, required: true, min: 0 },
        date: { type: Date, required: true }
    },
    { timestamps: true }
);


export default model("Payment", paymentSchema);
