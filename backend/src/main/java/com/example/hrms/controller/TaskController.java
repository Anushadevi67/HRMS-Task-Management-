package com.example.hrms.controller;

import com.example.hrms.entity.Task;
import com.example.hrms.entity.TaskStatus;
import com.example.hrms.service.TaskService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tasks")
@CrossOrigin
public class TaskController {

    private final TaskService service;

    public TaskController(TaskService service) {
        this.service = service;
    }

    // CREATE
    @PostMapping
    public Task createTask(@RequestBody Task task) {
        return service.createTask(task);
    }

    // READ ALL
    @GetMapping
    public List<Task> getAllTasks() {
        return service.getAllTasks();
    }

    // READ BY PROJECT
    @GetMapping("/project/{projectId}")
    public List<Task> getTasksByProject(@PathVariable Integer projectId) {
        return service.getTasksByProject(projectId);
    }

    // ✅ UPDATE FULL TASK (title, description, priority, dueDate)
    @PutMapping("/{taskId}")
    public Task updateTask(
            @PathVariable Integer taskId,
            @RequestBody Task updated
    ) {
        Task task = service.getTaskById(taskId);

        task.setTitle(updated.getTitle());
        task.setDescription(updated.getDescription());
        task.setPriority(updated.getPriority());
        task.setDueDate(updated.getDueDate());

        // ⚠️ status is NOT changed here
        return service.save(task);
    }

    // ✅ UPDATE STATUS ONLY
    @PutMapping("/{taskId}/status")
    public Task updateTaskStatus(
            @PathVariable Integer taskId,
            @RequestBody TaskStatusWrapper body
    ) {
        return service.updateTaskStatus(taskId, body.getStatus());
    }

    // helper DTO
    static class TaskStatusWrapper {
        private TaskStatus status;

        public TaskStatus getStatus() {
            return status;
        }

        public void setStatus(TaskStatus status) {
            this.status = status;
        }
    }
}









