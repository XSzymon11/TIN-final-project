DROP DATABASE IF EXISTS tutorhub;
CREATE DATABASE tutorhub
  DEFAULT CHARACTER SET utf8mb4
  DEFAULT COLLATE utf8mb4_unicode_ci;

USE tutorhub;

SET NAMES utf8mb4;
SET character_set_client      = utf8mb4;
SET character_set_connection  = utf8mb4;
SET character_set_results     = utf8mb4;

CREATE TABLE users (
                       id INT PRIMARY KEY AUTO_INCREMENT,
                       email VARCHAR(100) NOT NULL UNIQUE,
                       password_hash VARCHAR(255) NOT NULL,
                       role ENUM('STUDENT','TUTOR','ADMIN') NOT NULL DEFAULT 'STUDENT',
                       created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE students (
                          id INT PRIMARY KEY AUTO_INCREMENT,
                          user_id INT UNIQUE,
                          first_name VARCHAR(50) NOT NULL,
                          last_name VARCHAR(50) NOT NULL,
                          student_no VARCHAR(20) NOT NULL UNIQUE,
                          birth_date DATE NOT NULL,
                          CONSTRAINT fk_students_user
                              FOREIGN KEY (user_id) REFERENCES users(id)
                                  ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE tutors (
                        id INT PRIMARY KEY AUTO_INCREMENT,
                        user_id INT UNIQUE,
                        first_name VARCHAR(50) NOT NULL,
                        last_name VARCHAR(50) NOT NULL,
                        expertise VARCHAR(120) NOT NULL,
                        hourly_rate DECIMAL(10,2) NOT NULL,
                        CONSTRAINT fk_tutors_user
                            FOREIGN KEY (user_id) REFERENCES users(id)
                                ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE subjects (
                          id INT PRIMARY KEY AUTO_INCREMENT,
                          name VARCHAR(120) NOT NULL,
                          level ENUM('BASIC','ADVANCED') NOT NULL DEFAULT 'BASIC',
                          base_price DECIMAL(10,2) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE sessions (
                          id INT PRIMARY KEY AUTO_INCREMENT,
                          student_id INT NOT NULL,
                          tutor_id INT NOT NULL,
                          scheduled_at DATETIME NOT NULL,
                          status ENUM('BOOKED','DONE','CANCELLED') NOT NULL DEFAULT 'BOOKED',
                          notes TEXT,
                          CONSTRAINT fk_sessions_student
                              FOREIGN KEY (student_id) REFERENCES students(id)
                                  ON DELETE CASCADE,
                          CONSTRAINT fk_sessions_tutor
                              FOREIGN KEY (tutor_id) REFERENCES tutors(id)
                                  ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE session_subjects (
                                  session_id INT NOT NULL,
                                  subject_id INT NOT NULL,
                                  hours DECIMAL(4,2) NOT NULL,
                                  final_price DECIMAL(10,2) NOT NULL,
                                  PRIMARY KEY (session_id, subject_id),
                                  CONSTRAINT fk_ss_session
                                      FOREIGN KEY (session_id) REFERENCES sessions(id)
                                          ON DELETE CASCADE,
                                  CONSTRAINT fk_ss_subject
                                      FOREIGN KEY (subject_id) REFERENCES subjects(id)
                                          ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE INDEX idx_sessions_scheduled ON sessions(scheduled_at);
CREATE INDEX idx_users_role ON users(role);
