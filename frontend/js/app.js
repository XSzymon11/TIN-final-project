import { registerRoute, router } from './router.js';
import { renderNav } from './ui.js';

import { homeView } from './views/home.js';
import { loginView } from './views/login.js';
import { registerView } from './views/register.js';
import { subjectsView } from './views/subjects.js';
import { subjectDetailsView } from './views/subjectDetails.js';
import { sessionsView } from './views/sessions.js';
import { sessionDetailsView } from './views/sessionDetails.js';
import { adminView } from './views/admin.js';
import { adminTutorsView } from './views/adminTutors.js';
import { adminStudentsView } from './views/adminStudents.js';
import { tutorDetailsView } from './views/tutorDetails.js';
import { studentDetailsView } from './views/studentDetails.js';

registerRoute('/', homeView);
registerRoute('/login', loginView);
registerRoute('/register', registerView);
registerRoute('/subjects', subjectsView);
registerRoute('/subject', subjectDetailsView);
registerRoute('/sessions', sessionsView);
registerRoute('/session', sessionDetailsView);
registerRoute('/admin', adminView);
registerRoute('/admin/tutors', adminTutorsView);
registerRoute('/admin/students', adminStudentsView);
registerRoute('/tutor', tutorDetailsView);
registerRoute('/student', studentDetailsView);
registerRoute('/404', () => document.getElementById('app').innerHTML = '<div class="card">404</div>');

renderNav();
router();
