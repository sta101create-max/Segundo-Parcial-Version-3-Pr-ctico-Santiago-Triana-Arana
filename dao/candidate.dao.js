const dbTalent = require('../services/mysqlTalent.service');

const create = async (req, res) => {
  try {
    const { name, email } = req.body;

    if (!name || !email) {
      return res.status(400).json({ error: "Bad Request" });
    }

    const [result] = await dbTalent.query(
      "INSERT INTO candidate (name, email, status) VALUES (?, ?, 'active')",
      [name, email]
    );

    res.status(201).json({
      id_candidate: result.insertId,
      name,
      email,
      status: "active"
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { 
  create
 };