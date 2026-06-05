const jwt = require('jsonwebtoken');
const { jwtSecret } = require('../config/env');

const adminUser = {
  id: 1,
  email: 'admin@example.com',
  password: 'password123',
  role: 'admin'
};

function login(email, password) {
  const isValidUser = email === adminUser.email && password === adminUser.password;

  if (!isValidUser) {
    return null;
  }

  return jwt.sign(
    {
      id: adminUser.id,
      email: adminUser.email,
      role: adminUser.role
    },
    jwtSecret,
    { expiresIn: '1h' }
  );
}

module.exports = {
  login
};
