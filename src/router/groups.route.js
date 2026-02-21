import { Router } from 'express';
import { validate } from '../middleware/validate.js';
import validation from '../validation/groups.validation.js';
import controller from '../controller/groups.controller.js';

const router = Router();

router
    .post('/', validate(validation.create), controller.createGroup)
    .get('/', controller.findAll)
    .get('/:id', controller.findById)
    .patch('/:id', validate(validation.update), controller.updateGroup)
    .delete('/:id', controller.delete)

export default router;
