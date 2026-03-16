package com.todo.ToDoApp.service;


import com.todo.ToDoApp.model.Task;
import com.todo.ToDoApp.respository.TaskRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class Taskservice {

    @Autowired
    private TaskRepository taskRepository;

    /**
     * Retrieve all tasks, newest first.
     */
    public List<Task> getAllTasks() {
        return taskRepository.findAllByOrderByCreatedAtDesc();
    }

    /**
     * Retrieve a single task by ID.
     */
    public Optional<Task> getTaskById(String id) {
        return taskRepository.findById(id);
    }

    /**
     * Create a new task.
     */
    public Task createTask(Task task) {
        task.setCreatedAt(LocalDateTime.now());
        task.setUpdatedAt(LocalDateTime.now());
        task.setCompleted(false);
        return taskRepository.save(task);
    }

    /**
     * Update an existing task fully.
     */
    public Optional<Task> updateTask(String id, Task updatedTask) {
        return taskRepository.findById(id).map(existing -> {
            existing.setTitle(updatedTask.getTitle());
            existing.setDescription(updatedTask.getDescription());
            existing.setCompleted(updatedTask.isCompleted());
            existing.setPriority(updatedTask.getPriority());
            existing.setUpdatedAt(LocalDateTime.now());
            return taskRepository.save(existing);
        });
    }

    /**
     * Toggle a task's completed status.
     */
    public Optional<Task> toggleComplete(String id) {
        return taskRepository.findById(id).map(task -> {
            task.setCompleted(!task.isCompleted());
            task.setUpdatedAt(LocalDateTime.now());
            return taskRepository.save(task);
        });
    }

    /**
     * Delete a task by ID.
     */
    public boolean deleteTask(String id) {
        if (taskRepository.existsById(id)) {
            taskRepository.deleteById(id);
            return true;
        }
        return false;
    }
}
