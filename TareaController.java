package com.example.gestortareas;

import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/tareas")
@CrossOrigin(origins = "*") // permite llamar a la API desde la web (solo para desarrollo)
public class TareaController {

    private final TareaRepository repository;

    public TareaController(TareaRepository repository) {
        this.repository = repository;
    }

    // GET /api/tareas  -> lista todas
    @GetMapping
    public List<Tarea> listar() {
        return repository.findAll();
    }

    // POST /api/tareas  -> crea una tarea
    @PostMapping
    public ResponseEntity<Tarea> crear(@RequestBody Tarea tarea) {
        if (tarea.getTexto() == null || tarea.getTexto().isBlank()) {
            return ResponseEntity.badRequest().build(); // 400
        }
        tarea.setId(null); // el id lo genera la base de datos
        Tarea guardada = repository.save(tarea);
        return ResponseEntity.status(HttpStatus.CREATED).body(guardada); // 201
    }

    // PUT /api/tareas/{id}  -> actualiza texto y estado
    @PutMapping("/{id}")
    public ResponseEntity<Tarea> actualizar(@PathVariable Long id, @RequestBody Tarea datos) {
        return repository.findById(id)
                .map(tarea -> {
                    tarea.setTexto(datos.getTexto());
                    tarea.setHecha(datos.isHecha());
                    return ResponseEntity.ok(repository.save(tarea));
                })
                .orElse(ResponseEntity.notFound().build()); // 404
    }

    // DELETE /api/tareas/{id}  -> borra una tarea
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> borrar(@PathVariable Long id) {
        if (!repository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        repository.deleteById(id);
        return ResponseEntity.noContent().build(); // 204
    }
}
