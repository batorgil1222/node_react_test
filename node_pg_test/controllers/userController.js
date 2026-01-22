const User = require("../models/User");

exports.createUser = async (req, res) => {
  const { name, age } = req.body;

  if (!name || name.trim() === "") {
    return res.status(400).json({ message: "Name is required" });
  }

  try {
    const user = await User.create({ name, age });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getUsers = async (req, res) => {
  const users = await User.findAll();
  res.json(users);
};

exports.updateUser = async (req, res) => {
  const { id } = req.params;

  const user = await User.findByPk(id);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  await user.update(req.body);
  res.json(user);
};

exports.deleteUser = async (req, res) => {
  const { id } = req.params;

  const user = await User.findByPk(id);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  await user.destroy();
  res.json({ message: "User deleted successfully" });
};

exports.getAverageAge = async (req, res) => {
  const users = await User.findAll();

  if (users.length === 0) {
    return res.json({ averageAge: 0 });
  }

  const total = users.reduce((sum, u) => sum + u.age, 0);
  const averageAge = total / users.length;

  res.json({ 
    averageAge: Number (averageAge.toFixed(1))
  });
};
