export default {
  // NAV / COMMON
  home_title: "Dashboard",
  login: "Login",
  register: "Register",
  logout: "Logout",
  subjects: "Subjects",
  sessions: "Sessions",
  admin: "Admin",
  tutors: "Tutors",
  students: "Students",
  email: "Email",
  password: "Password",
  first_name: "First name",
  last_name: "Last name",
  role: "Role",
  submit: "Save",
  language: "Language",
  theme: "Theme",
  welcome: "Welcome",
  unauthorized: "Unauthorized",

  actions: "Actions",
  add: "Add",
  edit: "Edit",
  delete: "Delete",
  details: "Details",
  prev: "Prev",
  next: "Next",
  back: "Back",
  all: "all",
  empty: "empty",
  none: "none",

  // PLACEHOLDERS
  ph_email: "e.g. student@tutorhub.test",
  ph_password: "min 8 characters",
  ph_name: "name",
  ph_price: "price",
  ph_first_name: "first name",
  ph_last_name: "last name",
  ph_expertise: "expertise",
  ph_hourly_rate: "hourly rate",
  ph_student_no: "student no",
  ph_birth_date: "YYYY-MM-DD",
  ph_minutes: "minutes",

  // ROLES / STATUS
  role_student: "Student",
  role_tutor: "Tutor",
  role_admin: "Admin",

  status_BOOKED: "Booked",
  status_DONE: "Done",
  status_CANCELLED: "Cancelled",

  // DASHBOARD
  dashboard_title: "TutorHub – dashboard",
  dashboard_subtitle: "Book tutoring sessions and manage them depending on your role.",

  home_subjects_info_admin: "• CRUD for ADMIN<br/>• Read-only for everyone",
  home_subjects_info_all: "• Read-only for everyone",
  home_sessions_info: "• STUDENT: only your sessions<br/>• TUTOR: only assigned sessions<br/>• ADMIN: all",
  home_login_to_see_sessions: "Log in to see sessions.",
  home_demo_accounts: "Demo accounts",
  home_password_label: "password",
  home_your_role: "Your role",

  // REGISTER
  register_role_help: "• Student can create sessions only for themselves<br/>• Tutor can update status/notes for assigned sessions",
  password_too_short: "Password too short (min 8)",
  account_created: "Account created. You can log in now.",

  // SUBJECTS
  subjects_help: "Guests and users can browse the list.",
  missing_subject_id: "Missing subject id",
  related_sessions_max20: "Related sessions (max 20):",
  confirm_delete_subject: "Delete subject?",

  // SESSIONS
  filter_status: "Filter status",
  hint_student_only_own: "you only see your sessions",
  hint_tutor_only_assigned: "you only see assigned sessions",
  hint_admin_all: "you see all sessions",
  label_student: "Student",
  label_tutor: "Tutor",
  label_datetime: "Date/time",
  label_subject: "Subject",
  label_hours: "Hours",
  label_status: "Status",
  label_notes: "Notes",
  tip_one_subject_only: "Tip: you add one subject here. Add more later as ADMIN (edit session).",

  missing_session_id: "Missing session id",
  session: "Session",
  sessions_max20: "Sessions (max 20):",
  subjects_many_to_many: "Subjects (many-to-many)",
  add_subject: "Add subject",
  title_admin_edit: "Admin edit",
  title_tutor_update: "Tutor update",
  title_student_actions: "Student actions",
  session_already_cancelled: "Session already cancelled.",

  confirm_delete_session: "Delete session?",
  confirm_cancel_session: "Cancel session?",

  // ADMIN
  admin_desc: "ADMIN has full CRUD for all tables, can edit the many-to-many relation (session ↔ subjects) and can delete sessions.",

  // TUTORS / STUDENTS
  missing_tutor_id: "Missing tutor id",
  missing_student_id: "Missing student id",
  confirm_delete_tutor: "Delete tutor?",
  confirm_delete_student: "Delete student?"
};
