import { Router } from 'express';
import { validate } from '../middleware/validate.js';
import validation from '../validation/students.validation.js';
import controller from '../controller/students.controller.js';

const router = Router();

router
    .post('/', validate(validation.create), controller.createStudent)
    .get('/', controller.findAll)
    .get('/:id', controller.findById)
    .patch('/:id', validate(validation.update), controller.updateStudent)
    .delete('/:id', controller.delete)

export default router;
