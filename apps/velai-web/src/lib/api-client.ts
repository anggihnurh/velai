import { useAuthStore } from './auth-store';
import { refreshStravaToken } from './strava';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';

export async function apiFetch(
  endpoint: string,
  options: RequestInit = {}
): Promise<Response> {
  const token = useAuthStore.getState().accessToken;

  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
    ...(token && { Authorization: `Bearer ${token}` }),
  };

  let response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (response.status === 401) {
    try {
      console.log('Access token expired, refreshing...');
      await refreshStravaToken();

      const newToken = useAuthStore.getState().accessToken;
      response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers: {
          ...headers,
          Authorization: `Bearer ${newToken}`,
        },
      });
    } catch (error) {
      console.error('Token refresh failed:', error);
      
      // Logout user and redirect to auth
      useAuthStore.getState().logout();
      window.location.href = '/auth';
      throw error;
    }
  }

  return response;
}

// Helper for JSON responses
export async function apiJSON<T>(
  endpoint: string,
  options?: RequestInit
): Promise<T> {
  const response = await apiFetch(endpoint, { ...options });

  if (!response.ok) {
    throw new Error(`API Error: ${response.status}`);
  }

  return response.json();
}
