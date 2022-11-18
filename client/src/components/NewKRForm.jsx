import { useState } from 'react';

export default function NewKRForm({ onCreate }) {
	const [title, setTitle] = useState('');
	const [metricType, setMetricType] = useState('number');
	const [target, setTarget] = useState(100);
	const [unit, setUnit] = useState('');
	const [weight, setWeight] = useState(1);
	const [submitting, setSubmitting] = useState(false);

	async function handleSubmit(e) {
		e.preventDefault();
		if (!title.trim()) return;
		setSubmitting(true);
		try {
			const payload = {
				title,
				metricType,
				target: metricType === 'percent' ? 100 : Number(target),
				current: 0,
				unit,
				weight: Number(weight)
			};
			await onCreate(payload);
			setTitle('');
			setMetricType('number');
			setTarget(100);
			setUnit('');
			setWeight(1);
		} finally {
			setSubmitting(false);
		}
	}

	return (
		<form className="kr-form" onSubmit={handleSubmit}>
			<div className="grid grid--4">
				<label className="field field--wide">
					<span>Key Result</span>
					<input value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g., Reach $2M new ARR" required />
				</label>
				<label className="field">
					<span>Metric</span>
					<select value={metricType} onChange={e => setMetricType(e.target.value)}>
						<option value="number">Number</option>
						<option value="percent">Percent</option>
					</select>
				</label>
				{metricType === 'number' && (
					<label className="field">
						<span>Target</span>
						<input type="number" value={target} onChange={e => setTarget(e.target.value)} />
					</label>
				)}
				<label className="field">
					<span>Unit</span>
					<input value={unit} onChange={e => setUnit(e.target.value)} placeholder="e.g., $ or users" />
				</label>
				<label className="field">
					<span>Weight</span>
					<input type="number" min="0" step="0.1" value={weight} onChange={e => setWeight(e.target.value)} />
				</label>
				<div className="actions actions--right">
					<button className="btn btn--secondary" disabled={submitting || !title.trim()}>
						{submitting ? 'Adding…' : 'Add KR'}
					</button>
				</div>
			</div>
		</form>
	);
}


