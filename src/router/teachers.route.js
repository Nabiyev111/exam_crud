import { Router } from 'express';
import { validate } from '../middleware/validate.js';
import validation from '../validation/teachers.validation.js';
import controller from '../controller/teachers.controller.js';

const router = Router();

router
    .post('/', validate(validation.create), controller.createTeacher)
    .get('/', controller.findAll)
    .get('/:id', controller.findById)
    .patch('/:id', validate(validation.update), controller.updateTeacher)
    .delete('/:id', controller.delete)

export default router;
