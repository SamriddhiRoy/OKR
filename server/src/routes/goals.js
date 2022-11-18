import { Router } from 'express';
import {
	getGoals,
	getGoalById,
	createGoal,
	updateGoal,
	deleteGoal,
	addKeyResult,
	updateKeyResult,
	deleteKeyResult
} from '../store.js';
import { computeGoalProgress, computeKrProgress } from '../utils/calc.js';

const router = Router();

function withComputed(goal) {
	const keyResults = (goal.keyResults ?? []).map(kr => ({
		...kr,
		progress: computeKrProgress(kr)
	}));
	return {
		...goal,
		keyResults,
		progress: computeGoalProgress({ ...goal, keyResults })
	};
}

router.get('/', (_req, res) => {
	const goals = getGoals().map(withComputed);
	res.json(goals);
});

router.get('/:id', (req, res) => {
	const goal = getGoalById(req.params.id);
	if (!goal) return res.status(404).json({ error: 'Goal not found' });
	return res.json(withComputed(goal));
});

router.post('/', (req, res) => {
	const { title, description, owner } = req.body || {};
	if (!title) return res.status(400).json({ error: 'Title is required' });
	const goal = createGoal({ title, description, owner });
	return res.status(201).json(withComputed(goal));
});

router.put('/:id', (req, res) => {
	const updated = updateGoal(req.params.id, req.body || {});
	if (!updated) return res.status(404).json({ error: 'Goal not found' });
	return res.json(withComputed(updated));
});

router.delete('/:id', (req, res) => {
	const ok = deleteGoal(req.params.id);
	if (!ok) return res.status(404).json({ error: 'Goal not found' });
	return res.status(204).send();
});

router.post('/:id/key-results', (req, res) => {
	const payload = req.body || {};
	if (!payload.title) return res.status(400).json({ error: 'Title is required' });
	const kr = addKeyResult(req.params.id, payload);
	if (!kr) return res.status(404).json({ error: 'Goal not found' });
	return res.status(201).json({ ...kr, progress: computeKrProgress(kr) });
});

router.put('/:id/key-results/:krId', (req, res) => {
	const kr = updateKeyResult(req.params.id, req.params.krId, req.body || {});
	if (!kr) return res.status(404).json({ error: 'Goal or Key Result not found' });
	return res.json({ ...kr, progress: computeKrProgress(kr) });
});

router.delete('/:id/key-results/:krId', (req, res) => {
	const ok = deleteKeyResult(req.params.id, req.params.krId);
	if (!ok) return res.status(404).json({ error: 'Goal or Key Result not found' });
	return res.status(204).send();
});

export default router;


