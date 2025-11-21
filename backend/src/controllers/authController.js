const User = require('../models/user');
const jwt = require('jsonwebtoken');

function signToken(user){
  return jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '1h' });
}

exports.register = async (req,res,next) => {
  try{
    const { name, email, password } = req.body;
    const existing = await User.findOne({ email });
    if(existing) return res.status(409).json({ message: 'Email already in use' });
    const user = await User.create({ name, email, password });
    const token = signToken(user);
    res.cookie('token', token, { httpOnly: true, secure: process.env.NODE_ENV === 'production' });
    return res.status(201).json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
  }catch(err){ next(err); }
};

exports.login = async (req,res,next) => {
  try{
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if(!user) return res.status(401).json({ message: 'Invalid credentials' });
    const valid = await user.validatePassword(password);
    if(!valid) return res.status(401).json({ message: 'Invalid credentials' });
    const token = signToken(user);
    res.cookie('token', token, { httpOnly: true, secure: process.env.NODE_ENV === 'production' });
    return res.json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
  }catch(err){ next(err); }
};

exports.me = async (req,res,next) => {
  try{
    const user = await User.findById(req.user.id).select('id name email role');
    res.json({ user });
  }catch(err){ next(err); }
};
