package com.adaptiq.backend.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import com.adaptiq.backend.model.Program;

@Repository
public interface ProgramRepository extends MongoRepository<Program, String> {
    List<Program> findByUserId(String userId);

    Optional<Program> findByUserIdAndIsActiveTrue(String userId);
}