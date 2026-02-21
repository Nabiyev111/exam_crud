import Student from "../schema/student.schema.js";
import { ApiError } from "../utils/ApiError.js";
import { errorRes } from "../utils/error-response.js";
import { successRes } from "../utils/success-response.js";
import { BaseController } from "./base.controller.js";

class StudentController extends BaseController {
    constructor() {

        super(Student, "Payments");
    }

    createStudent = async (req, res) => {
        try {
            const exists = await Student.findOne({ phone: req.body?.phone });
            if (exists) {
                throw new ApiError("Bu telefon raqam allaqachon mavjud", 409);
            }
            const data = await Student.create(req.body);
            return successRes(res, data, 201);
        } catch (error) {
            return errorRes(res, error);
        }
    };

    updateStudent = async (req, res) => {
        try {
            const id = req.params.id;
            await this.checkById(id);
            const { phone } = req.body;
            if (phone) {
                const exists = await Student.findOne({ phone });
                if (exists && String(exists._id) !== id) {
                    throw new ApiError("Bu telefon raqam allaqachon mavjud", 409);
                }
            }
            const data = await Student.findByIdAndUpdate(id, req.body, { new: true });
            return successRes(res, data);
        } catch (error) {
            return errorRes(res, error);
        }
    };
}

export default new StudentController();
