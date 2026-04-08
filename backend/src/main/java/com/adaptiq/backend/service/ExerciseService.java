package com.adaptiq.backend.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.adaptiq.backend.model.Exercise;
import com.adaptiq.backend.repository.ExerciseRepository;

@Service
public class ExerciseService {

    private final ExerciseRepository exerciseRepository;

    public ExerciseService(ExerciseRepository exerciseRepository) {
        this.exerciseRepository = exerciseRepository;
    }

    public List<Exercise> getAllExercises() {
        return exerciseRepository.findAll();
    }

    public List<Exercise> getByTarget(String target) {
        return exerciseRepository.findByTarget(target);
    }

    public List<Exercise> getByBodyPart(String bodyPart) {
        return exerciseRepository.findByBodyPart(bodyPart);
    }

    public List<Exercise> getByEquipment(String equipment) {
        return exerciseRepository.findByEquipment(equipment);
    }
}
