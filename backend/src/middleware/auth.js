const jwt = require('jsonwebtoken');

module.exports = function(requiredRoles = []){
  return function(req,res,next){
    const authHeader = req.headers.authorization;
    const token = authHeader && authHeader.split(' ')[1] || req.cookies && req.cookies.token;
    if(!token) return res.status(401).json({ message: 'Unauthorized' });
    try{
      const payload = jwt.verify(token, process.env.JWT_SECRET);
      req.user = { id: payload.id, role: payload.role };
      if(requiredRoles.length && !requiredRoles.includes(payload.role)) return res.status(403).json({ message: 'Forbidden' });
      next();
    }catch(err){ return res.status(401).json({ message: 'Invalid token' }); }
  };
};
