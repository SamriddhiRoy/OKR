export default function ProgressBar({ value }) {
	const v = Math.max(0, Math.min(100, Number.isFinite(value) ? value : 0));
	return (
		<div className="progress">
			<div className="progress__bar" style={{ width: `${v}%` }} />
			<div className="progress__label">{v.toFixed(0)}%</div>
		</div>
	);
}


