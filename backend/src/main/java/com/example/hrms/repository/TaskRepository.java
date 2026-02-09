package com.example.hrms.repository;

import com.example.hrms.entity.Task;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface TaskRepository extends JpaRepository<Task, Integer> {

    // For filtering tasks by project (optional but useful)
    List<Task> findByProjectId(Integer projectId);
}



