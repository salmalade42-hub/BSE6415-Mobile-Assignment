import { getToken } from "./session";

export const API_URL = "http://192.168.8.9:3000/api/notes";

async function authFetch(url, options = {}) {
  const token = await getToken();
  return fetch(url, {
    ...options,
    headers: {
      ...options.headers,
      Authorization: "Bearer " + token,
    },
  });
}

export async function getNotes() {
  const res = await authFetch(API_URL);
  if (!res.ok) throw new Error("Failed to load notes");
  return res.json();
}

export async function createNote(text) {
  const res = await authFetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
  });
  if (!res.ok) throw new Error("Failed to create note");
  return res.json();
}

export async function deleteNote(id) {
  const res = await authFetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Failed to delete note");
}