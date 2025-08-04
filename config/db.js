const mysql = require("mysql2/promise");

const mySqlPool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "8445288988Bt@",
  database: "students_db",
});

module.exports = mySqlPool;
