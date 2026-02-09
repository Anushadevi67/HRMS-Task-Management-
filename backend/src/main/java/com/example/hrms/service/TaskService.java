package com.example.hrms.service;

import com.example.hrms.entity.Task;
import com.example.hrms.entity.TaskStatus;
import com.example.hrms.repository.TaskRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TaskService {

    private final TaskRepository repo;

    public TaskService(TaskRepository repo) {
        this.repo = repo;
    }

    // CREATE
    public Task createTask(Task task) {
        if (task.getProjectId() == null) {
            throw new RuntimeException("Task must belong to a project");
        }
        return repo.save(task);
    }

    // READ ALL
    public List<Task> getAllTasks() {
        return repo.findAll();
    }

    // READ BY PROJECT
    public List<Task> getTasksByProject(Integer projectId) {
        return repo.findByProjectId(projectId);
    }

    // READ BY ID
    public Task getTaskById(Integer id) {
        return repo.findById(id)
                .orElseThrow(() -> new RuntimeException("Task not found"));
    }

    // SAVE (used by updateTask)
    public Task save(Task task) {
        return repo.save(task);
    }

    // ✅ UPDATE STATUS (THIS WAS MISSING BEFORE)
    public Task updateTaskStatus(Integer taskId, TaskStatus status) {
        Task task = getTaskById(taskId);
        task.setStatus(status);
        return repo.save(task);
    }
}










