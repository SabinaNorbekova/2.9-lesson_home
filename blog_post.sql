-- CREATE DATABASE blog_post;

-- CREATE TABLE users (
--     id VARCHAR(255) PRIMARY KEY,
--     first_name VARCHAR(255),
--     last_name VARCHAR(255),
--     email VARCHAR(255),
--     password VARCHAR(255),
--     phone_number VARCHAR(255),
--     address VARCHAR(255)
-- )


-- CREATE TABLE posts(
--     id VARCHAR(255) PRIMARY KEY,
--     title VARCHAR(255),
--     content TEXT,
--     slug VARCHAR(255),
--     user_id VARCHAR(255) REFERENCES users(id)
-- )


-- CREATE TABLE comments (
--     id VARCHAR (255) PRIMARY KEY,
--     content TEXT,
--     post_id VARCHAR(255) REFERENCES posts(id),
--     user_id VARCHAR(255) REFERENCES users(id),
--     created_at TIMESTAMP
-- )