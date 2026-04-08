package com.adaptiq.backend.repository;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

import com.adaptiq.backend.model.Analysis;

@Repository
public interface AnalysisRepository extends MongoRepository<Analysis, String> {
    List<Analysis> findByUserId(String userId);

    Optional<Analysis> findTopByUserIdOrderByCreatedAtDesc(String userId);

}