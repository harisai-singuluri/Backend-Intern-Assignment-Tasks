const Task = require('../models/task');

exports.createTask = async (req,res,next) => {
  try{
    const task = await Task.create({ ...req.body, userId: req.user.id });
    res.status(201).json({ task });
  }catch(err){ next(err); }
};

exports.listTasks = async (req,res,next) => {
  try{
    const where = req.user.role === 'admin' ? {} : { userId: req.user.id };
    const tasks = await Task.find(where).sort({ createdAt: -1 });
    res.json({ tasks });
  }catch(err){ next(err); }
};

exports.getTask = async (req,res,next) => {
  try{
    const task = await Task.findById(req.params.id);
    if(!task) return res.status(404).json({ message: 'Not found' });
    if(req.user.role !== 'admin' && task.userId.toString() !== req.user.id) return res.status(403).json({ message: 'Forbidden' });
    res.json({ task });
  }catch(err){ next(err); }
};

exports.updateTask = async (req,res,next) => {
  try{
    const task = await Task.findById(req.params.id);
    if(!task) return res.status(404).json({ message: 'Not found' });
    if(req.user.role !== 'admin' && task.userId.toString() !== req.user.id) return res.status(403).json({ message: 'Forbidden' });
    Object.assign(task, req.body);
    await task.save();
    res.json({ task });
  }catch(err){ next(err); }
};

exports.deleteTask = async (req,res,next) => {
  try{
    const task = await Task.findById(req.params.id);
    if(!task) return res.status(404).json({ message: 'Not found' });
    if(req.user.role !== 'admin' && task.userId.toString() !== req.user.id) return res.status(403).json({ message: 'Forbidden' });
    await task.remove();
    res.json({ message: 'Deleted' });
  }catch(err){ next(err); }
};
