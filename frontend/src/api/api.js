const API_BASE_URL = 'http://localhost:4000';

export const fetchTasks = async () => {
  const res = await fetch(`${API_BASE_URL}/tasks`);
  if (!res.ok) throw new Error('Failed to fetch tasks');
  return res.json();
};

export const createTask = async (title) => {
  const res = await fetch(`${API_BASE_URL}/tasks`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ title }),
  });
  if (!res.ok) throw new Error('Failed to create task');
  return res.json();
};

export const completeTask = async (id) => {
  const res = await fetch(`${API_BASE_URL}/tasks/${id}/complete`, {
    method: 'POST',
  });
  if (!res.ok) throw new Error('Failed to complete task');
  return res.json();
};
