import { Router } from 'express';
import { validate } from '../middleware/validate.js';
import validation from '../validation/course.validation.js';
import controller from '../controller/courses.controller.js';

const router = Router();

router
    .post('/', validate(validation.create), controller.createCourse)
    .get('/', controller.findAll)
    .get('/:id', controller.findById)
    .patch('/:id', validate(validation.update), controller.updateCourse)
    .delete('/:id', controller.delete)

export default router;
