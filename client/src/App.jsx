import { useEffect, useMemo, useState } from 'react';
import { api } from './api.js';
import NewGoalForm from './components/NewGoalForm.jsx';
import GoalCard from './components/GoalCard.jsx';

export default function App() {
	const [goals, setGoals] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState('');

	async function refresh() {
		setLoading(true);
		setError('');
		try {
			const data = await api.listGoals();
			setGoals(data);
		} catch (e) {
			setError(e.message || 'Failed to load goals');
		} finally {
			setLoading(false);
		}
	}

	useEffect(() => {
		refresh();
	}, []);

	const companyProgress = useMemo(() => {
		if (goals.length === 0) return 0;
		const sum = goals.reduce((acc, g) => acc + (Number(g.progress) || 0), 0);
		return Math.round(sum / goals.length);
	}, [goals]);

	async function createGoal(payload) {
		await api.createGoal(payload);
		await refresh();
	}

	async function updateGoal(id, updates) {
		await api.updateGoal(id, updates);
		await refresh();
	}

	async function deleteGoal(id) {
		await api.deleteGoal(id);
		await refresh();
	}

	async function createKr(goalId, payload) {
		await api.addKeyResult(goalId, payload);
		await refresh();
	}

	async function updateKr(goalId, krId, updates) {
		await api.updateKeyResult(goalId, krId, updates);
		await refresh();
	}

	async function deleteKr(goalId, krId) {
		await api.deleteKeyResult(goalId, krId);
		await refresh();
	}

	return (
		<div className="container">
			<header className="header">
				<div className="brand">
					<div className="logo">OKR</div>
					<h1>Mini OKR Tracker</h1>
				</div>
				<div className="company-progress">
					<span className="label">Company Progress</span>
					<div className="company-progress__bar">
						<div className="company-progress__fill" style={{ width: `${companyProgress}%` }} />
						<div className="company-progress__value">{companyProgress}%</div>
					</div>
				</div>
			</header>

			<NewGoalForm onCreate={createGoal} />

			{loading && <div className="muted">Loading…</div>}
			{error && <div className="error">{error}</div>}

			<div className="goals">
				{goals.map(goal => (
					<GoalCard
						key={goal.id}
						goal={goal}
						onUpdateGoal={updateGoal}
						onDeleteGoal={deleteGoal}
						onCreateKr={createKr}
						onUpdateKr={updateKr}
						onDeleteKr={deleteKr}
					/>
				))}
			</div>
		</div>
	);
}


