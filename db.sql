-- Run these in your MySQL client first
CREATE DATABASE IF NOT EXISTS mood_journal;
USE mood_journal;

CREATE TABLE IF NOT EXISTS entries (
    id INT AUTO_INCREMENT PRIMARY KEY,
    text TEXT NOT NULL,
    emotion VARCHAR(50) NOT NULL,
    score FLOAT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
