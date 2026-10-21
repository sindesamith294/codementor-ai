package com.codementor.service;

import com.codementor.config.JwtTokenProvider;
import com.codementor.dto.AuthDTO.*;
import com.codementor.model.User;
import com.codementor.repository.SubmissionRepository;
import com.codementor.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDate;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final SubmissionRepository submissionRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtTokenProvider tokenProvider;
    private final AuthenticationManager authenticationManager;

    public AuthResponse register(RegisterRequest request) {
        if (userRepository.existsByUsername(request.getUsername())) {
            throw new RuntimeException("Username is already taken");
        }
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email is already in use");
        }

        User user = User.builder()
                .username(request.getUsername())
                .email(request.getEmail())
                .passwordHash(passwordEncoder.encode(request.getPassword()))
                .fullName(request.getFullName())
                .lastActiveDate(LocalDate.now())
                .build();

        user = userRepository.save(user);

        String token = tokenProvider.generateTokenFromUsername(user.getUsername());
        return new AuthResponse(token, user.getId(), user.getUsername(),
                user.getEmail(), user.getFullName());
    }

    public AuthResponse login(LoginRequest request) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getUsername(), request.getPassword()));

        String token = tokenProvider.generateToken(authentication);

        User user = userRepository.findByUsername(request.getUsername())
                .orElseThrow(() -> new RuntimeException("User not found"));

        // Update last active date and streak
        updateStreak(user);

        return new AuthResponse(token, user.getId(), user.getUsername(),
                user.getEmail(), user.getFullName());
    }

    public UserProfile getProfile(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        UserProfile profile = new UserProfile();
        profile.setId(user.getId());
        profile.setUsername(user.getUsername());
        profile.setEmail(user.getEmail());
        profile.setFullName(user.getFullName());
        profile.setAvatarUrl(user.getAvatarUrl());
        profile.setCurrentStreak(user.getCurrentStreak());
        profile.setMaxStreak(user.getMaxStreak());
        profile.setTotalSolved(submissionRepository.countDistinctAcceptedProblemsByUserId(user.getId()));
        profile.setTotalSubmissions(submissionRepository.countByUserId(user.getId()));

        return profile;
    }

    private void updateStreak(User user) {
        LocalDate today = LocalDate.now();
        LocalDate lastActive = user.getLastActiveDate();

        if (lastActive == null || lastActive.isBefore(today.minusDays(1))) {
            user.setCurrentStreak(1);
        } else if (lastActive.equals(today.minusDays(1))) {
            user.setCurrentStreak(user.getCurrentStreak() + 1);
        }
        // If lastActive == today, don't change streak

        if (user.getCurrentStreak() > user.getMaxStreak()) {
            user.setMaxStreak(user.getCurrentStreak());
        }

        user.setLastActiveDate(today);
        userRepository.save(user);
    }
}
