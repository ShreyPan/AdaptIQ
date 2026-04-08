package com.adaptiq.backend.controller;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.adaptiq.backend.model.Exercise;
import com.adaptiq.backend.service.ExerciseService;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@RestController
@RequestMapping("/api/exercises")
public class ExerciseController {

    private final ExerciseService exerciseService;

    public ExerciseController(ExerciseService exerciseService) {
        this.exerciseService = exerciseService;
    }

    @GetMapping
    public ResponseEntity<List<Exercise>> getAllExercises() {
        List<Exercise> exercises = exerciseService.getAllExercises();
        return ResponseEntity.ok(exercises);
    }

    @GetMapping("/target/{target}")
    public ResponseEntity<List<Exercise>> getByTarget(@PathVariable String target) {
        List<Exercise> exercises = exerciseService.getByTarget(target);
        return ResponseEntity.ok(exercises);
    }

    @GetMapping("/bodypart/{bodyPart}")
    public ResponseEntity<List<Exercise>> getByBodyPart(@PathVariable String bodyPart) {
        List<Exercise> exercises = exerciseService.getByBodyPart(bodyPart);
        return ResponseEntity.ok(exercises);
    }

    @GetMapping("/equipment/{equipment}")
    public ResponseEntity<List<Exercise>> getByEquipment(@PathVariable String equipment) {
        List<Exercise> exercises = exerciseService.getByEquipment(equipment);
        return ResponseEntity.ok(exercises);
    }

}

