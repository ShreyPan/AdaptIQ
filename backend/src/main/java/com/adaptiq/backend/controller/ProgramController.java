package com.adaptiq.backend.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.adaptiq.backend.model.Program;
import com.adaptiq.backend.service.ProgramService;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;

@RestController
@RequestMapping("/api/programs")
public class ProgramController {

    private final ProgramService programService;

    public ProgramController(ProgramService programService) {
        this.programService = programService;
    }

    @GetMapping("/active")
    public ResponseEntity<Program> getActiveProgram(Authentication authentication) {
        Program activeProgram = programService.getActiveProgram(authentication.getName());
        return ResponseEntity.ok(activeProgram);
    }

    @GetMapping("/history")
    public ResponseEntity<List<Program>> getAllPrograms(Authentication authentication) {
        List<Program> programs = programService.getProgramHistory(authentication.getName());
        return ResponseEntity.ok(programs);
    }

    @PostMapping("/")
    public ResponseEntity<Program> createProgram(Authentication authentication, @RequestBody Program program) {
        Program newProgram = programService.createProgram(authentication.getName(), program);
        return ResponseEntity.status(HttpStatus.CREATED).body(newProgram);
    }

    @PutMapping("/{programId}/regenerate")
    public ResponseEntity<Program> regenerateProgram(Authentication authentication, @PathVariable String programId) {
        Program updatedProgram = programService.regenerateProgram(authentication.getName(), programId);
        return ResponseEntity.ok(updatedProgram);
    }
}
