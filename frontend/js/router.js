const routes = new Map();

export function registerRoute(path, renderFn) {
    routes.set(path, renderFn);
}

export async function navigate(path) {
    location.hash = path;
}

export async function router() {
    const full = location.hash.replace('#', '') || '/';
    const path = full.split('?')[0];
    const fn = routes.get(path) || routes.get('/404');
    if (fn) await fn();
}

window.addEventListener('hashchange', router);
