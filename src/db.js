const fs = require('fs');
const path = require('path');
const Database = require('better-sqlite3');

const DB_PATH = path.resolve(__dirname, '..', 'data.db');
const SCHEMA_PATH = path.resolve(__dirname, '..', 'db', 'schema.sql');

const db = new Database(DB_PATH);
db.pragma('foreign_keys = ON');

const schemaSql = fs.readFileSync(SCHEMA_PATH, 'utf8');
db.exec(schemaSql);

module.exports = db;
