const express = require('express');
const { body, validationResult } = require('express-validator');
const auth = require('../middleware/auth');
const { createTask, listTasks, getTask, updateTask, deleteTask } = require('../controllers/taskController');
const router = express.Router();

router.use(auth());

router.post('/', [ body('title').notEmpty() ], (req,res,next)=>{
  const errors = validationResult(req);
  if(!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  return createTask(req,res,next);
});

router.get('/', listTasks);
router.get('/:id', getTask);
router.put('/:id', [ body('title').optional().notEmpty() ], (req,res,next)=>{ const errors = validationResult(req); if(!errors.isEmpty()) return res.status(400).json({ errors: errors.array() }); return updateTask(req,res,next); });
router.delete('/:id', deleteTask);

module.exports = router;
