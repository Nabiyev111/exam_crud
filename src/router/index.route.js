import { Router } from "express";
import coursesRouter from './courses.route.js';
import groupsRouter from './groups.route.js';
import paymentsRouter from './payments.route.js';
import studentsRouter from './students.route.js';
import teachersRouter from './teachers.route.js';

const router = Router();

router
    .use('/courses', coursesRouter)
    .use('/groups', groupsRouter)
    .use('/payments', paymentsRouter)
    .use('/students', studentsRouter)
    .use('/teachers', teachersRouter)

export default router;