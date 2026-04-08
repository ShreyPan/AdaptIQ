package com.adaptiq.backend.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.stereotype.Service;

import com.adaptiq.backend.exception.ResourceNotFoundException;
import com.adaptiq.backend.model.Session;
import com.adaptiq.backend.repository.SessionRepository;

@Service
public class SessionService {

    private final SessionRepository sessionRepository;

    public SessionService(SessionRepository sessionRepository) {
        this.sessionRepository = sessionRepository;
    }

    public Session createSession(String email, Session session) {
        Session sessionToSave = Session.builder()
                .userId(email)
                .programId(session.getProgramId())
                .weekNumber(session.getWeekNumber())
                .dayNumber(session.getDayNumber())
                .date(LocalDateTime.now())
                .durationMinutes(session.getDurationMinutes())
                .energyLevel(session.getEnergyLevel())
                .overallFeeling(session.getOverallFeeling())
                .notes(session.getNotes())
                .exercises(session.getExercises())
                .build();

        return sessionRepository.save(sessionToSave);

    }

    public Session getSessionById(String sessionId) {
        return sessionRepository.findById(sessionId)
                .orElseThrow(() -> new ResourceNotFoundException("Session not found"));
    }

    public Session updateSession(String sessionId, Session session) {
        Session existingSession = sessionRepository.findById(sessionId)
                .orElseThrow(() -> new ResourceNotFoundException("Session not found"));

        existingSession = Session.builder()
                .id(existingSession.getId())
                .userId(existingSession.getUserId())
                .programId(session.getProgramId())
                .weekNumber(session.getWeekNumber())
                .dayNumber(session.getDayNumber())
                .date(existingSession.getDate())
                .durationMinutes(session.getDurationMinutes())
                .energyLevel(session.getEnergyLevel())
                .overallFeeling(session.getOverallFeeling())
                .notes(session.getNotes())
                .exercises(session.getExercises())
                .build();

        return sessionRepository.save(existingSession);
    }

    public List<Session> getSessionHistory(String email) {
        return sessionRepository.findByUserId(email);
    }
}
