package com.twg.springboot.dto;

// ── Verify OTP Request ─────────────────
public class OtpVerifyRequest {
    private String email;
    private String phone;
    private String otp;

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }

    public String getOtp() { return otp; }
    public void setOtp(String otp) { this.otp = otp; }

    public String getIdentifier() {
        return (email != null && !email.isBlank()) ? email : phone;
    }
}
