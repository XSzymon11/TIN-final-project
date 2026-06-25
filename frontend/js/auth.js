const KEY = 'token';
const USER = 'user';

export function setSession(token, user) {
    localStorage.setItem(KEY, token);
    localStorage.setItem(USER, JSON.stringify(user));
}
export function clearSession() {
    localStorage.removeItem(KEY);
    localStorage.removeItem(USER);
}
export function getToken() {
    return localStorage.getItem(KEY);
}
export function getUser() {
    const raw = localStorage.getItem(USER);
    return raw ? JSON.parse(raw) : null;
}
export function isLoggedIn() {
    return !!getToken();
}
