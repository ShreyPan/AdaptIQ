package com.adaptiq.backend.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import com.adaptiq.backend.exception.ResourceNotFoundException;
import com.adaptiq.backend.repository.UserRepository;

@Component
public class WeeklyAnalysisScheduler {

    private static final Logger log = LoggerFactory.getLogger(WeeklyAnalysisScheduler.class);

    private final UserRepository userRepository;
    private final AnalysisService analysisService;
    private final boolean weeklyAnalysisEnabled;

    public WeeklyAnalysisScheduler(UserRepository userRepository, AnalysisService analysisService,
            @Value("${app.analysis.weekly.enabled:false}") boolean weeklyAnalysisEnabled) {
        this.userRepository = userRepository;
        this.analysisService = analysisService;
        this.weeklyAnalysisEnabled = weeklyAnalysisEnabled;
    }

    @Scheduled(cron = "${app.analysis.weekly.cron}")
    public void runWeeklyAnalysis() {
        if (!weeklyAnalysisEnabled) {
            return;
        }

        userRepository.findAll().forEach(user -> {
            try {
                analysisService.triggerAnalysis(user.getEmail());
            } catch (ResourceNotFoundException ex) {
                log.debug("Skipping weekly analysis for user {}: {}", user.getEmail(), ex.getMessage());
            } catch (Exception ex) {
                log.error("Weekly analysis failed for user {}", user.getEmail(), ex);
            }
        });
    }
}
