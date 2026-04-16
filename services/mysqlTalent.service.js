const mysql = require('mysql2/promise');
const { talentDB } = require('../env/mysqlConfig');

const dbTalent = mysql.createPool(talentDB);

module.exports = dbTalent;