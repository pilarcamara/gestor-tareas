package com.example.gestortareas;

import org.springframework.data.jpa.repository.JpaRepository;

// Spring genera automáticamente findAll, save, deleteById, etc.
public interface TareaRepository extends JpaRepository<Tarea, Long> {
}
