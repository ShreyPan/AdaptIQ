package com.adaptiq.backend.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.adaptiq.backend.dto.request.UpdatePasswordRequest;
import com.adaptiq.backend.dto.request.UpdateProfileRequest;
import com.adaptiq.backend.dto.response.UserProfileResponse;
import com.adaptiq.backend.model.User;
import com.adaptiq.backend.service.UserService;

import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping("/me")
    public ResponseEntity<UserProfileResponse> getMyProfile(Authentication authentication) {
        String email = authentication.getName();
        UserProfileResponse profile = userService.getProfile(email);
        return ResponseEntity.ok(profile);
    }

    @PutMapping("/me/profile")
    public ResponseEntity<UserProfileResponse> updateMyProfile(Authentication authentication,
            @RequestBody User.UserProfile profile) {
        String email = authentication.getName();
        UserProfileResponse updatedProfile = userService.updateProfile(email, profile);
        return ResponseEntity.ok(updatedProfile);
    }

    @PutMapping("/me/info")
    public ResponseEntity<UserProfileResponse> updateMyBasicInfo(Authentication authentication,
            @Valid @RequestBody UpdateProfileRequest request) {
        String email = authentication.getName();
        UserProfileResponse updatedProfile = userService.updateBasicInfo(email, request);
        return ResponseEntity.ok(updatedProfile);
    }

    @PutMapping("/me/password")
    public ResponseEntity<Void> updateMyPassword(Authentication authentication,
            @Valid @RequestBody UpdatePasswordRequest request) {
        String email = authentication.getName();
        userService.updatePassword(email, request);
        return ResponseEntity.ok().build();
    }
}
