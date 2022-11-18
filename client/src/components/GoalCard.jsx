import { useState } from 'react';
import ProgressBar from './ProgressBar.jsx';
import NewKRForm from './NewKRForm.jsx';

export default function GoalCard({ goal, onUpdateGoal, onDeleteGoal, onCreateKr, onUpdateKr, onDeleteKr }) {
	const [editing, setEditing] = useState(false);
	const [title, setTitle] = useState(goal.title);
	const [owner, setOwner] = useState(goal.owner || '');
	const [description, setDescription] = useState(goal.description || '');
	const [saving, setSaving] = useState(false);
	const [deleting, setDeleting] = useState(false);

	async function saveEdits() {
		setSaving(true);
		try {
			await onUpdateGoal(goal.id, { title, owner, description });
			setEditing(false);
		} finally {
			setSaving(false);
		}
	}

	async function deleteGoal() {
		if (!confirm('Delete this goal?')) return;
		setDeleting(true);
		try {
			await onDeleteGoal(goal.id);
		} finally {
			setDeleting(false);
		}
	}

	return (
		<div className="card">
			<div className="card__header">
				{editing ? (
					<input className="title-input" value={title} onChange={e => setTitle(e.target.value)} />
				) : (
					<h3>{goal.title}</h3>
				)}
				<div className="card__actions">
					{editing ? (
						<>
							<button className="btn btn--secondary" onClick={() => setEditing(false)} disabled={saving}>Cancel</button>
							<button className="btn" onClick={saveEdits} disabled={saving || !title.trim()}>{saving ? 'Saving…' : 'Save'}</button>
						</>
					) : (
						<>
							<button className="btn btn--secondary" onClick={() => setEditing(true)}>Edit</button>
							<button className="btn btn--danger" onClick={deleteGoal} disabled={deleting}>{deleting ? 'Deleting…' : 'Delete'}</button>
						</>
					)}
				</div>
			</div>
			<div className="meta">
				<div>Owner: {editing ? <input value={owner} onChange={e => setOwner(e.target.value)} placeholder="Owner" /> : (goal.owner || '—')}</div>
				<div className="muted">Updated: {new Date(goal.updatedAt).toLocaleString()}</div>
			</div>
			{editing ? (
				<label className="field">
					<span>Description</span>
					<input value={description} onChange={e => setDescription(e.target.value)} placeholder="Description" />
				</label>
			) : (
				<p className="muted">{goal.description || 'No description'}</p>
			)}
			<ProgressBar value={goal.progress} />

			<div className="kr-list">
				<div className="kr-list__header">
					<h4>Key Results</h4>
				</div>
				{goal.keyResults.length === 0 && <div className="muted">No key results yet.</div>}
				{goal.keyResults.map(kr => (
					<div key={kr.id} className="kr">
						<div className="kr__main">
							<div className="kr__title">{kr.title}</div>
							<div className="kr__metrics">
								{kr.metricType === 'percent' ? (
									<>
										<label className="tiny-label">Current</label>
										<input
											type="number"
											min="0"
											max="100"
											value={kr.current}
											onChange={e => onUpdateKr(goal.id, kr.id, { current: Number(e.target.value) })}
										/>
										<span className="unit">%</span>
									</>
								) : (
									<>
										<label className="tiny-label">Current</label>
										<input
											type="number"
											min="0"
											value={kr.current}
											onChange={e => onUpdateKr(goal.id, kr.id, { current: Number(e.target.value) })}
										/>
										<span className="unit">{kr.unit}</span>
										<span className="sep">/</span>
										<label className="tiny-label">Target</label>
										<input
											type="number"
											min="0"
											value={kr.target}
											onChange={e => onUpdateKr(goal.id, kr.id, { target: Number(e.target.value) })}
										/>
									</>
								)}
							</div>
							<div className="kr__progress">
								<ProgressBar value={kr.progress} />
							</div>
						</div>
						<div className="kr__actions">
							<button className="btn btn--tiny btn--danger" onClick={() => onDeleteKr(goal.id, kr.id)}>Remove</button>
						</div>
					</div>
				))}
			</div>

			<NewKRForm onCreate={(payload) => onCreateKr(goal.id, payload)} />
		</div>
	);
}


