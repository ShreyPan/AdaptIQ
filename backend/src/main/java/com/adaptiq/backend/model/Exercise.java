package com.adaptiq.backend.model;

import java.util.List;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.index.Indexed;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "exercises")
public class Exercise {

    @Id
    private String id;

    /** Unique ID from ExerciseDB (e.g. "0001") */
    @Indexed(unique = true, sparse = true)
    private String externalId;

    @NotBlank(message = "Exercise name is required")
    private String name;

    /** e.g. "back", "chest", "waist" */
    private String bodyPart;

    /** Primary target muscle, e.g. "lats" */
    private String target;

    /** Secondary muscles targeted */
    private List<String> secondaryMuscles;

    /** Equipment needed, e.g. "barbell", "body weight" */
    private String equipment;

    /** Step-by-step instructions */
    private List<String> instructions;
}
