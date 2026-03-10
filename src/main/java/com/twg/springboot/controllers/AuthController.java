package com.twg.springboot.controllers;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.twg.springboot.Service.OtpService;
import com.twg.springboot.dto.OtpRequest;
import com.twg.springboot.dto.OtpVerifyRequest;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    @Autowired
    private OtpService otpService;

    @PostMapping("/send-otp")
    public ResponseEntity<?> sendOtp(@RequestBody OtpRequest request) {
        try {
            if (request.isEmail()) {
                otpService.sendEmailOtp(request.getEmail());
                return ResponseEntity.ok(
                    Map.of("message", "OTP sent to " + request.getEmail())
                );
            }
            return ResponseEntity.badRequest().body("Please provide an email.");
        } catch (Exception e) {
            return ResponseEntity.internalServerError()
                .body("Failed to send OTP: " + e.getMessage());
        }
    }

    @PostMapping("/verify-otp")
    public ResponseEntity<?> verifyOtp(@RequestBody OtpVerifyRequest request) {
        try {
            boolean valid = otpService.verifyOtp(request.getEmail(), request.getOtp());
            if (valid) {
                return ResponseEntity.ok(Map.of(
                    "message", "OTP verified successfully",
                    "userId",  1,
                    "email",   request.getEmail()
                ));
            }
            return ResponseEntity.status(401)
                .body("Invalid or expired OTP. Please try again.");
        } catch (Exception e) {
            return ResponseEntity.internalServerError()
                .body("Verification failed: " + e.getMessage());
        }
    }
}
