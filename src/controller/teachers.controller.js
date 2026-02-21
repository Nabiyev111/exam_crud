import Teacher from "../schema/teacher.schema.js";
import { ApiError } from "../utils/ApiError.js";
import { errorRes } from "../utils/error-response.js";
import { successRes } from "../utils/success-response.js";
import { BaseController } from "./base.controller.js";

class TeacherController extends BaseController {
    constructor() {
        super(Teacher, "Groups");
    }

    createTeacher = async (req, res) => {
        try {
            const exists = await Teacher.findOne({ phone: req.body?.phone });
            if (exists) {
                throw new ApiError("Bu telefon raqam allaqachon mavjud", 409);
            }
            const data = await Teacher.create(req.body);
            return successRes(res, data, 201);
        } catch (error) {
            return errorRes(res, error);
        }
    };

    updateTeacher = async (req, res) => {
        try {
            const id = req.params.id;
            await this.checkById(id);
            const { phone } = req.body;
            if (phone) {
                const exists = await Teacher.findOne({ phone });
                if (exists && String(exists._id) !== id) {
                    throw new ApiError("Bu telefon raqam allaqachon mavjud", 409);
                }
            }
            const data = await Teacher.findByIdAndUpdate(id, req.body, { new: true });
            return successRes(res, data);
        } catch (error) {
            return errorRes(res, error);
        }
    };
}

export default new TeacherController();
