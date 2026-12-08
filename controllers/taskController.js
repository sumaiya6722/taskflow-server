import Task from '../models/Task.js';


export const createTask = async (req, res) => {
  try {
    const { title, description, status, priority, dueDate } = req.body;

    if (!title) {
      return res.status(400).json({
        success: false,
        message: 'title is required! bad request',
      })
    }

    const newTask = await Task.create({
      title, description, status, priority, dueDate
    })

    res.status(201).json({
      success: true,
      message: 'task created successfully!',
      task: newTask,
    })
  }
  catch (error) {
    console.log('Error in creating task', error.message);
    res.status(500).json({
      success: false,
      message: 'Failed to create task',
    })
  }
}


export const getAllTasks = async (req, res) => {
  try {
    const allTasks = await Task.find();

    res.status(200).json({
      success: true,
      message: 'All tasks fetched successfully!',
      tasks: allTasks,
    })
  }
  catch (error) {
    console.log('Error in fetching tasks', error.message);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch tasks',
    })
  }
}


export const getTaskById = async (req, res) => {
  try {
    const { id } = req.params;
    const taskById = await Task.findById(id);
    if (!taskById) {
      return res.status(404).json({
        success: false,
        message: 'id not found',
      })
    }

    res.status(200).json({
      success: true,
      message: 'task fetched successfully by id',
      task: taskById,
    })
  }
  catch (error) {
    console.log('Error in fetching task by id', error.message);
    res.status(500).json({
      success: false,
      message: 'failed to fetch task by id',
    })
  }
}



export const updateTaskById = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, status, priority, dueDate } = req.body;

    const updatedTask = await Task.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });

    if (!updatedTask) {
      return res.status(404).json({
        success: false,
        message: 'Task not found',
      })
    }

    res.status(200).json({
      success: true,
      message: 'Task updated successfully!',
      task: updatedTask,
    })
  }
  catch(error){
    console.log('Error in updating task', error.message);
    res.status(500).json({
      success: false,
      message: 'Failed to update task',
    })
  }
}



export const deleteTaskById = async (req,res)=>{
  try{
    const {id} = req.params;
    const deletedTask = await Task.findByIdAndDelete(id);
    
    if(!deletedTask){
      return res.status(404).json({
        success: false,
        message: 'Task not found!',
      })
    }

    res.status(200).json({
      success: true,
      message: 'Task deleted successfully!',
      task: deletedTask,
    })
  }
  catch(error){
    console.log('Error in deleting task', error.message);
    res.status(500).json({
      success: false,
      message: 'Failed to delete task',
    })
  }
}