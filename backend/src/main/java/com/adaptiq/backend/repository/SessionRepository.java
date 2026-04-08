package com.adaptiq.backend.repository;

import org.springframework.stereotype.Repository;
import java.util.List;
import org.springframework.data.mongodb.repository.MongoRepository;
import com.adaptiq.backend.model.Session;

@Repository
public interface SessionRepository extends MongoRepository<Session, String> {
    List<Session> findByUserId(String userId);

    List<Session> findByUserIdAndWeekNumber(String userId, Integer weekNumber);
}