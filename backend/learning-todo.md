# Backend Learning Todo — Section 3: REST API Development (Playground)

Practice these in a separate playground Spring Boot project (`playground/rest-playground`):

- [ ] **1. Resource-Oriented CRUD, DTOs & `ResponseEntity`:**
  - Build `/api/v1/items` (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`) using separate `CreateItemRequest` and `ItemResponse` DTOs (Java `record`s)—never expose `@Entity` directly.
  - Return proper status codes (`201 Created` with `Location` header, `200 OK`, `204 No Content`, `404 Not Found`).
- [ ] **2. Bean Validation (`@Valid` + Custom Validator):**
  - Add `spring-boot-starter-validation` and validate fields (`@NotBlank`, `@Size`, `@FutureOrPresent`).
  - Create one custom annotation (e.g., `@ValidPriority`) with `ConstraintValidator`.
- [ ] **3. Global Exception Handling (`@RestControllerAdvice`):**
  - Handle `MethodArgumentNotValidException` (`400` with field-level error map) and a custom `ResourceNotFoundException` (`404`) using a consistent `ApiError` response JSON.
- [ ] **4. Pagination, Sorting & Filtering:**
  - Add `GET /api/v1/items?status=OPEN&page=0&size=10&sort=createdAt,desc` using `Pageable` and `Page<ItemResponse>`.
- [ ] **5. Idempotency Key:**
  - On `POST /api/v1/items`, accept an `Idempotency-Key` header, store the result in an in-memory map, and return the cached response on duplicate retries instead of creating a second item.
- [ ] **6. CORS & Security Headers:**
  - Configure `WebMvcConfigurer.addCorsMappings` (or `CorsConfigurationSource`) for `http://localhost:4200` (`GET`, `POST`, `OPTIONS`) and verify `Access-Control-Allow-Origin` in a preflight `OPTIONS` request.
- [ ] **7. File Upload & Download:**
  - `POST /api/v1/files` accepting `MultipartFile` (enforce `max-file-size` in `application.yml`).
  - `GET /api/v1/files/{name}` returning `ResponseEntity<Resource>` with `Content-Disposition: attachment`.
- [ ] **8. Content Negotiation, HTTP Caching & ETag:**
  - Return `ResponseEntity.ok().eTag(version).cacheControl(CacheControl.maxAge(60, TimeUnit.SECONDS)).body(dto)` and verify `If-None-Match` returns `304 Not Modified`.
  - Test `Accept: application/json` vs `406 Not Acceptable`.
- [ ] **9. Rate Limiting (Token Bucket / Filter):**
  - Add a simple `OncePerRequestFilter` (or Bucket4j) that limits a client IP to 5 requests/minute and returns `429 Too Many Requests` + `Retry-After` when exceeded.
