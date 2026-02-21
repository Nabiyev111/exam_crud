import Group from "../schema/group.schema.js";
import { ApiError } from "../utils/ApiError.js";
import { errorRes } from "../utils/error-response.js";
import { successRes } from "../utils/success-response.js";
import { BaseController } from "./base.controller.js";

class GroupController extends BaseController {
    constructor() {
        super(Group, "students");
    }

    createGroup = async (req, res) => {
        try {
            const exists = await Group.findOne({ name: req.body?.name });
            if (exists) {
                throw new ApiError("Bu nomdagi guruh allaqachon mavjud", 409);
            }
            const data = await Group.create(req.body);
            return successRes(res, data, 201);
        } catch (error) {
            return errorRes(res, error);
        }
    };

    updateGroup = async (req, res) => {
        try {
            const id = req.params.id;
            await this.checkById(id);
            const { name } = req.body;
            if (name) {
                const exists = await Group.findOne({ name });
                if (exists && String(exists._id) !== id) {
                    throw new ApiError("Bu nomdagi guruh allaqachon mavjud", 409);
                }
            }
            const data = await Group.findByIdAndUpdate(id, req.body, { new: true });
            return successRes(res, data);
        } catch (error) {
            return errorRes(res, error);
        }
    };
}

export default new GroupController();
