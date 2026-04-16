const mysql = require('mysql2/promise');
const { jobDB } = require('../env/mysqlConfig');

const dbJobs = mysql.createPool(jobDB);

module.exports = dbJobs;