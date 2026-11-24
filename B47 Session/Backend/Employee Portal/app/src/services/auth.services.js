const BASE_URL = "http://localhost:4000/api/user"

/**
 * Helper to handle fetch responses and extract backend error messages
 */
async function handleResponse(response) {
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || data.error || `Request failed with status ${response.status}`);
  }

  return data;
}

/**
 * POST /create-account
 */
export async function createAccount(userData) {
  const response = await fetch(`${BASE_URL}/create-account`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(userData),
  });

  return handleResponse(response);
}

/**
 * POST /login
 */
export async function loginUser(credentials) {
  const response = await fetch(`${BASE_URL}/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    // credentials: 'include', // Uncomment if your backend sets httpOnly auth cookies
    body: JSON.stringify(credentials),
  });

  return handleResponse(response);
}