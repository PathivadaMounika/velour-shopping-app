package com.twg.springboot.repositories;

import com.twg.springboot.entites.OtpStore;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;

public interface OtpRepository extends JpaRepository<OtpStore, Long> {

    // Find latest unused, unexpired OTP for an identifier
    @Query("""
        SELECT o FROM OtpStore o
        WHERE o.identifier = :identifier
          AND o.used = false
          AND o.expiresAt > CURRENT_TIMESTAMP
        ORDER BY o.createdAt DESC
        LIMIT 1
    """)
    Optional<OtpStore> findValidOtp(String identifier);

    // Invalidate all previous OTPs for the same identifier before sending new one
    @Modifying
    @Transactional
    @Query("UPDATE OtpStore o SET o.used = true WHERE o.identifier = :identifier AND o.used = false")
    void invalidateAllForIdentifier(String identifier);
}
