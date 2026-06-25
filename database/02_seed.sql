USE tutorhub;

SET @HASH = '$2b$10$Z.IHkohRXSWuy1qeXDEx8uGj/NFj05h1.a6Zs3Gl/gYUx7A3RhlkG';

INSERT INTO users(email, password_hash, role) VALUES
                                                  ('admin@tutorhub.test',   @HASH, 'ADMIN'),
                                                  ('tutor@tutorhub.test',   @HASH, 'TUTOR'),
                                                  ('student@tutorhub.test', @HASH, 'STUDENT')
    ON DUPLICATE KEY UPDATE
                         password_hash = VALUES(password_hash),
                         role = VALUES(role);

INSERT INTO tutors(user_id, first_name, last_name, expertise, hourly_rate)
SELECT u.id, 'Michał', 'Zieliński', 'Matematyka i fizyka', 120.00
FROM users u
WHERE u.email='tutor@tutorhub.test'
  AND NOT EXISTS (SELECT 1 FROM tutors t WHERE t.user_id=u.id);

INSERT INTO students(user_id, first_name, last_name, student_no, birth_date)
SELECT u.id, 'Kasia', 'Wiśniewska', 'S12345', '2002-03-14'
FROM users u
WHERE u.email='student@tutorhub.test'
  AND NOT EXISTS (SELECT 1 FROM students s WHERE s.user_id=u.id);

INSERT INTO subjects(name, level, base_price)
SELECT * FROM (
                  SELECT 'Matematyka' AS name, 'BASIC' AS level, 100.00 AS base_price
                  UNION ALL
                  SELECT 'Język angielski', 'ADVANCED', 110.00
                  UNION ALL
                  SELECT 'Programowanie (JS)', 'ADVANCED', 140.00
              ) x
WHERE NOT EXISTS (SELECT 1 FROM subjects s WHERE s.name=x.name);

INSERT INTO sessions(student_id, tutor_id, scheduled_at, status, notes)
SELECT s.id, t.id, DATE_ADD(NOW(), INTERVAL 1 DAY), 'BOOKED', 'Przygotowanie do sprawdzianu'
FROM students s
         JOIN tutors t
WHERE NOT EXISTS (SELECT 1 FROM sessions);

INSERT INTO sessions(student_id, tutor_id, scheduled_at, status, notes)
SELECT s.id, t.id, DATE_ADD(NOW(), INTERVAL 5 DAY), 'BOOKED', 'Powtórka z równań'
FROM students s
         JOIN tutors t
WHERE (SELECT COUNT(*) FROM sessions) = 1;

INSERT INTO session_subjects(session_id, subject_id, hours, final_price)
SELECT 1, (SELECT id FROM subjects WHERE name='Matematyka' LIMIT 1), 2.00, 200.00
WHERE NOT EXISTS (SELECT 1 FROM session_subjects);

INSERT INTO session_subjects(session_id, subject_id, hours, final_price)
SELECT 2, (SELECT id FROM subjects WHERE name='Matematyka' LIMIT 1), 1.50, 150.00
WHERE (SELECT COUNT(*) FROM session_subjects)=1;

INSERT INTO session_subjects(session_id, subject_id, hours, final_price)
SELECT 2, (SELECT id FROM subjects WHERE name='Programowanie (JS)' LIMIT 1), 1.00, 140.00
WHERE (SELECT COUNT(*) FROM session_subjects)=2;
