import { useState } from 'react';

export default function NewGoalForm({ onCreate }) {
	const [title, setTitle] = useState('');
	const [description, setDescription] = useState('');
	const [owner, setOwner] = useState('');
	const [submitting, setSubmitting] = useState(false);

	async function handleSubmit(e) {
		e.preventDefault();
		if (!title.trim()) return;
		setSubmitting(true);
		try {
			await onCreate({ title, description, owner });
			setTitle('');
			setDescription('');
			setOwner('');
		} finally {
			setSubmitting(false);
		}
	}

	return (
		<form className="card new-goal" onSubmit={handleSubmit}>
			<h3>Create Goal</h3>
			<div className="grid grid--3">
				<label className="field">
					<span>Title</span>
					<input value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g., Increase ARR" required />
				</label>
				<label className="field">
					<span>Owner</span>
					<input value={owner} onChange={e => setOwner(e.target.value)} placeholder="e.g., CEO" />
				</label>
				<label className="field field--wide">
					<span>Description</span>
					<input value={description} onChange={e => setDescription(e.target.value)} placeholder="Short description (optional)" />
				</label>
			</div>
			<div className="actions">
				<button className="btn" disabled={submitting || !title.trim()}>{submitting ? 'Creating…' : 'Add Goal'}</button>
			</div>
		</form>
	);
}


