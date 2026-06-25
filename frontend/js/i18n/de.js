export default {
  // NAV / COMMON
  home_title: "Start",
  login: "Anmelden",
  register: "Registrieren",
  logout: "Abmelden",
  subjects: "Fächer",
  sessions: "Sitzungen",
  admin: "Admin",
  tutors: "Tutoren",
  students: "Studierende",
  email: "E-Mail",
  password: "Passwort",
  first_name: "Vorname",
  last_name: "Nachname",
  role: "Rolle",
  submit: "Speichern",
  language: "Sprache",
  theme: "Design",
  welcome: "Willkommen",
  unauthorized: "Kein Zugriff",

  actions: "Aktionen",
  add: "Hinzufügen",
  edit: "Bearbeiten",
  delete: "Löschen",
  details: "Details",
  prev: "Zurück",
  next: "Weiter",
  back: "Zurück",
  all: "alle",
  empty: "leer",
  none: "keine",

  // PLACEHOLDERS
  ph_email: "z.B. student@tutorhub.test",
  ph_password: "mind. 8 Zeichen",
  ph_name: "Name",
  ph_price: "Preis",
  ph_first_name: "Vorname",
  ph_last_name: "Nachname",
  ph_expertise: "Fachgebiet",
  ph_hourly_rate: "Stundensatz",
  ph_student_no: "Matrikelnummer",
  ph_birth_date: "JJJJ-MM-TT",
  ph_minutes: "Minuten",

  // ROLES / STATUS
  role_student: "Student",
  role_tutor: "Tutor",
  role_admin: "Admin",

  status_BOOKED: "Gebucht",
  status_DONE: "Erledigt",
  status_CANCELLED: "Storniert",

  // DASHBOARD
  dashboard_title: "TutorHub – Übersicht",
  dashboard_subtitle: "Buche Nachhilfesitzungen und verwalte sie je nach Rolle.",

  home_subjects_info_admin: "• CRUD für Admin<br/>• Nur Ansicht für alle",
  home_subjects_info_all: "• Nur Ansicht für alle",
  home_sessions_info: "• STUDENT: nur eigene<br/>• TUTOR: nur zugewiesene<br/>• ADMIN: alle",
  home_login_to_see_sessions: "Melde dich an, um Sitzungen zu sehen.",
  home_demo_accounts: "Demo-Konten",
  home_password_label: "Passwort",
  home_your_role: "Deine Rolle",

  // REGISTER
  register_role_help: "• Student kann Sitzungen nur für sich erstellen<br/>• Tutor kann Status/Notizen zugewiesener Sitzungen aktualisieren",
  password_too_short: "Passwort zu kurz (mind. 8)",
  account_created: "Konto erstellt. Du kannst dich jetzt anmelden.",

  // SUBJECTS
  subjects_help: "Gäste und Nutzer können die Liste durchsuchen.",
  missing_subject_id: "Fach-ID fehlt",
  related_sessions_max20: "Zugehörige Sitzungen (max. 20):",
  confirm_delete_subject: "Fach löschen?",

  // SESSIONS
  filter_status: "Status filtern",
  hint_student_only_own: "du siehst nur deine Sitzungen",
  hint_tutor_only_assigned: "du siehst nur zugewiesene Sitzungen",
  hint_admin_all: "du siehst alle Sitzungen",
  label_student: "Student",
  label_tutor: "Tutor",
  label_datetime: "Datum/Uhrzeit",
  label_subject: "Fach",
  label_hours: "Stunden",
  label_status: "Status",
  label_notes: "Notizen",
  tip_one_subject_only: "Tipp: Hier fügst du ein Fach hinzu. Weitere später als Admin (Sitzung bearbeiten).",

  missing_session_id: "Sitzungs-ID fehlt",
  session: "Sitzung",
  sessions_max20: "Sitzungen (max. 20):",
  subjects_many_to_many: "Fächer (Viele-zu-Viele)",
  add_subject: "Fach hinzufügen",
  title_admin_edit: "Admin-Bearbeitung",
  title_tutor_update: "Tutor-Update",
  title_student_actions: "Aktionen (Student)",
  session_already_cancelled: "Sitzung ist bereits storniert.",

  confirm_delete_session: "Sitzung löschen?",
  confirm_cancel_session: "Sitzung stornieren?",

  // ADMIN
  admin_desc: "ADMIN hat vollständiges CRUD für alle Tabellen, kann die Viele-zu-Viele-Beziehung (Sitzung ↔ Fächer) bearbeiten und Sitzungen löschen.",

  // TUTORS / STUDENTS
  missing_tutor_id: "Tutor-ID fehlt",
  missing_student_id: "Studenten-ID fehlt",
  confirm_delete_tutor: "Tutor löschen?",
  confirm_delete_student: "Student löschen?"
};
