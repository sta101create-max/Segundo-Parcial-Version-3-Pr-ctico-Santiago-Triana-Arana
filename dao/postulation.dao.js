const dbTalent = require('../services/mysqlTalent.service');
const dbJobs = require('../services/mysqlJob.service');

const create = async (req, res) => {
  try {
    const { candidate_id, offer_id } = req.body;

    if (!candidate_id || !offer_id) {
      return res.status(400).json({ error: "Bad Request" });
    }

    // 1. Verificar candidato activo
    const [candidate] = await dbTalent.query(
      "SELECT * FROM candidate WHERE id_candidate = ? AND status = 'active'",
      [candidate_id]
    );

    if (candidate.length === 0) {
      return res.status(400).json({ error: "Candidate not active or not found" });
    }

    // 2. Evitar duplicados
    const [exists] = await dbJobs.query(
      "SELECT * FROM postulation WHERE id_candidate = ? AND offer_id_offer = ?",
      [candidate_id, offer_id]
    );

    if (exists.length > 0) {
      return res.status(400).json({ error: "Already applied" });
    }

    // 3. Habilidades del candidato
    const [candidateSkills] = await dbTalent.query(
      "SELECT skill_id_skill, level FROM candidate_has_skill WHERE candidate_id_candidate = ?",
      [candidate_id]
    );

    // 4. Habilidades de la oferta
    const [offerSkills] = await dbJobs.query(
      "SELECT id_skill, min_level FROM offer_skill WHERE offer_id_offer = ?",
      [offer_id]
    );

    // 5. Validación
    let valid = false;

    for (let offerSkill of offerSkills) {
      for (let candSkill of candidateSkills) {
        if (
          offerSkill.id_skill == candSkill.skill_id_skill &&
          candSkill.level >= offerSkill.min_level
        ) {
          valid = true;
          break;
        }
      }
      if (valid) break;
    }

    if (!valid) {
      return res.status(400).json({ error: "Skill requirements not met" });
    }

    // 6. Insertar postulación
    const [result] = await dbJobs.query(
      "INSERT INTO postulation (id_candidate, date, status, offer_id_offer) VALUES (?, NOW(), 'pending', ?)",
      [candidate_id, offer_id]
    );

    res.status(201).json({
      id_postulation: result.insertId,
      candidate_id,
      offer_id,
      status: "pending"
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


const getById = async (req, res) => {
  try {
    const id = req.params.id;

    const [rows] = await dbJobs.query(
      "SELECT * FROM postulation WHERE id_postulation = ?",
      [id]
    );

    if (rows.length === 0) return res.json({});

    res.json(rows[0]);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { create, getById };