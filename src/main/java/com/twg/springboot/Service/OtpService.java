package com.twg.springboot.Service;

import java.security.SecureRandom;
import java.time.LocalDateTime;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.twg.springboot.entites.OtpStore;
import com.twg.springboot.repositories.OtpRepository;

import jakarta.mail.MessagingException;

@Service
public class OtpService {

    private static final int OTP_EXPIRY_MINUTES = 10;
    private static final SecureRandom random = new SecureRandom();

    @Autowired
    private OtpRepository otpRepository;

    @Autowired
    private EmailService emailService;

    private String generateOtp() {
        return String.valueOf(100000 + random.nextInt(900000));
    }

    public void sendEmailOtp(String email) throws MessagingException {
        otpRepository.invalidateAllForIdentifier(email);

        String otp = generateOtp();

        OtpStore store = new OtpStore();
        store.setIdentifier(email);
        store.setOtpCode(otp);
        store.setOtpType(OtpStore.OtpType.EMAIL);
        store.setExpiresAt(LocalDateTime.now().plusMinutes(OTP_EXPIRY_MINUTES));
        otpRepository.save(store);

        emailService.sendOtpEmail(email, otp);
    }

    public boolean verifyOtp(String email, String otpCode) {
        Optional<OtpStore> optOtp = otpRepository.findValidOtp(email);
        if (optOtp.isEmpty()) return false;

        OtpStore otpStore = optOtp.get();
        if (!otpStore.getOtpCode().equals(otpCode)) return false;

        otpStore.setUsed(true);
        otpRepository.save(otpStore);
        return true;
    }
}
