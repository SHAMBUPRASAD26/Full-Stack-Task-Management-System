package com.example.backend.service;

import com.example.backend.entity.Task;
import com.example.backend.repository.TaskRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TaskService {
  private final TaskRepository taskRepository;

  public TaskService(TaskRepository taskRepository) {
    this.taskRepository = taskRepository;
  }

  public Task createTask(Task task) {
    return taskRepository.save(task);
  }

  public List<Task> getTasksForUser(String createdBy) {
    return taskRepository.findByCreatedBy(createdBy);
  }

  public Task getById(Long id) {
    return taskRepository.findById(id).orElseThrow(() -> new RuntimeException("Task not found"));
  }

  public Task updateTask(Task t) {
    return taskRepository.save(t);
  }

  public void deleteTask(Long id) {
    taskRepository.deleteById(id);
  }
}
