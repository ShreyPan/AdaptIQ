package com.adaptiq.backend.service;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.LinkedHashMap;
import java.util.Locale;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.adaptiq.backend.exception.ResourceNotFoundException;
import com.adaptiq.backend.model.Analysis;
import com.adaptiq.backend.model.Session;
import com.adaptiq.backend.repository.AnalysisRepository;
import com.adaptiq.backend.repository.SessionRepository;

@Service
public class AnalysisService {

    private final AnalysisRepository analysisRepository;
    private final SessionRepository sessionRepository;

    public AnalysisService(AnalysisRepository analysisRepository, SessionRepository sessionRepository) {
        this.analysisRepository = analysisRepository;
        this.sessionRepository = sessionRepository;
    }

    public Analysis getLatestAnalysis(String email) {
        return analysisRepository.findTopByUserIdOrderByCreatedAtDesc(email)
                .orElseThrow(() -> new ResourceNotFoundException("No analysis found for user: " + email));

    }

    public List<Analysis> getAnalysisHistory(String email) {
        List<Analysis> analysis = analysisRepository.findByUserId(email);
        return analysis;
    }

    public Analysis triggerAnalysis(String email) {
        List<Session> sessions = sessionRepository.findByUserId(email)
                .stream()
                .sorted(Comparator.comparing(Session::getDate, Comparator.nullsLast(Comparator.naturalOrder())))
                .toList();

        if (sessions.isEmpty()) {
            throw new ResourceNotFoundException("No sessions found for user: " + email);
        }

        Map<String, List<Analysis.StrengthDataPoint>> strengthTrends = buildStrengthTrends(sessions);
        List<String> plateausDetected = detectPlateaus(strengthTrends);
        Integer fatigueScore = calculateFatigueScore(sessions);
        List<String> adjustments = generateProgramAdjustments(fatigueScore, plateausDetected, sessions);
        String briefing = generateBriefing(fatigueScore, plateausDetected, adjustments, sessions.size());

        Analysis analysis = Analysis.builder()
                .userId(email)
                .createdAt(LocalDateTime.now())
                .weekNumber(sessions.get(sessions.size() - 1).getWeekNumber())
                .fatigueScore(fatigueScore)
                .plateausDetected(plateausDetected)
                .programAdjustments(adjustments)
                .aiBriefing(briefing)
                .nextWeekModified(!adjustments.isEmpty())
                .strengthTrends(strengthTrends)
                .build();

        return analysisRepository.save(analysis);
    }

    public List<Analysis.StrengthDataPoint> getStrengthTrends(String email, String exerciseName) {
        List<Session> sessions = sessionRepository.findByUserId(email);

        return sessions.stream()
                .flatMap(session -> session.getExercises().stream()
                        .filter(ex -> ex.getName().equalsIgnoreCase(exerciseName))
                        .map(ex -> {
                            double best1RM = ex.getSets().stream()
                                    .mapToDouble(set -> set.getWeight() * (1 + set.getReps() / 30.0))
                                    .max()
                                    .orElse(0.0);
                            return Analysis.StrengthDataPoint.builder()
                                    .date(session.getDate())
                                    .estimated1RM(best1RM)
                                    .build();
                        }))
                .toList();
    }

    private Map<String, List<Analysis.StrengthDataPoint>> buildStrengthTrends(List<Session> sessions) {
        Map<String, List<Analysis.StrengthDataPoint>> trendMap = new LinkedHashMap<>();

        for (Session session : sessions) {
            if (session.getExercises() == null) {
                continue;
            }

            for (Session.SessionExercise exercise : session.getExercises()) {
                if (exercise == null || exercise.getName() == null || exercise.getSets() == null) {
                    continue;
                }

                double best1RM = exercise.getSets().stream()
                        .filter(set -> Boolean.TRUE.equals(set.getCompleted()))
                        .filter(set -> set.getWeight() != null && set.getReps() != null && set.getReps() > 0)
                        .mapToDouble(set -> set.getWeight() * (1 + set.getReps() / 30.0))
                        .max()
                        .orElse(0.0);

                if (best1RM <= 0.0) {
                    continue;
                }

                trendMap.computeIfAbsent(exercise.getName(), key -> new ArrayList<>())
                        .add(Analysis.StrengthDataPoint.builder()
                                .date(session.getDate())
                                .estimated1RM(best1RM)
                                .build());
            }
        }

        return trendMap;
    }

    private List<String> detectPlateaus(Map<String, List<Analysis.StrengthDataPoint>> trends) {
        List<String> plateaus = new ArrayList<>();

        for (Map.Entry<String, List<Analysis.StrengthDataPoint>> entry : trends.entrySet()) {
            List<Analysis.StrengthDataPoint> points = entry.getValue();
            if (points.size() < 4) {
                continue;
            }

            List<Analysis.StrengthDataPoint> sorted = points.stream()
                    .sorted(Comparator.comparing(Analysis.StrengthDataPoint::getDate,
                            Comparator.nullsLast(Comparator.naturalOrder())))
                    .toList();

            int startIndex = Math.max(0, sorted.size() - 4);
            List<Double> recent = sorted.subList(startIndex, sorted.size())
                    .stream()
                    .map(Analysis.StrengthDataPoint::getEstimated1RM)
                    .toList();

            double max = recent.stream().mapToDouble(Double::doubleValue).max().orElse(0.0);
            double min = recent.stream().mapToDouble(Double::doubleValue).min().orElse(0.0);
            if (max <= 0.0) {
                continue;
            }

            double rangePercent = ((max - min) / max) * 100.0;
            if (rangePercent < 2.0) {
                plateaus.add(entry.getKey());
            }
        }

        return plateaus;
    }

    private Integer calculateFatigueScore(List<Session> sessions) {
        int sampleSize = Math.min(sessions.size(), 8);
        List<Session> recent = sessions.subList(sessions.size() - sampleSize, sessions.size());

        double avgRpe = recent.stream()
                .flatMap(s -> s.getExercises() == null ? List.<Session.SessionExercise>of().stream()
                        : s.getExercises().stream())
                .flatMap(ex -> ex.getSets() == null ? List.<Session.SessionExercise.SetLog>of().stream()
                        : ex.getSets().stream())
                .filter(set -> Boolean.TRUE.equals(set.getCompleted()))
                .filter(set -> set.getRpe() != null)
                .mapToInt(Session.SessionExercise.SetLog::getRpe)
                .average()
                .orElse(6.5);

        double avgEnergy = recent.stream()
                .filter(s -> s.getEnergyLevel() != null)
                .mapToInt(Session::getEnergyLevel)
                .average()
                .orElse(3.0);

        double avgFeeling = recent.stream()
                .filter(s -> s.getOverallFeeling() != null)
                .mapToInt(Session::getOverallFeeling)
                .average()
                .orElse(3.0);

        double normalizedRpe = Math.max(0.0, Math.min(100.0, (avgRpe / 10.0) * 100.0));
        double normalizedEnergyDrain = Math.max(0.0, Math.min(100.0, ((5.0 - avgEnergy) / 4.0) * 100.0));
        double normalizedFeelingDrain = Math.max(0.0, Math.min(100.0, ((5.0 - avgFeeling) / 4.0) * 100.0));

        double weighted = (normalizedRpe * 0.45) + (normalizedEnergyDrain * 0.30) + (normalizedFeelingDrain * 0.25);
        return (int) Math.round(Math.max(0.0, Math.min(100.0, weighted)));
    }

    private List<String> generateProgramAdjustments(Integer fatigueScore, List<String> plateaus,
            List<Session> sessions) {
        List<String> adjustments = new ArrayList<>();

        if (fatigueScore >= 75) {
            adjustments.add("Reduce next week volume by 20% and cap most sets at RPE 7.");
        } else if (fatigueScore >= 60) {
            adjustments.add("Reduce next week volume by 10% and prioritize technique quality.");
        }

        if (!plateaus.isEmpty()) {
            String plateauNames = plateaus.stream().limit(3).collect(Collectors.joining(", "));
            adjustments.add("Introduce variation and rep-range changes for plateaued lifts: " + plateauNames + ".");
        }

        long lowEnergySessions = sessions.stream()
                .filter(s -> s.getEnergyLevel() != null && s.getEnergyLevel() <= 2)
                .count();
        if (lowEnergySessions >= 2) {
            adjustments.add("Add one lower-intensity recovery-focused session next week.");
        }

        return adjustments;
    }

    private String generateBriefing(Integer fatigueScore, List<String> plateaus, List<String> adjustments,
            int sessionCount) {
        String fatigueBand = fatigueScore >= 75 ? "high" : fatigueScore >= 60 ? "moderate" : "low";
        String plateauSummary = plateaus.isEmpty() ? "No major plateaus were detected."
                : String.format(Locale.ENGLISH, "Plateaus detected on %d exercise(s): %s.", plateaus.size(),
                        String.join(", ", plateaus.stream().limit(4).toList()));

        String adjustmentSummary = adjustments.isEmpty() ? "No structural program changes were required this week."
                : "Program updates were applied to manage recovery and progression.";

        return String.format(Locale.ENGLISH,
                "Weekly review complete across %d session(s). Fatigue trend is %s (%d/100). %s %s Stay consistent and focus on quality reps.",
                sessionCount,
                fatigueBand,
                fatigueScore,
                plateauSummary,
                adjustmentSummary);
    }
}
