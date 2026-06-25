import { getToken, clearSession } from './auth.js';

const BASE = 'http://127.0.0.1:3000/api';


async function request(path, { method='GET', body } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${BASE}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined
  });

  if (res.status === 401) {
    clearSession();
  }

  if (res.status === 204) return null;

  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw data;
  return data;
}

export const api = {
  login: (payload) => request('/auth/login', { method:'POST', body: payload }),
  register: (payload) => request('/auth/register', { method:'POST', body: payload }),

  // SUBJECTS
  subjects: (page=1, limit=10) => request(`/subjects?page=${page}&limit=${limit}`),
  subjectDetails: (id) => request(`/subjects/${id}`),
  subjectCreate: (payload) => request('/subjects', { method:'POST', body: payload }),
  subjectUpdate: (id, payload) => request(`/subjects/${id}`, { method:'PUT', body: payload }),
  subjectDelete: (id) => request(`/subjects/${id}`, { method:'DELETE' }),

  // SESSIONS
  sessions: (page=1, limit=10, status='') => request(`/sessions?page=${page}&limit=${limit}${status?`&status=${status}`:''}`),
  sessionDetails: (id) => request(`/sessions/${id}`),
  sessionCreate: (payload) => request('/sessions', { method:'POST', body: payload }),
  sessionUpdate: (id, payload) => request(`/sessions/${id}`, { method:'PUT', body: payload }),
  sessionDelete: (id) => request(`/sessions/${id}`, { method:'DELETE' }),

  // TUTORS
  tutors: (page=1, limit=10) => request(`/tutors?page=${page}&limit=${limit}`),
  tutorDetails: (id) => request(`/tutors/${id}`),
  tutorCreate: (payload) => request('/tutors', { method:'POST', body: payload }),
  tutorUpdate: (id, payload) => request(`/tutors/${id}`, { method:'PUT', body: payload }),
  tutorDelete: (id) => request(`/tutors/${id}`, { method:'DELETE' }),

  // STUDENTS (admin)
  students: (page=1, limit=10) => request(`/students?page=${page}&limit=${limit}`),
  studentDetails: (id) => request(`/students/${id}`),
  studentCreate: (payload) => request('/students', { method:'POST', body: payload }),
  studentUpdate: (id, payload) => request(`/students/${id}`, { method:'PUT', body: payload }),
  studentDelete: (id) => request(`/students/${id}`, { method:'DELETE' }),
};
