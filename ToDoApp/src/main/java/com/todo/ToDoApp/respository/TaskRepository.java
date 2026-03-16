package com.todo.ToDoApp.respository;


import com.todo.ToDoApp.model.Task;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TaskRepository extends MongoRepository<Task, String> {

    // Find all tasks ordered by createdAt descending
    List<Task> findAllByOrderByCreatedAtDesc();

    // Find tasks by completion status
    List<Task> findByCompletedOrderByCreatedAtDesc(boolean completed);

    // Find tasks by priority
    List<Task> findByPriorityOrderByCreatedAtDesc(Task.Priority priority);
}