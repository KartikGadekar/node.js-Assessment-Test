const authService = require('../services/authService');

function isBlank(value) {
  return typeof value !== 'string' || value.trim() === '';
}

function login(req, res) {
  const { email, password } = req.body;

  if (isBlank(email)) {
    return res.status(400).json({
      message: 'Email is required'
    });
  }

  if (isBlank(password)) {
    return res.status(400).json({
      message: 'Password is required'
    });
  }

  const token = authService.login(email, password);

  if (!token) {
    return res.status(401).json({
      message: 'Invalid email or password'
    });
  }

  return res.status(200).json({
    message: 'Login Successfully',
    token
  });
}

function logout(req, res) {
  res.status(200).json({
    message: 'Logout Successfully'
  });
}

module.exports = {
  login,
  logout
};
