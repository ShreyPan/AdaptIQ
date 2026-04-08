package com.adaptiq.backend.model;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "analyses")
public class Analysis {

    @Id
    private String id;
    private String userId;
    private LocalDateTime createdAt;
    private Integer weekNumber;
    private List<String> plateausDetected;
    private Integer fatigueScore;
    private Map<String, List<StrengthDataPoint>> strengthTrends;
    private List<String> programAdjustments;
    private String aiBriefing;
    private Boolean nextWeekModified;

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class StrengthDataPoint {
        private LocalDateTime date;
        private Double estimated1RM;
    }

}
