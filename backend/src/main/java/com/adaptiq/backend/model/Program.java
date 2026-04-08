package com.adaptiq.backend.model;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.data.annotation.Id;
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
@Document(collection = "programs")
public class Program {
    @Id
    private String id;

    private String userId;

    @NotBlank(message = "Program name is required")
    private String name;
    private LocalDateTime createdAt;
    private Boolean isActive;
    private String goal;
    private List<Week> weeks;
    private String aiGeneratedReason;
    private Integer version;

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class Week {
        private Integer weekNumber;
        private List<Day> days;

        @Data
        @Builder
        @NoArgsConstructor
        @AllArgsConstructor
        public static class Day {

            private Integer dayNumber;
            private String focus;
            private List<ProgramExercise> exercises;

            @Data
            @Builder
            @NoArgsConstructor
            @AllArgsConstructor
            public static class ProgramExercise {

                private String name;
                private Integer sets;
                private Integer reps;
                private Double targetWeight;
                private Integer restSeconds;
                private String notes;
            }
        }
    }

}
