import Joi from "joi";

class GroupsValidation {
    create() {
        return Joi.object({
            name: Joi.string().required(),
            course: Joi.string().required(),
            teacher: Joi.string().required(),
            startedDate: Joi.date().optional(),
            isActive: Joi.boolean().required()
        })
    }

    update() {
        return Joi.object({
            name: Joi.string().optional(),
            course: Joi.string().optional(),
            teacher: Joi.string().optional(),
            startedDate: Joi.date().optional(),
            isActive: Joi.boolean().optional()
        })
    }
}

export default new GroupsValidation();
