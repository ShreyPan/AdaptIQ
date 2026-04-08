package com.adaptiq.backend.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import com.adaptiq.backend.model.Exercise;

@Repository
public interface ExerciseRepository extends MongoRepository<Exercise, String> {

    Optional<Exercise> findByExternalId(String externalId);

    List<Exercise> findByTarget(String target);

    List<Exercise> findByBodyPart(String bodyPart);

    List<Exercise> findByEquipment(String equipment);
}