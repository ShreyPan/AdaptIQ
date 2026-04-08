package com.adaptiq.backend.model;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "users")
public class User {
    @Id
    private String id;

    @NotBlank(message = "Username is required")
    private String name;

    @NotBlank(message = "Email is required")
    @Indexed(unique = true)
    private String email;

    private String passwordHash;
    private Role role;
    private LocalDateTime createdAt;
    private UserProfile profile;

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class UserProfile {
        private Integer age;
        private Double weight;
        private Double height;
        private String fitnessGoal;
        private String experienceLevel;
        private Integer daysPerWeek;
        private List<String> equipmentAccess;
    }
}
