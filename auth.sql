-- DeepGuard Authentication Database Schema
-- Created for Deepfake Video Detection System

-- Create database
CREATE DATABASE IF NOT EXISTS deepguard_auth;
USE deepguard_auth;

-- Users table for authentication
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    fullname VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    avatar_url VARCHAR(255) DEFAULT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    is_verified BOOLEAN DEFAULT FALSE,
    verification_token VARCHAR(255) DEFAULT NULL,
    reset_token VARCHAR(255) DEFAULT NULL,
    reset_token_expires TIMESTAMP NULL DEFAULT NULL,
    last_login TIMESTAMP NULL DEFAULT NULL,
    login_count INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    INDEX idx_email (email),
    INDEX idx_verification_token (verification_token),
    INDEX idx_reset_token (reset_token),
    INDEX idx_created_at (created_at)
);

-- User sessions table for session management
CREATE TABLE IF NOT EXISTS user_sessions (
    id VARCHAR(128) PRIMARY KEY,
    user_id INT NOT NULL,
    ip_address VARCHAR(45) DEFAULT NULL,
    user_agent TEXT DEFAULT NULL,
    payload TEXT NOT NULL,
    last_activity INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    expires_at TIMESTAMP NOT NULL,
    
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user_id (user_id),
    INDEX idx_last_activity (last_activity),
    INDEX idx_expires_at (expires_at)
);

-- Video analysis history table
CREATE TABLE IF NOT EXISTS video_analyses (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    filename VARCHAR(255) NOT NULL,
    file_size BIGINT NOT NULL,
    file_type VARCHAR(50) NOT NULL,
    upload_path VARCHAR(500) NOT NULL,
    authenticity_score DECIMAL(5,2) NOT NULL,
    is_fake BOOLEAN NOT NULL,
    analysis_duration INT DEFAULT NULL, -- in milliseconds
    fake_frames_count INT DEFAULT 0,
    fake_frames_data JSON DEFAULT NULL, -- Store frame timestamps and metadata
    processing_status ENUM('pending', 'processing', 'completed', 'failed') DEFAULT 'pending',
    error_message TEXT DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    completed_at TIMESTAMP NULL DEFAULT NULL,
    
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user_id (user_id),
    INDEX idx_created_at (created_at),
    INDEX idx_authenticity_score (authenticity_score),
    INDEX idx_is_fake (is_fake),
    INDEX idx_processing_status (processing_status)
);

-- User preferences table
CREATE TABLE IF NOT EXISTS user_preferences (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    theme VARCHAR(20) DEFAULT 'dark',
    notifications_enabled BOOLEAN DEFAULT TRUE,
    email_notifications BOOLEAN DEFAULT TRUE,
    analysis_history_retention INT DEFAULT 30, -- days
    max_file_size INT DEFAULT 100, -- MB
    preferred_video_formats JSON DEFAULT '["mp4", "avi", "mov"]',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    UNIQUE KEY unique_user_preferences (user_id)
);

-- API keys table for external integrations
CREATE TABLE IF NOT EXISTS api_keys (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    key_name VARCHAR(100) NOT NULL,
    api_key VARCHAR(255) NOT NULL UNIQUE,
    permissions JSON DEFAULT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    last_used TIMESTAMP NULL DEFAULT NULL,
    usage_count INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    expires_at TIMESTAMP NULL DEFAULT NULL,
    
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user_id (user_id),
    INDEX idx_api_key (api_key),
    INDEX idx_is_active (is_active)
);

-- Audit log table for security tracking
CREATE TABLE IF NOT EXISTS audit_logs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT DEFAULT NULL,
    action VARCHAR(100) NOT NULL,
    resource_type VARCHAR(50) DEFAULT NULL,
    resource_id VARCHAR(100) DEFAULT NULL,
    ip_address VARCHAR(45) DEFAULT NULL,
    user_agent TEXT DEFAULT NULL,
    details JSON DEFAULT NULL,
    status ENUM('success', 'failed', 'blocked') DEFAULT 'success',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_user_id (user_id),
    INDEX idx_action (action),
    INDEX idx_created_at (created_at),
    INDEX idx_status (status)
);

-- Insert demo user
INSERT INTO users (fullname, email, password_hash, is_verified, avatar_url) VALUES 
('Demo User', 'demo@deepguard.ai', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBhGj5.8XhZ2m2', TRUE, NULL),
('Admin User', 'admin@deepguard.ai', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBhGj5.8XhZ2m2', TRUE, NULL),
('Test User', 'test@deepguard.ai', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBhGj5.8XhZ2m2', FALSE, NULL);

-- Insert demo preferences for demo user
INSERT INTO user_preferences (user_id, theme, notifications_enabled, email_notifications) VALUES 
(1, 'dark', TRUE, TRUE),
(2, 'dark', TRUE, TRUE),
(3, 'dark', FALSE, FALSE);

-- Insert sample video analysis records
INSERT INTO video_analyses (user_id, filename, file_size, file_type, upload_path, authenticity_score, is_fake, analysis_duration, fake_frames_count, processing_status, created_at, completed_at) VALUES 
(1, 'sample_video_1.mp4', 15728640, 'video/mp4', '/uploads/demo/sample_video_1.mp4', 87.50, FALSE, 4500, 0, 'completed', '2024-01-15 10:30:00', '2024-01-15 10:30:04'),
(1, 'suspicious_video.mp4', 25165824, 'video/mp4', '/uploads/demo/suspicious_video.mp4', 23.75, TRUE, 6200, 3, 'completed', '2024-01-15 14:22:00', '2024-01-15 14:22:06'),
(2, 'authentic_interview.avi', 31457280, 'video/x-msvideo', '/uploads/admin/authentic_interview.avi', 94.20, FALSE, 3800, 0, 'completed', '2024-01-16 09:15:00', '2024-01-16 09:15:03');

-- Insert sample audit logs
INSERT INTO audit_logs (user_id, action, resource_type, resource_id, ip_address, status, created_at) VALUES 
(1, 'user_login', 'user', '1', '192.168.1.100', 'success', '2024-01-15 10:25:00'),
(1, 'video_upload', 'video', '1', '192.168.1.100', 'success', '2024-01-15 10:30:00'),
(1, 'video_analysis', 'analysis', '1', '192.168.1.100', 'success', '2024-01-15 10:30:04'),
(1, 'user_logout', 'user', '1', '192.168.1.100', 'success', '2024-01-15 11:45:00'),
(2, 'user_login', 'user', '2', '192.168.1.101', 'success', '2024-01-16 09:10:00'),
(2, 'video_upload', 'video', '3', '192.168.1.101', 'success', '2024-01-16 09:15:00');

-- Create views for common queries
CREATE VIEW user_analysis_summary AS
SELECT 
    u.id as user_id,
    u.fullname,
    u.email,
    COUNT(va.id) as total_analyses,
    AVG(va.authenticity_score) as avg_authenticity_score,
    COUNT(CASE WHEN va.is_fake = TRUE THEN 1 END) as fake_videos_detected,
    COUNT(CASE WHEN va.is_fake = FALSE THEN 1 END) as authentic_videos,
    MAX(va.created_at) as last_analysis_date
FROM users u
LEFT JOIN video_analyses va ON u.id = va.user_id
WHERE u.is_active = TRUE
GROUP BY u.id, u.fullname, u.email;

-- Create view for recent activities
CREATE VIEW recent_activities AS
SELECT 
    al.id,
    u.fullname as user_name,
    al.action,
    al.resource_type,
    al.status,
    al.created_at,
    al.ip_address
FROM audit_logs al
LEFT JOIN users u ON al.user_id = u.id
ORDER BY al.created_at DESC
LIMIT 100;

-- Create stored procedure for user registration
DELIMITER //
CREATE PROCEDURE RegisterUser(
    IN p_fullname VARCHAR(100),
    IN p_email VARCHAR(150),
    IN p_password_hash VARCHAR(255),
    IN p_verification_token VARCHAR(255)
)
BEGIN
    DECLARE EXIT HANDLER FOR SQLEXCEPTION
    BEGIN
        ROLLBACK;
        RESIGNAL;
    END;
    
    START TRANSACTION;
    
    INSERT INTO users (fullname, email, password_hash, verification_token)
    VALUES (p_fullname, p_email, p_password_hash, p_verification_token);
    
    SET @user_id = LAST_INSERT_ID();
    
    INSERT INTO user_preferences (user_id)
    VALUES (@user_id);
    
    INSERT INTO audit_logs (user_id, action, resource_type, resource_id, status)
    VALUES (@user_id, 'user_registration', 'user', @user_id, 'success');
    
    COMMIT;
END //
DELIMITER ;

-- Create stored procedure for video analysis completion
DELIMITER //
CREATE PROCEDURE CompleteVideoAnalysis(
    IN p_analysis_id INT,
    IN p_authenticity_score DECIMAL(5,2),
    IN p_is_fake BOOLEAN,
    IN p_analysis_duration INT,
    IN p_fake_frames_count INT,
    IN p_fake_frames_data JSON
)
BEGIN
    DECLARE EXIT HANDLER FOR SQLEXCEPTION
    BEGIN
        ROLLBACK;
        RESIGNAL;
    END;
    
    START TRANSACTION;
    
    UPDATE video_analyses 
    SET 
        authenticity_score = p_authenticity_score,
        is_fake = p_is_fake,
        analysis_duration = p_analysis_duration,
        fake_frames_count = p_fake_frames_count,
        fake_frames_data = p_fake_frames_data,
        processing_status = 'completed',
        completed_at = CURRENT_TIMESTAMP
    WHERE id = p_analysis_id;
    
    INSERT INTO audit_logs (user_id, action, resource_type, resource_id, status)
    SELECT user_id, 'video_analysis_completed', 'analysis', p_analysis_id, 'success'
    FROM video_analyses WHERE id = p_analysis_id;
    
    COMMIT;
END //
DELIMITER ;

-- Create triggers for automatic timestamp updates
DELIMITER //
CREATE TRIGGER update_user_updated_at 
    BEFORE UPDATE ON users 
    FOR EACH ROW 
BEGIN 
    SET NEW.updated_at = CURRENT_TIMESTAMP; 
END //
DELIMITER ;

DELIMITER //
CREATE TRIGGER update_preferences_updated_at 
    BEFORE UPDATE ON user_preferences 
    FOR EACH ROW 
BEGIN 
    SET NEW.updated_at = CURRENT_TIMESTAMP; 
END //
DELIMITER ;

-- Create indexes for better performance
CREATE INDEX idx_video_analyses_user_created ON video_analyses(user_id, created_at);
CREATE INDEX idx_audit_logs_user_action ON audit_logs(user_id, action);
CREATE INDEX idx_users_email_active ON users(email, is_active);

-- Grant permissions (adjust as needed for your environment)
-- GRANT SELECT, INSERT, UPDATE, DELETE ON deepguard_auth.* TO 'deepguard_user'@'localhost';
-- GRANT EXECUTE ON PROCEDURE deepguard_auth.RegisterUser TO 'deepguard_user'@'localhost';
-- GRANT EXECUTE ON PROCEDURE deepguard_auth.CompleteVideoAnalysis TO 'deepguard_user'@'localhost';

-- Display table information
SELECT 'Database Schema Created Successfully!' as status;
SELECT COUNT(*) as total_users FROM users;
SELECT COUNT(*) as total_analyses FROM video_analyses;
SELECT COUNT(*) as total_audit_logs FROM audit_logs;