export default {
  // NAV / COMMON
  home_title: "Panel",
  login: "Iniciar sesión",
  register: "Registrarse",
  logout: "Cerrar sesión",
  subjects: "Asignaturas",
  sessions: "Sesiones",
  admin: "Admin",
  tutors: "Tutores",
  students: "Estudiantes",
  email: "Correo",
  password: "Contraseña",
  first_name: "Nombre",
  last_name: "Apellido",
  role: "Rol",
  submit: "Guardar",
  language: "Idioma",
  theme: "Tema",
  welcome: "Bienvenido",
  unauthorized: "Sin acceso",

  actions: "Acciones",
  add: "Añadir",
  edit: "Editar",
  delete: "Eliminar",
  details: "Detalles",
  prev: "Anterior",
  next: "Siguiente",
  back: "Volver",
  all: "todas",
  empty: "vacío",
  none: "ninguno",

  // PLACEHOLDERS
  ph_email: "p. ej. student@tutorhub.test",
  ph_password: "mín. 8 caracteres",
  ph_name: "nombre",
  ph_price: "precio",
  ph_first_name: "nombre",
  ph_last_name: "apellido",
  ph_expertise: "especialidad",
  ph_hourly_rate: "tarifa/hora",
  ph_student_no: "nº de estudiante",
  ph_birth_date: "AAAA-MM-DD",
  ph_minutes: "minutos",

  // ROLES / STATUS
  role_student: "Estudiante",
  role_tutor: "Tutor",
  role_admin: "Admin",

  status_BOOKED: "Reservada",
  status_DONE: "Completada",
  status_CANCELLED: "Cancelada",

  // DASHBOARD
  dashboard_title: "TutorHub – panel",
  dashboard_subtitle: "Reserva sesiones de tutoría y gestiónalas según tu rol.",

  home_subjects_info_admin: "• CRUD para Admin<br/>• Solo lectura para todos",
  home_subjects_info_all: "• Solo lectura para todos",
  home_sessions_info: "• ESTUDIANTE: solo las tuyas<br/>• TUTOR: solo asignadas<br/>• ADMIN: todas",
  home_login_to_see_sessions: "Inicia sesión para ver las sesiones.",
  home_demo_accounts: "Cuentas de demostración",
  home_password_label: "contraseña",
  home_your_role: "Tu rol",

  // REGISTER
  register_role_help: "• El estudiante solo puede crear sesiones para sí mismo<br/>• El tutor puede actualizar el estado/notas de sesiones asignadas",
  password_too_short: "Contraseña demasiado corta (mín. 8)",
  account_created: "Cuenta creada. Ya puedes iniciar sesión.",

  // SUBJECTS
  subjects_help: "Invitados y usuarios pueden ver la lista.",
  missing_subject_id: "Falta el id de la asignatura",
  related_sessions_max20: "Sesiones relacionadas (máx. 20):",
  confirm_delete_subject: "¿Eliminar asignatura?",

  // SESSIONS
  filter_status: "Filtrar estado",
  hint_student_only_own: "solo ves tus sesiones",
  hint_tutor_only_assigned: "solo ves sesiones asignadas",
  hint_admin_all: "ves todas las sesiones",
  label_student: "Estudiante",
  label_tutor: "Tutor",
  label_datetime: "Fecha/hora",
  label_subject: "Asignatura",
  label_hours: "Horas",
  label_status: "Estado",
  label_notes: "Notas",
  tip_one_subject_only: "Consejo: aquí añades una asignatura. Añade más después como Admin (editar sesión).",

  missing_session_id: "Falta el id de la sesión",
  session: "Sesión",
  sessions_max20: "Sesiones (máx. 20):",
  subjects_many_to_many: "Asignaturas (muchos a muchos)",
  add_subject: "Añadir asignatura",
  title_admin_edit: "Edición (Admin)",
  title_tutor_update: "Actualización (Tutor)",
  title_student_actions: "Acciones (Estudiante)",
  session_already_cancelled: "La sesión ya está cancelada.",

  confirm_delete_session: "¿Eliminar sesión?",
  confirm_cancel_session: "¿Cancelar sesión?",

  // ADMIN
  admin_desc: "ADMIN tiene CRUD completo para todas las tablas, puede editar la relación muchos-a-muchos (sesión ↔ asignaturas) y eliminar sesiones.",

  // TUTORS / STUDENTS
  missing_tutor_id: "Falta el id del tutor",
  missing_student_id: "Falta el id del estudiante",
  confirm_delete_tutor: "¿Eliminar tutor?",
  confirm_delete_student: "¿Eliminar estudiante?"
};
