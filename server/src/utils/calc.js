export function clamp(value, min, max) {
	if (Number.isNaN(value)) return 0;
	return Math.max(min, Math.min(max, value));
}

export function computeKrProgress(keyResult) {
	const metricType = keyResult.metricType || 'number';
	if (metricType === 'percent') {
		const current = Number(keyResult.current ?? 0);
		return clamp(current, 0, 100);
	}
	const target = Number(keyResult.target ?? 0);
	const current = Number(keyResult.current ?? 0);
	if (target <= 0) return 0;
	return clamp((current / target) * 100, 0, 100);
}

export function computeGoalProgress(goal) {
	const keyResults = Array.isArray(goal.keyResults) ? goal.keyResults : [];
	if (keyResults.length === 0) return 0;
	let weightedSum = 0;
	let totalWeight = 0;
	for (const kr of keyResults) {
		const weight = Number(kr.weight ?? 1);
		const krProgress = computeKrProgress(kr);
		weightedSum += krProgress * weight;
		totalWeight += weight;
	}
	if (totalWeight <= 0) return 0;
	return clamp(weightedSum / totalWeight, 0, 100);
}


