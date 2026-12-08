import express from 'express';
import requireAuth from '../middleware/requireAuth.js';
import {createTask, deleteTaskById, getAllTasks, updateTaskById, getTaskById} from '../controllers/taskController.js';


const router = express.Router();

router.post('/', createTask);
router.get('/', getAllTasks);
router.get('/:id',requireAuth, getTaskById);
router.put('/:id',requireAuth, updateTaskById);
router.delete('/:id',requireAuth, deleteTaskById)

export default router;