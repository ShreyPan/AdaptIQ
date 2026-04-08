package com.adaptiq.backend.service;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.util.UriComponentsBuilder;

import com.adaptiq.backend.dto.ExerciseDbResponse;
import com.adaptiq.backend.model.Exercise;
import com.adaptiq.backend.repository.ExerciseRepository;

/**
 * Seeds the exercises collection from ExerciseDB API on startup.
 * Skips seeding if the collection is already populated (idempotent).
 * Set SEED_EXERCISES_ENABLED=false to disable entirely.
 */
@Component
public class ExerciseSeederService implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(ExerciseSeederService.class);

    private static final int PAGE_SIZE = 100;

    private final ExerciseRepository exerciseRepository;

    @Value("${app.seed.exercises.enabled:true}")
    private boolean seedEnabled;

    @Value("${app.seed.exercises.force:false}")
    private boolean forceReseed;

    @Value("${app.seed.exercises.external.base-url:https://exercisedb.p.rapidapi.com}")
    private String baseUrl;

    @Value("${app.seed.exercises.external.api-key:}")
    private String apiKey;

    @Value("${app.seed.exercises.external.max:1300}")
    private int maxExercises;

    public ExerciseSeederService(ExerciseRepository exerciseRepository) {
        this.exerciseRepository = exerciseRepository;
    }

    @Override
    public void run(String... args) {
        if (!seedEnabled) {
            log.info("[ExerciseSeeder] Seeding disabled via config.");
            return;
        }

        long existingCount = exerciseRepository.count();
        if (existingCount > 0 && !forceReseed) {
            log.info("[ExerciseSeeder] {} exercises already in DB — skipping seed.", existingCount);
            return;
        }

        if (apiKey == null || apiKey.isBlank()) {
            log.warn("[ExerciseSeeder] No RAPIDAPI_KEY set — cannot seed exercises.");
            return;
        }

        if (forceReseed && existingCount > 0) {
            log.info("[ExerciseSeeder] Force reseed enabled — clearing {} existing exercises.", existingCount);
            exerciseRepository.deleteAll();
        }

        log.info("[ExerciseSeeder] Starting exercise seed from ExerciseDB API (max={})...", maxExercises);

        RestTemplate restTemplate = new RestTemplate();
        HttpHeaders headers = buildHeaders();
        List<Exercise> allExercises = new ArrayList<>();

        int offset = 0;
        while (offset < maxExercises) {
            int limit = Math.min(PAGE_SIZE, maxExercises - offset);
            String url = UriComponentsBuilder.fromHttpUrl(baseUrl + "/exercises")
                    .queryParam("offset", offset)
                    .queryParam("limit", limit)
                    .toUriString();

            try {
                ResponseEntity<List<ExerciseDbResponse>> response = restTemplate.exchange(
                        url,
                        HttpMethod.GET,
                        new HttpEntity<>(headers),
                        new ParameterizedTypeReference<>() {
                        });

                List<ExerciseDbResponse> page = response.getBody();
                if (page == null || page.isEmpty()) {
                    log.info("[ExerciseSeeder] No more exercises returned at offset {}.", offset);
                    break;
                }

                for (ExerciseDbResponse dto : page) {
                    allExercises.add(mapToExercise(dto));
                }

                log.info("[ExerciseSeeder] Fetched {} exercises (offset={}).", page.size(), offset);
                offset += page.size();

            } catch (Exception e) {
                log.error("[ExerciseSeeder] Error fetching exercises at offset {}: {}", offset, e.getMessage());
                break;
            }
        }

        if (!allExercises.isEmpty()) {
            Map<String, Exercise> dedupedByExternalId = new LinkedHashMap<>();
            int missingExternalIdCount = 0;

            for (Exercise exercise : allExercises) {
                String externalId = exercise.getExternalId();
                if (externalId == null || externalId.isBlank()) {
                    missingExternalIdCount++;
                    continue;
                }
                dedupedByExternalId.putIfAbsent(externalId, exercise);
            }

            int dedupedCount = allExercises.size() - dedupedByExternalId.size() - missingExternalIdCount;
            if (dedupedCount > 0) {
                log.info("[ExerciseSeeder] Removed {} duplicate exercise(s) by externalId.", dedupedCount);
            }
            if (missingExternalIdCount > 0) {
                log.warn("[ExerciseSeeder] Skipped {} exercise(s) with missing externalId.", missingExternalIdCount);
            }

            List<Exercise> exercisesToSave = new ArrayList<>(dedupedByExternalId.values());
            exerciseRepository.saveAll(exercisesToSave);
            log.info("[ExerciseSeeder] Saved {} exercises to MongoDB.", exercisesToSave.size());
        } else {
            log.warn("[ExerciseSeeder] No exercises were fetched — check your API key and network.");
        }
    }

    private HttpHeaders buildHeaders() {
        HttpHeaders headers = new HttpHeaders();
        headers.set("Content-Type", "application/json");
        headers.set("x-rapidapi-host", "exercisedb.p.rapidapi.com");

        String cleanKey = apiKey != null ? apiKey.trim() : "";
        String maskedKey = cleanKey.length() > 8
                ? cleanKey.substring(0, 4) + "..." + cleanKey.substring(cleanKey.length() - 4)
                : "[hidden]";
        log.info("[ExerciseSeeder] Using API Key: {} (Length: {})", maskedKey, cleanKey.length());
        headers.set("x-rapidapi-key", cleanKey);

        return headers;
    }

    private Exercise mapToExercise(ExerciseDbResponse dto) {
        return Exercise.builder()
                .externalId(dto.getId())
                .name(dto.getName())
                .bodyPart(dto.getBodyPart())
                .target(dto.getTarget())
                .equipment(dto.getEquipment())
                .secondaryMuscles(dto.getSecondaryMuscles())
                .instructions(dto.getInstructions())
                .build();
    }
}
