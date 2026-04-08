package com.adaptiq.backend.dto.response;

import java.time.LocalDateTime;

import com.adaptiq.backend.model.User;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class UserProfileResponse {

    private String id;
    private String name;
    private String email;
    private String role;
    private LocalDateTime createdAt;
    private User.UserProfile profile;
}
