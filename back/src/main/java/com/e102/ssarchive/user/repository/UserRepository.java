package com.e102.ssarchive.user.repository;

import com.e102.ssarchive.user.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;
import java.util.UUID;

public interface UserRepository extends JpaRepository<User, UUID> {
    Optional<User> findByNickname(String nickname);
    Optional<User> findByProviderAndProviderId(String provider, String providerId);
}
