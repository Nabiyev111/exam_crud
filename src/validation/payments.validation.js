import Joi from "joi";

class PaymentsValidation {
    create() {
        return Joi.object({
            student: Joi.string().required(),
            amount: Joi.number().required(),
            date: Joi.date().required()
        })
    }

    update() {
        return Joi.object({
            student: Joi.string().optional(),
            amount: Joi.number().optional(),
            date: Joi.date().optional()
        })
    }
}

export default new PaymentsValidation();
