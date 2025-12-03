import Database from "better-sqlite3";
const db = new Database("./data/database.db");

db.prepare(
  `CREATE TABLE IF NOT EXISTS users(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL
  )`
).run();

db.prepare(
  `CREATE TABLE IF NOT EXISTS events(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    date TEXT NOT NULL,
    location TEXT NOT NULL,
    description TEXT
  )`
).run();

db.prepare(
  `CREATE TABLE IF NOT EXISTS registrations(
    event_id INTEGER NOT NULL,
    user_id INTEGER NOT NULL,
    PRIMARY KEY(event_id, user_id),
    FOREIGN KEY(event_id) REFERENCES events(id) ON DELETE CASCADE,
    FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE
  )`
).run();

export const createUser = (email, password_hash) =>
  db
    .prepare("INSERT INTO users (email,password_hash) VALUES (?, ?)")
    .run(email, password_hash);

export const getUserByEmail = (email) =>
  db.prepare("SELECT * FROM users WHERE email = ?").get(email);

export const createEvent = (name, date, location, description) =>
  db
    .prepare(
      "INSERT INTO events(name,date,location,description) VALUES (?,?,?,?)"
    )
    .run(name, date, location, description);

export const getAllEvents = () => db.prepare("SELECT * FROM events").all();

export const registerUserToEvent = (event_id, user_id) =>
  db
    .prepare("INSERT INTO registrations (event_id, user_id) VALUES (?, ?)")
    .run(event_id, user_id);

export const getUserEvents = (user_id) =>
  db
    .prepare(
      "SELECT e.* FROM events e JOIN registrations r ON e.id = r.event_id WHERE r.user_id = ?"
    )
    .all(user_id);

export const getEventById = (id) => db.prepare("SELECT * FROM events WHERE id=?").get(id)

export const deleteEventById = (id) => db.prepare("DELETE FROM events WHERE id= ?").run(id)

export default db;
