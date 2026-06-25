export default {
  // NAV / COMMON
  home_title: "Panel",
  login: "Logowanie",
  register: "Rejestracja",
  logout: "Wyloguj",
  subjects: "Przedmioty",
  sessions: "Sesje",
  admin: "Admin",
  tutors: "Korepetytorzy",
  students: "Studenci",
  email: "Email",
  password: "Hasło",
  first_name: "Imię",
  last_name: "Nazwisko",
  role: "Rola",
  submit: "Zapisz",
  language: "Język",
  theme: "Motyw",
  welcome: "Witaj",
  unauthorized: "Brak dostępu",

  actions: "Akcje",
  add: "Dodaj",
  edit: "Edytuj",
  delete: "Usuń",
  details: "Szczegóły",
  prev: "Poprzednia",
  next: "Następna",
  back: "Wstecz",
  all: "wszystkie",
  empty: "pusto",
  none: "brak",

  // PLACEHOLDERS
  ph_email: "np. student@tutorhub.test",
  ph_password: "min. 8 znaków",
  ph_name: "nazwa",
  ph_price: "cena",
  ph_first_name: "imię",
  ph_last_name: "nazwisko",
  ph_expertise: "specjalizacja",
  ph_hourly_rate: "stawka/h",
  ph_student_no: "nr indeksu",
  ph_birth_date: "RRRR-MM-DD",
  ph_minutes: "minuty",

  // ROLES / STATUS
  role_student: "Student",
  role_tutor: "Korepetytor",
  role_admin: "Admin",

  status_BOOKED: "Zarezerwowana",
  status_DONE: "Zakończona",
  status_CANCELLED: "Anulowana",

  // DASHBOARD
  dashboard_title: "TutorHub – panel",
  dashboard_subtitle: "Rezerwuj sesje korepetycji i zarządzaj nimi w zależności od roli.",

  home_subjects_info_admin: "• CRUD dla ADMIN<br/>• Wgląd dla wszystkich",
  home_subjects_info_all: "• Wgląd dla wszystkich",
  home_sessions_info: "• STUDENT: tylko własne<br/>• TUTOR: tylko przypisane<br/>• ADMIN: wszystkie",
  home_login_to_see_sessions: "Zaloguj się, żeby zobaczyć sesje.",
  home_demo_accounts: "Demo konta",
  home_password_label: "hasło",
  home_your_role: "Twoja rola",

  // REGISTER
  register_role_help: "• Student może tworzyć sesje tylko dla siebie<br/>• Korepetytor może aktualizować status/notatki przypisanych sesji",
  password_too_short: "Hasło jest za krótkie (min 8)",
  account_created: "Konto utworzone. Możesz się teraz zalogować.",

  // SUBJECTS
  subjects_help: "Goście i użytkownicy mogą przeglądać listę.",
  missing_subject_id: "Brak ID przedmiotu",
  related_sessions_max20: "Powiązane sesje (max 20):",
  confirm_delete_subject: "Usunąć przedmiot?",

  // SESSIONS
  filter_status: "Filtr statusu",
  hint_student_only_own: "widzisz tylko swoje sesje",
  hint_tutor_only_assigned: "widzisz tylko przypisane sesje",
  hint_admin_all: "widzisz wszystkie sesje",
  label_student: "Student",
  label_tutor: "Korepetytor",
  label_datetime: "Data/godzina",
  label_subject: "Przedmiot",
  label_hours: "Godziny",
  label_status: "Status",
  label_notes: "Notatki",
  tip_one_subject_only: "Wskazówka: tu dodajesz jeden przedmiot. Kolejne dodasz później jako ADMIN (edycja sesji).",

  missing_session_id: "Brak ID sesji",
  session: "Sesja",
  sessions_max20: "Sesje (max 20):",
  subjects_many_to_many: "Przedmioty (wiele-do-wielu)",
  add_subject: "Dodaj przedmiot",
  title_admin_edit: "Edycja (ADMIN)",
  title_tutor_update: "Aktualizacja (TUTOR)",
  title_student_actions: "Akcje (STUDENT)",
  session_already_cancelled: "Sesja jest już anulowana.",

  confirm_delete_session: "Usunąć sesję?",
  confirm_cancel_session: "Anulować sesję?",

  // ADMIN
  admin_desc: "ADMIN ma pełny CRUD dla wszystkich tabel, może też edytować relację wiele-do-wielu (sesja ↔ przedmioty) oraz usuwać sesje.",

  // TUTORS / STUDENTS
  missing_tutor_id: "Brak ID korepetytora",
  missing_student_id: "Brak ID studenta",
  confirm_delete_tutor: "Usunąć korepetytora?",
  confirm_delete_student: "Usunąć studenta?"
};
