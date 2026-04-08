package com.adaptiq.backend.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.stereotype.Service;

import com.adaptiq.backend.exception.ResourceNotFoundException;
import com.adaptiq.backend.model.Program;
import com.adaptiq.backend.repository.ProgramRepository;

@Service
public class ProgramService {

    private final ProgramRepository programRepository;

    public ProgramService(ProgramRepository programRepository) {
        this.programRepository = programRepository;
    }

    public Program getActiveProgram(String email) {
        Program program = programRepository.findByUserIdAndIsActiveTrue(email)
                .orElseThrow(() -> new ResourceNotFoundException("No active program found"));
        return program;
    }

    public List<Program> getProgramHistory(String email) {
        return programRepository.findByUserId(email);
    }

    public Program createProgram(String email, Program program) {
        List<Program> programs = programRepository.findByUserId(email);
        for (Program p : programs) {
            p.setIsActive(false);
        }
        programRepository.saveAll(programs);

        Program programToSave = Program.builder()
                .userId(email)
                .name(program.getName())
                .goal(program.getGoal())
                .weeks(program.getWeeks())
                .isActive(true)
                .createdAt(LocalDateTime.now())
                .version(1)
                .build();
        return programRepository.save(programToSave);
    }

    public Program regenerateProgram(String email, String programId) {
        Program program = programRepository.findById(programId)
                .orElseThrow(() -> new ResourceNotFoundException("Program not found"));

        Program updated = Program.builder()
                .id(program.getId())
                .userId(program.getUserId())
                .name(program.getName())
                .goal(program.getGoal())
                .weeks(program.getWeeks())
                .isActive(program.getIsActive())
                .createdAt(program.getCreatedAt())
                .aiGeneratedReason("Program regenerated")
                .version(program.getVersion() + 1)
                .build();

        return programRepository.save(updated);
    }
}
