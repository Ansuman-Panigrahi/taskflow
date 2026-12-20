# Backend Learning Todo — Section 3: REST API Development (Playground)

Practice these in a separate playground Spring Boot project (`playground/rest-playground`):

- [ ] **Resource-oriented REST endpoints & `ResponseEntity`:** Build `/api/v1/tasks` with `GET`, `POST`, `PUT`, `PATCH`, and `DELETE` returning proper status codes (`200`, `201`, `204`, `404`).
- [ ] **DTOs & Entity separation:** Create `CreateTaskRequest` and `TaskResponse` Java `record`s; never expose `@Entity` directly in controller responses.
- [ ] **Bean Validation (`@Valid`):** Add `spring-boot-starter-validation` and validate `title` (`@NotBlank`, `@Size`), `priority` (`@NotNull`), plus one custom validator annotation.
- [ ] **Global Exception Handling (`@RestControllerAdvice`):** Handle `MethodArgumentNotValidException` (`400` with field error map) and custom `ResourceNotFoundException` (`404` with consistent error JSON).
- [ ] **Pagination, Sorting & Filtering:** Add `GET /api/v1/tasks?status=ACTIVE&page=0&size=5&sort=createdAt,desc` using `Pageable` and `@RequestParam`.
- [ ] **Idempotency Key:** Accept an `Idempotency-Key` header on `POST` and prevent duplicate creation on repeated requests.
- [ ] **CORS:** Configure global `CorsConfigurationSource` allowing `http://localhost:4200`.
- [ ] **File Upload & Download:** Add `POST /api/v1/files` (`MultipartFile`) and `GET /api/v1/files/{name}` (`ResponseEntity<Resource>`).
- [ ] **HTTP Caching / ETag:** Return an `ETag` header on `GET /api/v1/tasks/{id}` and `304 Not Modified` when `If-None-Match` matches.
