package com.taskflow.controller;

import com.taskflow.model.TaskEntity;
import com.taskflow.repository.TaskRepository;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/tasks")
@CrossOrigin(origins = {"http://localhost:4200", "http://localhost:4202"})
public class TaskController {

    private final TaskRepository taskRepository;

    public TaskController(TaskRepository taskRepository) {
        this.taskRepository = taskRepository;
    }

    @GetMapping
    public List<TaskEntity> getAll() {
        return taskRepository.findAll();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public TaskEntity create(@RequestBody TaskEntity task) {
        if (task.getId() == null || task.getId().isBlank()) {
            task.setId(UUID.randomUUID().toString());
        }
        if (task.getCreatedAt() == null || task.getCreatedAt().isBlank()) {
            task.setCreatedAt(Instant.now().toString());
        }
        return taskRepository.save(task);
    }

    @PutMapping("/{id}")
    public TaskEntity update(@PathVariable String id, @RequestBody TaskEntity updated) {
        TaskEntity existing = taskRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Task not found"));
        existing.setTitle(updated.getTitle());
        existing.setCompleted(updated.isCompleted());
        existing.setPriority(updated.getPriority());
        return taskRepository.save(existing);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable String id) {
        taskRepository.deleteById(id);
    }
}
