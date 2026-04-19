const mysql = require('mysql2/promise');
const config = require('../env/mysqlConfig');

const db = mysql.createPool(config);

module.exports = db;

