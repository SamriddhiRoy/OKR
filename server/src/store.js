import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { v4 as uuidv4 } from 'uuid';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, '..', 'data');
const DB_PATH = path.join(DATA_DIR, 'db.json');

function ensureDataFile() {
	if (!fs.existsSync(DATA_DIR)) {
		fs.mkdirSync(DATA_DIR, { recursive: true });
	}
	if (!fs.existsSync(DB_PATH)) {
		const initial = { goals: [] };
		fs.writeFileSync(DB_PATH, JSON.stringify(initial, null, 2), 'utf-8');
	}
}

function readDb() {
	ensureDataFile();
	try {
		const raw = fs.readFileSync(DB_PATH, 'utf-8');
		return JSON.parse(raw);
	} catch {
		return { goals: [] };
	}
}

function writeDb(db) {
	ensureDataFile();
	fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2), 'utf-8');
}

export function getGoals() {
	const db = readDb();
	return db.goals ?? [];
}

export function getGoalById(goalId) {
	const db = readDb();
	return (db.goals ?? []).find(g => g.id === goalId) || null;
}

export function createGoal({ title, description, owner }) {
	const db = readDb();
	const now = new Date().toISOString();
	const goal = {
		id: uuidv4(),
		title: String(title || '').trim(),
		description: String(description || '').trim(),
		owner: String(owner || '').trim(),
		createdAt: now,
		updatedAt: now,
		keyResults: []
	};
	db.goals.push(goal);
	writeDb(db);
	return goal;
}

export function updateGoal(goalId, updates) {
	const db = readDb();
	const idx = (db.goals ?? []).findIndex(g => g.id === goalId);
	if (idx === -1) return null;
	const now = new Date().toISOString();
	const current = db.goals[idx];
	const updated = {
		...current,
		title: updates.title !== undefined ? String(updates.title).trim() : current.title,
		description: updates.description !== undefined ? String(updates.description).trim() : current.description,
		owner: updates.owner !== undefined ? String(updates.owner).trim() : current.owner,
		updatedAt: now
	};
	db.goals[idx] = updated;
	writeDb(db);
	return updated;
}

export function deleteGoal(goalId) {
	const db = readDb();
	const before = db.goals.length;
	db.goals = db.goals.filter(g => g.id !== goalId);
	const removed = db.goals.length !== before;
	if (removed) writeDb(db);
	return removed;
}

export function addKeyResult(goalId, { title, metricType = 'number', target = 100, current = 0, unit = '', weight = 1 }) {
	const db = readDb();
	const goal = (db.goals ?? []).find(g => g.id === goalId);
	if (!goal) return null;
	const now = new Date().toISOString();
	const kr = {
		id: uuidv4(),
		title: String(title || '').trim(),
		metricType: metricType === 'percent' ? 'percent' : 'number',
		target: Number(target ?? 0),
		current: Number(current ?? 0),
		unit: String(unit || '').trim(),
		weight: Number(weight ?? 1),
		createdAt: now,
		updatedAt: now
	};
	goal.keyResults = goal.keyResults || [];
	goal.keyResults.push(kr);
	goal.updatedAt = now;
	writeDb(db);
	return kr;
}

export function updateKeyResult(goalId, krId, updates) {
	const db = readDb();
	const goal = (db.goals ?? []).find(g => g.id === goalId);
	if (!goal) return null;
	const idx = (goal.keyResults ?? []).findIndex(kr => kr.id === krId);
	if (idx === -1) return null;
	const now = new Date().toISOString();
	const current = goal.keyResults[idx];
	const updated = {
		...current,
		title: updates.title !== undefined ? String(updates.title).trim() : current.title,
		metricType: updates.metricType !== undefined ? (updates.metricType === 'percent' ? 'percent' : 'number') : current.metricType,
		target: updates.target !== undefined ? Number(updates.target) : current.target,
		current: updates.current !== undefined ? Number(updates.current) : current.current,
		unit: updates.unit !== undefined ? String(updates.unit).trim() : current.unit,
		weight: updates.weight !== undefined ? Number(updates.weight) : current.weight,
		updatedAt: now
	};
	goal.keyResults[idx] = updated;
	goal.updatedAt = now;
	writeDb(db);
	return updated;
}

export function deleteKeyResult(goalId, krId) {
	const db = readDb();
	const goal = (db.goals ?? []).find(g => g.id === goalId);
	if (!goal) return false;
	const before = (goal.keyResults ?? []).length;
	goal.keyResults = (goal.keyResults ?? []).filter(kr => kr.id !== krId);
	const removed = (goal.keyResults ?? []).length !== before;
	if (removed) {
		goal.updatedAt = new Date().toISOString();
		writeDb(db);
	}
	return removed;
}


