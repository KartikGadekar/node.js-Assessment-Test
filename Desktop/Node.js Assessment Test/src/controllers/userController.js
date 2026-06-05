const userService = require('../services/userService');

function getUsers(req, res) {
  const users = userService.findAll();

  res.status(200).json({
    success: true,
    data: users
  });
}

module.exports = {
  getUsers
};
