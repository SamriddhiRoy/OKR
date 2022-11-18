const API_BASE = 'http://localhost:4000/api';

async function http(method, path, body) {
	const res = await fetch(`${API_BASE}${path}`, {
		method,
		headers: { 'Content-Type': 'application/json' },
		body: body ? JSON.stringify(body) : undefined
	});
	if (!res.ok) {
		const err = await res.json().catch(() => ({}));
		throw new Error(err.error || `Request failed: ${res.status}`);
	}
	if (res.status === 204) return null;
	return res.json();
}

export const api = {
	listGoals: () => http('GET', '/goals'),
	getGoal: (id) => http('GET', `/goals/${id}`),
	createGoal: (payload) => http('POST', '/goals', payload),
	updateGoal: (id, payload) => http('PUT', `/goals/${id}`, payload),
	deleteGoal: (id) => http('DELETE', `/goals/${id}`),
	addKeyResult: (goalId, payload) => http('POST', `/goals/${goalId}/key-results`, payload),
	updateKeyResult: (goalId, krId, payload) => http('PUT', `/goals/${goalId}/key-results/${krId}`, payload),
	deleteKeyResult: (goalId, krId) => http('DELETE', `/goals/${goalId}/key-results/${krId}`)
};


