package com.example.backend.controller;

import com.example.backend.entity.Task;
import com.example.backend.service.TaskService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/tasks")
public class TaskController {

  private final TaskService taskService;

  public TaskController(TaskService taskService) {
    this.taskService = taskService;
  }

  @PostMapping
  public ResponseEntity<Task> createTask(@Valid @RequestBody Task task, Authentication auth) {
    task.setCreatedBy(auth.getName());
    return ResponseEntity.ok(taskService.createTask(task));
  }

  @GetMapping
  public ResponseEntity<List<Task>> getMyTasks(Authentication auth) {
    return ResponseEntity.ok(taskService.getTasksForUser(auth.getName()));
  }

  @GetMapping("/{id}")
  public ResponseEntity<Task> getTask(@PathVariable Long id, Authentication auth) {
    Task t = taskService.getById(id);
    if (!t.getCreatedBy().equals(auth.getName()) && auth.getAuthorities().stream().noneMatch(a -> a.getAuthority().equals("ROLE_ADMIN")))
      return ResponseEntity.status(403).build();
    return ResponseEntity.ok(t);
  }

  @PutMapping("/{id}")
  public ResponseEntity<Task> updateTask(@PathVariable Long id, @Valid @RequestBody Task payload, Authentication auth) {
    Task t = taskService.getById(id);
    if (!t.getCreatedBy().equals(auth.getName()) && auth.getAuthorities().stream().noneMatch(a -> a.getAuthority().equals("ROLE_ADMIN")))
      return ResponseEntity.status(403).build();
    t.setTitle(payload.getTitle());
    t.setDescription(payload.getDescription());
    t.setCompleted(payload.isCompleted());
    return ResponseEntity.ok(taskService.updateTask(t));
  }

  @DeleteMapping("/{id}")
  public ResponseEntity<?> deleteTask(@PathVariable Long id, Authentication auth) {
    Task t = taskService.getById(id);
    if (!t.getCreatedBy().equals(auth.getName()) && auth.getAuthorities().stream().noneMatch(a -> a.getAuthority().equals("ROLE_ADMIN")))
      return ResponseEntity.status(403).build();
    taskService.deleteTask(id);
    return ResponseEntity.ok().build();
  }
}
