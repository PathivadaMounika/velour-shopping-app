package com.twg.springboot.Service;

import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    @Autowired
    private JavaMailSender mailSender;

    @Value("${spring.mail.username}")
    private String fromEmail;

    public void sendOtpEmail(String toEmail, String otp) throws MessagingException {
        MimeMessage message = mailSender.createMimeMessage();
        MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");

        helper.setFrom(fromEmail);
        helper.setTo(toEmail);
        helper.setSubject("Your VELOUR Verification Code");
        helper.setText(buildEmailBody(otp), true); // true = HTML

        mailSender.send(message);
    }

    private String buildEmailBody(String otp) {
        return """
            <!DOCTYPE html>
            <html>
            <head>
              <style>
                body { font-family: 'Georgia', serif; background: #faf8f5; margin: 0; padding: 0; }
                .wrap { max-width: 480px; margin: 40px auto; background: #fff; border: 1px solid #e8e2d9; }
                .header { background: #1a1a1a; padding: 32px; text-align: center; }
                .logo { font-size: 28px; letter-spacing: 0.22em; color: #fff; text-transform: uppercase; }
                .logo span { color: #c9a96e; }
                .body { padding: 40px 36px; text-align: center; }
                .title { font-size: 22px; color: #1a1a1a; margin-bottom: 10px; }
                .sub { font-size: 13px; color: #9a9a9a; margin-bottom: 32px; line-height: 1.7; }
                .otp-box { background: #faf8f5; border: 1px solid #e8e2d9; padding: 20px; margin: 0 auto 28px;
                           display: inline-block; }
                .otp { font-size: 36px; font-weight: 700; letter-spacing: 0.3em; color: #1a1a1a; }
                .expiry { font-size: 11px; color: #9a9a9a; letter-spacing: 0.1em; text-transform: uppercase; margin-top: 8px; }
                .footer { background: #faf8f5; padding: 20px; text-align: center;
                          font-size: 11px; color: #c0bab2; border-top: 1px solid #e8e2d9; }
              </style>
            </head>
            <body>
              <div class="wrap">
                <div class="header">
                  <div class="logo"><span>V</span>ELOUR</div>
                </div>
                <div class="body">
                  <div class="title">Your Verification Code</div>
                  <p class="sub">Use the code below to sign in to your VELOUR account.<br>This code is valid for <strong>10 minutes</strong>.</p>
                  <div class="otp-box">
                    <div class="otp">%s</div>
                    <div class="expiry">Expires in 10 minutes</div>
                  </div>
                  <p style="font-size:12px;color:#c0bab2;">If you did not request this code, you can safely ignore this email.</p>
                </div>
                <div class="footer">© 2025 VELOUR Fashion Pvt. Ltd. All rights reserved.</div>
              </div>
            </body>
            </html>
            """.formatted(otp);
    }
}
