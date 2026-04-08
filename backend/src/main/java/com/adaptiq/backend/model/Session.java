package com.adaptiq.backend.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.time.LocalDateTime;
import java.util.List;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "sessions")
public class Session {

    @Id
    private String id;
    private String userId;
    private String programId;
    private Integer weekNumber;
    private Integer dayNumber;
    private LocalDateTime date;
    private Integer durationMinutes;
    private Integer energyLevel;
    private Integer overallFeeling;
    private String notes;
    private List<SessionExercise> exercises;

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class SessionExercise {
        private String name;
        private List<SetLog> sets;

        @Data
        @Builder
        @NoArgsConstructor
        @AllArgsConstructor
        public static class SetLog {
            private Integer setNumber;
            private Integer reps;
            private Double weight;
            private Integer rpe;
            private Boolean completed;
        }
    }

}
