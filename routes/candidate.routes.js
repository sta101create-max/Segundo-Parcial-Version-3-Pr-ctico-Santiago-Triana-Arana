const express = require("express");
const router = express.Router();
const candidateDao = require("../dao/candidate.dao");

router.post('/', candidateDao.create);

module.exports = router;