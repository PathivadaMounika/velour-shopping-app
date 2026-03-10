# VELOUR — OTP Authentication (Spring Boot)
# Email via JavaMailSender + SMS via Twilio + MySQL storage

## ─────────────────────────────────────────
## STEP 1: pom.xml — Add Dependencies
## ─────────────────────────────────────────

Add these inside <dependencies> in your pom.xml:

<!-- Spring Mail (Email OTP) -->
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-mail</artifactId>
</dependency>

<!-- Twilio SDK (SMS OTP) -->
<dependency>
    <groupId>com.twilio.sdk</groupId>
    <artifactId>twilio</artifactId>
    <version>9.14.0</version>
</dependency>


## ─────────────────────────────────────────
## STEP 2: application.properties
## ─────────────────────────────────────────

# ── Email (Gmail SMTP) ──
spring.mail.host=smtp.gmail.com
spring.mail.port=587
spring.mail.username=your_gmail@gmail.com
spring.mail.password=your_app_password
spring.mail.properties.mail.smtp.auth=true
spring.mail.properties.mail.smtp.starttls.enable=true

# ── Twilio (SMS) ──
twilio.account.sid=YOUR_ACCOUNT_SID
twilio.auth.token=YOUR_AUTH_TOKEN
twilio.phone.number=+1XXXXXXXXXX


## ─────────────────────────────────────────
## STEP 3: MySQL — OTP Table
## ─────────────────────────────────────────

Run this SQL in your MySQL database:

CREATE TABLE otp_store (
    id          BIGINT AUTO_INCREMENT PRIMARY KEY,
    identifier  VARCHAR(255) NOT NULL,
    otp_code    VARCHAR(6)   NOT NULL,
    otp_type    ENUM('EMAIL','PHONE') NOT NULL,
    expires_at  DATETIME     NOT NULL,
    used        BOOLEAN      DEFAULT FALSE,
    created_at  DATETIME     DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_identifier (identifier)
);
