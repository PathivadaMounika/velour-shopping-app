package com.twg.springboot.dto;

// ── Send OTP Request ──────────────────
public class OtpRequest {
    private String email;
    private String phone;

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }

    public boolean isEmail() { return email != null && !email.isBlank(); }
    public boolean isPhone() { return phone != null && !phone.isBlank(); }
}
