import Payment from "../schema/payment.schema.js";
import { BaseController } from "./base.controller.js";

class PaymentController extends BaseController {
    constructor() {
        super(Payment, [{ path: "student", populate: { path: "group", populate: "course" } }]);
    }
}

export default new PaymentController();
