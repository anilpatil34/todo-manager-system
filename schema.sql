-- ============================================================
-- MySQL Database Setup for Todo Manager
-- ============================================================

-- Create the database
CREATE DATABASE IF NOT EXISTS todo_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

-- Use the database
USE todo_db;

-- ============================================================
-- NOTE: Django will auto-create these tables via migrations.
-- Below is the schema for reference only.
-- ============================================================

-- Django auth_user table (auto-created by Django)
-- CREATE TABLE auth_user (
--     id INT AUTO_INCREMENT PRIMARY KEY,
--     password VARCHAR(128) NOT NULL,
--     last_login DATETIME(6) NULL,
--     is_superuser TINYINT(1) NOT NULL,
--     username VARCHAR(150) NOT NULL UNIQUE,
--     first_name VARCHAR(150) NOT NULL,
--     last_name VARCHAR(150) NOT NULL,
--     email VARCHAR(254) NOT NULL,
--     is_staff TINYINT(1) NOT NULL,
--     is_active TINYINT(1) NOT NULL,
--     date_joined DATETIME(6) NOT NULL
-- );

-- Todos table
-- CREATE TABLE todos_todo (
--     id BIGINT AUTO_INCREMENT PRIMARY KEY,
--     title VARCHAR(255) NOT NULL,
--     created_at DATETIME(6) NOT NULL,
--     user_id INT NOT NULL,
--     FOREIGN KEY (user_id) REFERENCES auth_user(id) ON DELETE CASCADE
-- );

-- CREATE INDEX idx_todos_user ON todos_todo(user_id);
-- CREATE INDEX idx_todos_created ON todos_todo(created_at);
