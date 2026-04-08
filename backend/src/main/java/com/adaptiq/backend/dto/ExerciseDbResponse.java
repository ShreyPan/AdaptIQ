package com.adaptiq.backend.dto;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import lombok.Data;

/**
 * Represents a single exercise item from the ExerciseDB API response.
 * GIF URL is intentionally excluded from mapping.
 */
@Data
@JsonIgnoreProperties(ignoreUnknown = true)
public class ExerciseDbResponse {

    /** ExerciseDB unique ID, e.g. "0001" */
    private String id;

    private String name;

    /** Body part category, e.g. "back", "chest", "waist" */
    private String bodyPart;

    /** Primary muscle targeted, e.g. "lats", "pectorals" */
    private String target;

    /** Equipment required, e.g. "barbell", "body weight" */
    private String equipment;

    /** Secondary muscles involved */
    private List<String> secondaryMuscles;

    /** Step-by-step exercise instructions */
    private List<String> instructions;
}
