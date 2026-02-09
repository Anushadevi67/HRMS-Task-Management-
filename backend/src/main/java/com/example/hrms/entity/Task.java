package com.example.hrms.entity;
 
import jakarta.persistence.*;

import java.time.LocalDateTime;
 
@Entity

@Table(name = "tasks")

public class Task {
 
    @Id

    @GeneratedValue(strategy = GenerationType.IDENTITY)

    private Integer id;
 
    @Column(name = "project_id")

    private Integer projectId;
 
    private String title;

    private String description;
 
    @Enumerated(EnumType.STRING)

    private TaskPriority priority = TaskPriority.MEDIUM;
 
    @Enumerated(EnumType.STRING)

    private TaskStatus status = TaskStatus.TODO;
 
    @Column(name = "due_date")

    private LocalDateTime dueDate;
 
    @Column(name = "created_by")

    private Integer createdBy;
 
    @Column(name = "created_at", updatable = false)

    private LocalDateTime createdAt;
 
    @Column(name = "updated_at")

    private LocalDateTime updatedAt;
 
    @PrePersist

    void onCreate() {

        createdAt = LocalDateTime.now();

        updatedAt = LocalDateTime.now();

    }
 
    @PreUpdate

    void onUpdate() {

        updatedAt = LocalDateTime.now();

    }
 
    // getters & setters

    public Integer getId() { return id; }
 
    public Integer getProjectId() { return projectId; }

    public void setProjectId(Integer projectId) { this.projectId = projectId; }
 
    public String getTitle() { return title; }

    public void setTitle(String title) { this.title = title; }
 
    public String getDescription() { return description; }

    public void setDescription(String description) { this.description = description; }
 
    public TaskPriority getPriority() { return priority; }

    public void setPriority(TaskPriority priority) { this.priority = priority; }
 
    public TaskStatus getStatus() { return status; }

    public void setStatus(TaskStatus status) { this.status = status; }
 
    public LocalDateTime getDueDate() { return dueDate; }

    public void setDueDate(LocalDateTime dueDate) { this.dueDate = dueDate; }
 
    public Integer getCreatedBy() { return createdBy; }

    public void setCreatedBy(Integer createdBy) { this.createdBy = createdBy; }
 
    public LocalDateTime getCreatedAt() { return createdAt; }

    public LocalDateTime getUpdatedAt() { return updatedAt; }

}



 

