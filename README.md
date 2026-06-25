# TutorHub (projekt zaliczeniowy – SPA + REST API + MySQL)

**TutorHub** to aplikacja do rezerwowania i obsługi sesji korepetycji.

## Stack technologiczny

### Backend
- Node.js + Express
- MySQL (`mysql2`)
- JWT (logowanie i autoryzacja)
- bcryptjs (hashowanie haseł)
- express-validator (walidacja)

### Frontend
- Vanilla JS (ES modules)
- Prosty router SPA (hash routing)
- i18n PL/EN/DE/ES + przełącznik języka
- Dodatkowo: przełącznik motywu jasny/ciemny

## Model danych (MySQL)

Tabele:
- `users` (konto + rola)
- `students` (profil studenta)
- `tutors` (profil korepetytora)
- `subjects` (przedmioty)
- `sessions` (sesje korepetycji)
- `session_subjects` (**wiele-do-wielu + dodatkowe kolumny `hours`, `final_price`**)

## Role i uprawnienia

- **GUEST**: przegląda listę przedmiotów i korepetytorów
- **STUDENT**: widzi tylko swoje sesje; może tworzyć sesję dla siebie; może anulować
- **TUTOR**: widzi tylko przypisane sesje; może aktualizować status i notatki
- **ADMIN**: pełen CRUD na wszystkich tabelach + edycja relacji sesja ↔ przedmioty

## Jak uruchomić

### 1) Baza danych (Docker)

W katalogu głównym projektu:

```bash
docker compose up -d
```

Kontener MySQL uruchomi się na porcie `3306` i automatycznie wykona skrypty z folderu `database/`.

### 2) Backend

```bash
cd backend
npm i
cp .env.example .env
npm run dev
```

API będzie dostępne pod `http://localhost:3000/api`.

### 3) Frontend

Frontend to statyczne pliki. Najprościej:

```bash
cd frontend
npx serve -l 127.0.0.1:5173
```

Następnie otwórz: `http://localhost:5173`

> Uwaga: z powodu ES Modules nie zalecam otwierania `index.html` bezpośrednio z dysku.

## Konta testowe

Hasło do wszystkich kont: **Password123!**

- ADMIN: `admin@tutorhub.test`
- TUTOR: `tutor@tutorhub.test`
- STUDENT: `student@tutorhub.test`

