import Joi from "joi";

class StudentsValidation {
    create() {
        return Joi.object({
            fullName: Joi.string().required(),
            phone: Joi.string().optional(),
            age: Joi.number().optional(),
            group: Joi.string().required(),
            createdAt: Joi.date().optional()
        });
    }

    update() {
        return Joi.object({
            fullName: Joi.string().optional(),
            phone: Joi.string().optional(),
            age: Joi.number().optional(),
            group: Joi.string().optional(),
            createdAt: Joi.date().optional()
        });
    }
}

export default new StudentsValidation();
