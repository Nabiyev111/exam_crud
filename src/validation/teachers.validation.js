import Joi from "joi";

class TeachersValidation {
    create() {
        return Joi.object({
            fullName: Joi.string().required(),
            phone: Joi.string().optional(),
            spespecialty: Joi.string().optional()
        })
    }

    update() {
        return Joi.object({
            fullName: Joi.string().optional(),
            phone: Joi.string().optional(),
            spespecialty: Joi.string().optional()
        })
    }
}

export default new TeachersValidation();
