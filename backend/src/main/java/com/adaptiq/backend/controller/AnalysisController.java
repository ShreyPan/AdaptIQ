package com.adaptiq.backend.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.adaptiq.backend.model.Analysis;
import com.adaptiq.backend.service.AnalysisService;

@RestController
@RequestMapping("/api/analysis")
public class AnalysisController {

    private final AnalysisService analysisService;

    public AnalysisController(AnalysisService analysisService) {
        this.analysisService = analysisService;
    }

    @GetMapping("/latest")
    public ResponseEntity<Analysis> getLatestAnalysis(Authentication authentication) {
        String email = authentication.getName();
        Analysis analysis = analysisService.getLatestAnalysis(email);
        return ResponseEntity.ok(analysis);
    }

    @GetMapping("/history")
    public ResponseEntity<List<Analysis>> getAnalysisHistory(Authentication authentication) {
        String email = authentication.getName();
        List<Analysis> analysisHistory = analysisService.getAnalysisHistory(email);
        return ResponseEntity.ok(analysisHistory);
    }

    @GetMapping("/trends/{exerciseName}")
    public ResponseEntity<List<Analysis.StrengthDataPoint>> getStrengthTrends(Authentication authentication,
            @PathVariable String exerciseName) {
        String email = authentication.getName();
        List<Analysis.StrengthDataPoint> trends = analysisService.getStrengthTrends(email, exerciseName);
        return ResponseEntity.ok(trends);
    }

    @PostMapping("/trigger")
    public ResponseEntity<Analysis> triggerAnalysis(Authentication authentication) {
        String email = authentication.getName();
        Analysis analysis = analysisService.triggerAnalysis(email);
        return ResponseEntity.status(HttpStatus.CREATED).body(analysis);
    }

}
