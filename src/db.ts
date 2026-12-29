import * as SQLite from 'expo-sqlite';
import type { Goal } from './logic';
export const db = SQLite.openDatabaseSync('mylife.db');
db.execSync(`PRAGMA foreign_keys=ON;
CREATE TABLE IF NOT EXISTS goals(id INTEGER PRIMARY KEY, title TEXT NOT NULL, days TEXT NOT NULL, time TEXT NOT NULL, start TEXT NOT NULL, duration INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS completions(goal_id INTEGER REFERENCES goals(id) ON DELETE CASCADE, date TEXT, PRIMARY KEY(goal_id,date));
CREATE TABLE IF NOT EXISTS settings(k TEXT PRIMARY KEY, v TEXT);`);
export const goals = () => db.getAllSync<Goal>('SELECT * FROM goals ORDER BY time');
export const doneDates = (id: number) => new Set(db.getAllSync<{ date: string }>('SELECT date FROM completions WHERE goal_id=?', id).map(r => r.date));
export const toggle = (id: number, date: string, done: boolean) =>
  db.runSync(done ? 'DELETE FROM completions WHERE goal_id=? AND date=?' : 'INSERT OR IGNORE INTO completions VALUES(?,?)', id, date);
export const addGoal = (g: Omit<Goal, 'id'>) =>
  db.runSync('INSERT INTO goals(title,days,time,start,duration) VALUES(?,?,?,?,?)', g.title, g.days, g.time, g.start, g.duration);
export const removeGoal = (id: number) => db.runSync('DELETE FROM goals WHERE id=?', id);
export const getLang = () => db.getFirstSync<{ v: string }>("SELECT v FROM settings WHERE k='lang'")?.v;
export const setLang = (v: string) => db.runSync("INSERT OR REPLACE INTO settings VALUES('lang',?)", v);
