import { Router } from 'express';
import { validate } from '../middleware/validate.js';
import validation from '../validation/payments.validation.js';
import controller from '../controller/payments.controller.js';

const router = Router();

router
    .post('/', validate(validation.create), controller.create)
    .get('/', controller.findAll)
    .get('/:id', controller.findById)
    .patch('/:id', validate(validation.update), controller.update)
    .delete('/:id', controller.delete)

export default router;
