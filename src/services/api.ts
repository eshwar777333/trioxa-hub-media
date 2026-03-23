/// <reference types="vite/client" />

const API_BASE = (import.meta.env.VITE_API_BASE || '').replace(/\/+$/, '');

export const apiFetch = (path: string, options?: RequestInit) => {
  const url = `${API_BASE}${path}`;
  return fetch(url, options);
};
