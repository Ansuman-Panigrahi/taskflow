# TaskFlow — Java Backend Job-Readiness & Project Roadmap

> **Purpose of this document:** This is the source of truth for any AI assistant helping with the user's Java/Spring Boot learning, interview preparation, and TaskFlow project. Read this document before recommending the next lesson, coding task, architecture change, or technology.

## 1. User context and target

### Current position

- Target role: Java / Spring Boot backend developer, approximately 3 years of professional experience; Java + Angular full-stack roles are also relevant.
- Location: Bhubaneswar, Odisha, India.
- Experience stated on resume: Software Engineer at VIS Networks India Pvt. Ltd. from July 2024 to present; internship January–June 2024.
- The resume describes enterprise B2B SaaS / customer-experience platform work.
- The resume lists Java 17, Spring Boot, MySQL, JPA/Hibernate, REST APIs, microservices, Spring Security, OAuth 2.0, SSO, JWT, RBAC, WebSockets, Kafka, Spring AI/LLM integration, JUnit/Mockito, Docker, AWS, and CI/CD.
- Resume project: an AI-powered Task Management Platform using Angular, Java 21, Spring Boot, Spring AI, Spring Security, MySQL, and a vector database, with a microservices architecture and RAG/semantic retrieval.
- The user has already completed the Core Java refresh covered in the supplied checklist, including Collections and related fundamentals. Do **not** restart Core Java from zero. Revisit a Java topic only when an identified gap or an interview question makes it necessary.
- Current Spring Boot level: beginner / foundational; the user wants to start Spring Boot and the surrounding backend skills now.
- TaskFlow project status: not started.
- Career objective: become ready to apply for Java/Spring Boot roles as soon as the core employability milestone is reached, then continue learning while interviewing. The user has a near-term job-readiness goal, but this roadmap is deliberately **sequence-based, not calendar-based**. Do not assign dates, day counts, weekly deadlines, or required hours to its steps.

### Primary outcome

The job-readiness target is to be able to:

1. Independently create and debug a Spring Boot REST service.
2. Explain Spring IoC/DI, beans, the request lifecycle, REST design, validation, exception handling, and configuration.
3. Design relational tables and write practical SQL; use JPA/Hibernate correctly and explain transactions, entity relationships, lazy loading, dirty checking, and the N+1 problem.
4. Implement authentication and authorization with Spring Security and JWT, and explain the security flow.
5. Write useful unit and integration tests with JUnit 5, Mockito, and Spring test support.
6. Explain why TaskFlow is split into independently deployable services, what each service owns, how they communicate, and what trade-offs this creates.
7. Demonstrate a working TaskFlow MVP and explain the code rather than merely showing a tutorial-derived implementation.
8. Discuss the technologies listed on the resume at a truthful, defensible level.

**The goal is not to master every item in the checklist before applying. The goal is interview-ready engineering ability plus a credible, working project.**

## 2. Agreed learning strategy

Use a **hybrid approach**:

1. First learn the essential Spring Boot, Spring MVC, REST, SQL, and JPA/Hibernate foundations in the ordered prerequisite sequence below. Do not start feature implementation before these fundamentals are understood at a basic working level.
2. Then begin TaskFlow as a microservices-based application from the beginning. Do not first build a monolith and later split it.
3. Learn deeper internals, edge cases, testing techniques, and production concerns alongside each implementation step.
4. Use a separate learning playground for checklist/interview topics that do not have a natural reason to exist in TaskFlow.
5. Introduce infrastructure such as Docker Compose, Kafka, Redis, and deployment only after a basic end-to-end feature works. Do not add technology merely to make the architecture diagram look impressive.

### Non-negotiable working rules

- Teach the concept before asking the user to implement it. Explain **what it is, why it exists, how it works internally, when to use it, common mistakes, and interview angles**.
- Do not dump a large finished codebase. Work in small, coherent steps and explain each important class, annotation, configuration, and request/data flow.
- Prefer implementation and debugging over passive video/course consumption.
- Do not assume that adding a dependency means the user understands the technology.
- Do not introduce a technology into TaskFlow unless there is a concrete feature, operational need, or learning objective that justifies it.
- Do not skip checklist topics. If a topic is not justified in TaskFlow, teach it with a focused playground exercise and mark it as completed there.
- Do not over-engineer. Use the smallest architecture that demonstrates the concept properly.
- Use Java 17 as the default project baseline to align with the user's professional experience and resume. Java 21 differences can be explored separately or when useful; do not create unnecessary version inconsistency.
- Use Maven and a consistent, supported Spring Boot version compatible with the selected Java version. Pin versions and explain compatibility rather than changing versions casually.
- Keep secrets, passwords, signing keys, API keys, and database credentials out of source control. Use environment variables or local ignored configuration.
- Add tests for meaningful behavior and failure cases. Do not chase arbitrary 100% coverage.
- Keep a short progress log: completed topics, project capabilities, unresolved gaps, and next task.
- Encourage job applications as soon as the core employability milestone is reached; do not wait for every advanced topic or every project enhancement.

## 3. TaskFlow product scope

### Product idea

TaskFlow is an AI-assisted task and project management platform. Angular is the frontend; Java/Spring Boot services provide the backend.

### MVP features (build these before advanced infrastructure)

**Identity and access**
- Register an account.
- Log in and obtain an application access token.
- Store passwords securely using a password encoder (BCrypt or an appropriate Spring Security encoder).
- Protect authenticated APIs.
- Use roles/authorities for basic authorization.
- Ensure task data is scoped to the authenticated user or permitted workspace. Never trust a user ID supplied by the browser as proof of identity.

**Projects and tasks**
- Create, view, update, and delete projects (only if project grouping is retained in the MVP; otherwise begin with tasks and add projects as the next vertical slice).
- Create, view, update, and delete tasks.
- Task attributes: title, description, status, priority, due date, project reference (when projects are enabled), creator/owner identity, and timestamps.
- Assign tasks to users when the assignment feature is introduced.
- Filter and search tasks by status, priority, due date, and project.
- Pagination and sorting.
- Validate input and return consistent error responses.
- Document endpoints using OpenAPI/Swagger and maintain a Postman collection.

**AI features — later milestone, not a prerequisite for the first working app**
- First AI vertical slice: generate a task breakdown/subtasks from a project or task description, or create a task summary using an LLM and structured output.
- Later: ask questions about a user's tasks or perform semantic search over task/project data.
- Add embeddings/vector storage/RAG only when the selected AI feature genuinely needs retrieval over stored context. Do not implement a vector database merely because it appears on the resume.
- Treat LLM output as untrusted input: validate structured output, enforce authorization in the application, and never let the model decide access permissions.

### Explicitly out of MVP scope

- Real-time collaboration, chat, or live Kanban updates using WebSockets.
- Kafka before there is a real asynchronous event/notification use case.
- Redis before there is a cache, rate-limiting, or other justified use case.
- MongoDB solely to demonstrate NoSQL. Task/project data is naturally relational for this application; learn MongoDB in the playground.
- Kubernetes, service mesh, elaborate cloud infrastructure, or a large number of Spring Cloud components.
- A separate service for every technical topic.

## 4. Architecture principles: microservices from the start

The user explicitly does **not** want a monolith-first-then-split approach. Start with a small number of independently runnable Spring Boot applications and make service boundaries explicit.

### Initial service layout

A practical starting repository can be a monorepo with separate deployable applications:

```text
TaskFlow/
  frontend/                 # Angular application (can be integrated after backend APIs work)
  services/
    auth-service/           # Spring Boot application; identity and authentication
    task-service/           # Spring Boot application; projects and tasks
    ai-service/             # Add later, when the first AI feature is ready
    notification-service/   # Optional later service; only if a notification use case needs it
  playground/
    websocket-playground/
    kafka-playground/       # Only if useful to learn Kafka independently before TaskFlow needs it
    mongo-playground/
    concurrency-playground/
  docs/
  README.md
```

The exact folder structure may evolve, but the services must remain independently runnable/deployable. Do not add placeholder services without working responsibilities.

### Service ownership

**Auth Service**
- Owns registration, login, credentials, password hashes, roles/authorities, and local user identity.
- Owns its database/schema.
- Issues application access tokens after successful authentication.
- Later can add refresh-token lifecycle, email verification, password reset, account lockout, and Google/OIDC login.
- Do not make the task service read the auth service's database directly.

**Task Service**
- Owns projects, tasks, task status, priorities, assignment records, and task-related business rules.
- Owns its own database/schema.
- Validates incoming access tokens as a resource server and enforces authorization for every operation.
- Store the authenticated user's stable identifier (for example, a UUID from the token subject) as an external identity reference. Do not create a cross-service database foreign key to the auth database.
- Derive the acting user identity from the validated security context/token, not from a client-supplied `createdBy` or `ownerId` field.

**AI Service (later)**
- Owns AI-specific orchestration and integration with the LLM provider, prompts, structured output, embeddings, and retrieval if required.
- Should obtain task/project context through an authorized Task Service API or a deliberately designed event/read model. It must not connect directly to the Task Service database.
- The Task Service (or an appropriate application boundary) remains responsible for authorization. An LLM must never be trusted to determine which records the caller may access.

**Notification Service (optional later)**
- Add only when there is a real notification workflow, such as task assignment or due-date reminders.
- Can consume events asynchronously. Kafka may be introduced for this use case.

### Cross-service design rules

- Each service owns its data. No shared database tables and no cross-service entity relationships.
- Use stable IDs across service boundaries; exchange DTOs/events, not JPA entities.
- Begin with direct local HTTP calls or direct service endpoints for development. Add an API Gateway after the two core services work independently and the frontend needs a single entry point.
- Keep synchronous calls limited and understand timeout/failure behavior before adding retries.
- Do not add Eureka, Config Server, Feign, or every Spring Cloud component by default. Learn them in a focused example or introduce one when the application needs it.
- Be clear about the distributed-systems cost: data consistency, partial failure, network latency, deployment/configuration overhead, and observability.

### Authentication design guidance

- Learn the Spring Security filter chain and authentication/authorization distinction before coding security.
- For the application, prefer Spring Security's supported OAuth2 Resource Server JWT validation where appropriate rather than writing a custom JWT filter as the default solution.
- Understand custom filter implementation and filter ordering in the playground so the checklist topic is not skipped.
- If Auth Service signs tokens and Task Service validates them, use a deliberate signing/verification design. An asymmetric signing key pair/JWK-based validation is a sound target once the basic flow is understood. For a tiny local exercise, a shared secret can be used temporarily, but document the limitation and never commit it.
- Token claims should be minimal and intentional (subject, issuer, expiry, and roles/authorities as needed). Validate issuer, signature, expiry, and audience where configured.
- Start with username/password plus access JWT. Add refresh-token rotation/revocation and Google OAuth2/OIDC after the basic login-protected task flow works.
- Treat authorization as a server-side responsibility. Never rely on Angular route guards or hidden buttons as security controls.

## 5. Learning sequence before starting TaskFlow

The user wants to learn Spring Boot and JPA basics **before** beginning project feature implementation, then deepen understanding while building. Follow these steps in order. This is not a calendar or a fixed-duration sprint. Do not rush through a topic to meet an arbitrary date, and do not stay in tutorial mode after the basic understanding and exercise are complete.

### Step 1 — Spring Framework fundamentals

Learn:
- Inversion of Control (IoC) and Dependency Injection (DI).
- Beans, `ApplicationContext`, component scanning, bean lifecycle, and bean scopes at a practical level.
- `@Component`, `@Service`, `@Repository`, `@RestController`, `@Configuration`, and `@Bean`.
- Constructor injection and why it is preferred over field injection.

Practice:
- Create a tiny Spring Boot application with a controller, service, and repository-like component.
- Trace how Spring discovers, creates, configures, and injects the beans.
- Compare constructor injection with field injection and explain the difference.

Move on when the user can explain IoC/DI and the bean lifecycle in their own words, identify where each layer belongs, and build the small example without copying a finished tutorial.

### Step 2 — Spring Boot and Spring MVC

Learn:
- Spring Boot starters, auto-configuration, embedded server, `application.properties`/YAML, profiles, and `@ConfigurationProperties` basics.
- Request flow: HTTP server → filters → `DispatcherServlet` → handler mapping/controller → service → response conversion.
- Controller, service, and repository responsibilities.
- Filters vs interceptors at a conceptual/practical level.

Practice:
- Implement a small in-memory REST API.
- Trace one request through the framework and application layers.
- Inspect startup logs and understand how the embedded server and application context start.

Move on when the user can explain the bootstrapping and request lifecycle and can independently add an endpoint using the controller/service separation.

### Step 3 — REST API design and request handling

Learn:
- HTTP methods, status codes, headers, path variables, query parameters, request bodies, and `ResponseEntity`.
- Resource-oriented endpoint design.
- Request/response DTOs vs persistence entities.
- Bean Validation with `@Valid`; global exception handling with `@RestControllerAdvice`.
- Pagination/sorting basics and consistent error response design.

Practice:
- Add DTOs, validation, exception handling, pagination, and sorting to the small example.
- Test success, invalid input, missing resource, and unexpected failure cases.

Move on when the user can design a small REST API, explain the DTO/entity separation, and handle common API errors consistently.

### Step 4 — SQL and relational modelling

Learn:
- Tables, primary/foreign keys, constraints, joins, aggregations, grouping, subqueries, and indexes.
- Normalization and relationship modelling.
- Transactions, ACID, commit/rollback, and a first look at isolation levels.

Practice:
- Design users/projects/tasks tables on paper.
- Write representative SQL for create/read/update/delete, joins, filtering, sorting, and aggregation.
- Explain which columns need constraints or indexes and why.

Move on when the user can model the basic TaskFlow data and write the SQL needed for common task-management queries.

### Step 5 — JPA/Hibernate fundamentals

Learn:
- JPA vs Hibernate vs Spring Data JPA.
- Entity mapping, IDs, entity lifecycle, repositories, derived queries, JPQL, and native queries.
- Many-to-one/one-to-many mapping; owning side and `mappedBy`.
- Persistence Context, dirty checking, flush vs commit, and `@Transactional` basics.
- Lazy vs eager loading; understand why N+1 happens.

Practice:
- Create a small Spring Data JPA sample and inspect generated SQL.
- Persist and update entities; observe the persistence context and dirty checking.
- Demonstrate a relationship and reproduce a simple N+1 query scenario.

Move on when the user can explain how an entity is persisted, how a transaction works at a basic level, how relationships are mapped, and how lazy loading/N+1 can affect queries.

### Step 6 — Maven and testing fundamentals

Learn:
- Maven project structure, `pom.xml`, dependencies and scopes, Maven lifecycle, Maven Wrapper, and basic build troubleshooting.
- JUnit 5 and Mockito fundamentals.
- Unit test a service; understand `@Mock`, `@InjectMocks`, stubbing, verification, and exception assertions.
- Controller and repository test approaches at a basic level.

Practice:
- Run tests and package the small Spring Boot application using Maven Wrapper.
- Write a service unit test and a basic controller or repository test.

Move on when the user can create/run a Maven Spring Boot application, explain the common Maven lifecycle commands, and write a focused unit test.

### Step 7 — Consolidation and readiness checkpoint

Rebuild a small endpoint without following a tutorial. Explain aloud:
- How Spring creates and injects beans.
- How an HTTP request moves through Spring MVC.
- Why controllers use DTOs and how validation/errors work.
- How SQL tables and JPA entities relate.
- What the persistence context, dirty checking, lazy loading, and transaction boundary do.
- How to run tests and package the application.

**Start TaskFlow feature implementation after these fundamentals are understood at a basic working level.** The user does not need advanced mastery before starting. Deeper JPA, transaction, testing, and Spring internals should continue to be learned while implementing real features.

## 6. TaskFlow implementation roadmap

Work in vertical slices. A vertical slice should be usable and testable end to end before adding the next technology.

### Phase 0 — Repository and service skeletons

- Create the repository and initial documentation.
- Create separate Spring Boot applications for Auth Service and Task Service.
- Configure distinct application names, ports, profiles, and independent Maven builds (or clearly separated Maven modules with separate deployable applications).
- Add health endpoints and a minimal controller to each service.
- Confirm that each service starts independently.
- Initially use local MySQL instances/databases or separate schemas for each service. Keep ownership separate even if they run on the same local MySQL server.
- Add basic unit-test setup and a simple build command in the README.

**Done when:** both apps start independently, have separate configuration, can be tested separately, and have clearly documented ownership.

### Phase 1 — Task Service: first useful task vertical slice

Build this before adding Kafka, Redis, Docker orchestration, or AI.

- Create the Task entity and database migration.
- Implement create, get-by-ID, list, update, and delete APIs.
- Use request and response DTOs; do not expose JPA entities directly.
- Add input validation and global exception handling.
- Add pagination and sorting once basic listing works.
- Add filtering by status/priority after basic CRUD.
- Add service-layer unit tests and persistence/integration tests.
- Document endpoints and exercise them with Postman.
- If the user wants projects in the MVP, add Project with a task-to-project relationship internal to Task Service; do not make this a separate service.

**Done when:** a task can be created, retrieved, updated, listed, filtered, and deleted; validation and error paths work; tests pass; generated SQL and transaction boundaries can be explained.

### Phase 2 — Auth Service: registration and login

- Design the auth-owned user/role tables and migrations.
- Implement registration with validation and password hashing.
- Implement login and authentication failure handling.
- Configure Spring Security and understand its filter chain.
- Issue signed access JWTs with appropriate expiry and claims.
- Add tests for successful login, invalid credentials, duplicate registration, and token-related behavior.
- Do not store plain-text passwords or secrets.

**Done when:** a user can register and log in; credentials are stored safely; successful login returns a verifiable token; tests cover success and failure cases.

### Phase 3 — Secure Task Service and connect the two services

- Configure Task Service as a JWT-protected resource server.
- Validate token signature and claims.
- Obtain the authenticated user's stable ID from the security context.
- Restrict task reads and writes to the correct owner/workspace/role.
- Test unauthenticated, unauthorized, and authorized requests.
- Add CORS configuration for the Angular origin when frontend integration begins.
- Explain the difference between authentication and authorization, JWT validation, filter-chain execution, and service-level authorization.

**Done when:** unauthenticated requests are rejected; users cannot access or modify other users' tasks; authorization tests pass.

### Phase 4 — Quality, API docs, and Angular integration

- Add OpenAPI/Swagger documentation, including error responses and Bearer token security scheme.
- Maintain a Postman collection and environment variables.
- Add Flyway migrations for schema changes.
- Improve service/controller/repository tests. Consider `@WebMvcTest`, MockMvc, `@DataJpaTest`, and `@SpringBootTest` as appropriate.
- Build the Angular screens needed for register/login and task CRUD.
- Handle token storage/transport deliberately; consider secure cookie-based approaches and explain browser security trade-offs rather than storing tokens casually.
- Add structured logging and correlation/request IDs where useful.

**Done when:** a user can authenticate in Angular and manage their own tasks through the two backend services; APIs are documented and the main flows are tested.

### Phase 5 — Docker and local environment reproducibility

Only after the basic feature works locally:

- Write Dockerfiles for Auth Service and Task Service.
- Create Docker Compose for the services and their required database infrastructure.
- Configure service-to-service and database connection values using environment variables.
- Add health checks and sensible startup/readiness behavior.
- Document local startup and shutdown.

Do not add Kubernetes. Docker should make the working app reproducible, not delay the first business feature.

### Phase 6 — API Gateway and resilience

- Add Spring Cloud Gateway when a single frontend entry point is useful.
- Route to Auth and Task services.
- Understand where authentication should occur and ensure downstream services still enforce authorization.
- Add explicit timeouts to outbound calls.
- Study retry safety, exponential backoff, circuit breakers, bulkheads, and fallbacks.
- Add Resilience4j only for a meaningful remote call; never retry non-idempotent operations blindly.
- Learn service discovery and centralized configuration conceptually or through a small playground before adopting them in TaskFlow.

### Phase 7 — Kafka and notification workflow (later, only with a use case)

A suitable first use case is a task assignment or task-created event that triggers an asynchronous notification.

- Learn topics, partitions, keys, producers, consumers, consumer groups, and offsets first.
- Introduce Notification Service only when there is a real workflow.
- Publish a small domain event such as `TaskAssigned` or `TaskCreated`.
- Implement consumer error handling, retries, and a Dead Letter Topic.
- Make consumers idempotent; understand at-least-once delivery and duplicate processing.
- Learn the transactional outbox pattern to address the database-write/event-publish dual-write problem.
- Add Kafka through Docker Compose only when the first event flow is ready to be exercised.
- Do not claim end-to-end exactly-once business processing just because Kafka transactions are enabled.

### Phase 8 — Redis (when there is a reason)

Possible justified uses:
- Cache expensive or frequently read data after measuring/identifying a need.
- Rate limiting if a real API protection requirement is introduced.
- Short-lived coordination only if the use case requires it.

Learn TTL, cache-aside, invalidation, cache stampede, and consistency trade-offs. Do not cache user/task data indiscriminately. Distributed locks are conceptual/practical playground topics unless the project has a genuine need.

### Phase 9 — AI Service and AI features

Add AI Service only after task data and authorization flows are stable.

Suggested order:
1. Integrate one LLM endpoint and handle timeouts/errors.
2. Generate a task breakdown or summary using structured output.
3. Validate model output before accepting it; enforce limits and authorization in ordinary application code.
4. Add tool/function calling only for a concrete action, with explicit server-side permission checks.
5. Add embeddings and vector storage only when semantic retrieval is part of a real feature.
6. Add chunking, metadata filters, hybrid search, and RAG after basic retrieval is understood.
7. Add prompt-injection defenses, PII protection, token/cost tracking, latency monitoring, and basic evaluation.

An initial task-generation feature does not require a vector database or RAG. Do not add RAG only for resume keywords.

### Phase 10 — Optional extensions

- WebSockets or SSE: only if a live update/notification requirement appears. Otherwise complete a separate WebSocket/STOMP playground.
- Google OAuth2/OIDC login: add after username/password + JWT works. Use Authorization Code Flow; understand state, nonce, scopes, redirect URIs, ID token vs access token, and PKCE where relevant. Do not implement OAuth protocol yourself.
- File upload/download: add only if an attachment feature is selected.
- MongoDB: learn CRUD, document modelling, indexes, and aggregation in a standalone playground; no need to add it to TaskFlow just to use NoSQL.

## 7. Full checklist coverage: where each topic should be learned

The supplied `java_backend_3_yoe_learning_checklist.md` remains the complete syllabus. Nothing should be silently dropped. The distinction is **where** a topic is learned: TaskFlow, a focused playground, or conceptual/interview study.

### A. Core Java refresh — already completed

The user reports completing the Java refresh, including Collections. Topics in the checklist:
- Collections Framework: List, Set, Map, Queue, HashMap internals.
- `equals()` and `hashCode()`; Generics; Streams and collectors; Optional.
- Exception handling and custom exceptions; immutability and records.
- Functional interfaces and lambdas.
- Multithreading fundamentals; ExecutorService, thread pools, CompletableFuture; synchronization, race conditions, and thread safety; virtual threads and their limitations.

**Plan:** Treat as completed, but use short revision/interview drills when needed. For concurrency/virtual threads, use the concurrency playground if no real TaskFlow use case exists.

### B. Maven — project + playground

- Project structure, `pom.xml`, dependencies and transitive dependencies, scopes.
- Maven lifecycle and goals; plugins; dependency/version management; Maven Wrapper; JAR vs WAR; multi-module fundamentals.

**Plan:** Learn while creating the services. Use a small Maven exercise for multi-module builds or plugin troubleshooting if needed.

### C. Spring Framework and Spring Boot — project core

- IoC, DI, beans, ApplicationContext, lifecycle, scopes.
- Stereotype annotations and constructor injection.
- Auto-configuration, starters, embedded Tomcat, properties/YAML, profiles, configuration properties.
- Spring MVC, DispatcherServlet, request lifecycle, filters vs interceptors.
- `@Async`, `@Scheduled`, application events.

**Plan:** Learn core items in the prerequisite sequence and reinforce them in Auth/Task services. Learn `@Async`, `@Scheduled`, and events with focused examples or a justified notification/reminder feature; do not add them just for checkbox completion.

### D. REST API development — project core

- REST principles, resource design, HTTP methods/status codes/headers.
- Request body, path variable, request parameter, ResponseEntity.
- DTOs vs entities; Bean Validation; custom validation; global exception handling.
- Pagination, sorting, filtering, searching; API versioning.
- Idempotency and idempotency keys; CORS; file upload/download; content negotiation.
- HTTP caching/ETags; rate-limiting concepts; security headers.

**Plan:** Implement the core API design, DTO, validation, errors, pagination, filters, CORS, and security headers in TaskFlow. Learn API versioning, idempotency, ETags, content negotiation, file transfer, and rate-limiting with focused examples or a playground unless an actual feature needs them.

### E. OpenAPI and API testing — project core

- OpenAPI Specification, Swagger UI/tooling, Springdoc OpenAPI.
- Operation/response/schema/parameter annotations and documenting error responses and Bearer auth.
- Postman collections, environments, positive/negative/boundary testing, API contract fundamentals.

**Plan:** Document the TaskFlow APIs and maintain a useful Postman collection.

### F. SQL, JPA, Hibernate, Spring Data JPA — project core

- CRUD SQL, joins, subqueries, aggregation, GROUP BY, window functions fundamentals.
- Normalization/denormalization; keys/constraints; single/composite indexes; EXPLAIN.
- ACID, transactions, rollback, isolation levels/anomalies; JDBC fundamentals.
- JPA vs Hibernate vs Spring Data JPA; entity mapping/lifecycle; relationships; owning side and `mappedBy`; cascades/orphan removal.
- Lazy/eager loading; JPQL/native/derived queries; persistence context and dirty checking.
- First-level and second-level cache concepts; N+1; fetch joins and EntityGraph; projections/DTO queries.
- `@Transactional`, transaction boundaries; optimistic/pessimistic locking; batching; HikariCP; Flyway/Liquibase.

**Plan:** Learn and implement the core of this list in TaskFlow. Use a SQL/JPA playground for window functions, JDBC details, second-level cache, locking experiments, batching, and query-plan practice where no feature requires them. Use Flyway in TaskFlow. Understand connection pools and inspect generated SQL.

### G. Spring Security, JWT, OAuth2, OIDC, Google login — project + playground

- Security architecture, SecurityFilterChain, authentication vs authorization.
- AuthenticationManager/Provider, UserDetails/UserDetailsService, PasswordEncoder/BCrypt.
- JWT structure/signing/validation; access and refresh tokens; custom JWT filter and filter order; stateless auth.
- RBAC, method-level security, CORS vs CSRF, session vs token auth, expiry/refresh/logout/revocation trade-offs.
- Password reset, email verification, account locking.
- OAuth 2.0 terminology, Authorization Code Flow, PKCE, OIDC, client vs resource server.
- ID token vs access token; scopes, claims, state, nonce, redirect URI/callback; discovery/JWKS; SSO.
- Client Credentials Flow; Google Cloud OAuth client setup; Google login; local user mapping; safe identity linking; local role assignment; Angular integration; secrets and redirect URI protection.

**Plan:** Implement local registration/login, JWT, resource server validation and RBAC in TaskFlow. Add Google OIDC later. Learn custom JWT filter ordering in a playground while preferring the supported resource-server approach for the production-style project. Learn refresh/revocation and password-reset workflows conceptually, then implement only if time permits.

### H. Testing — project core

- JUnit 5, Mockito annotations/stubbing/verification/ArgumentCaptor/assertThrows.
- Service unit tests; controller tests; `@WebMvcTest`/MockMvc; `@DataJpaTest`; `@SpringBootTest`; integration tests.
- Testcontainers; WireMock fundamentals; JaCoCo.

**Plan:** Write service/controller/persistence tests in TaskFlow. Add Testcontainers once Docker is introduced. Learn WireMock with an external-service test, and use JaCoCo as a reporting tool if useful. Focus on test quality and important failure cases.

### I. Redis and caching — playground first; project only if justified

- Cache hit/miss, eviction/invalidation, Redis architecture and data structures.
- Spring Cache, `@Cacheable`, `@CachePut`, `@CacheEvict`, TTL, cache-aside, distributed caching.
- Redis rate limiting, distributed locks and risks, cache stampede, Pub/Sub.

**Plan:** Learn Redis basics with a small playground. Add caching or rate limiting to TaskFlow only after identifying a concrete need. Understand invalidation/consistency trade-offs.

### J. Microservices and Spring Cloud — project architecture + playground

- Monolith/modular monolith/microservices trade-offs; boundaries/decomposition; database per service/data ownership.
- API Gateway; Spring Cloud Gateway; sync vs async; RestClient/OpenFeign.
- Service discovery, Eureka, centralized config, client-side load balancing.
- Timeouts, retries/backoff, circuit breaker, Resilience4j, fallbacks, bulkhead.
- Distributed transactions, Saga choreography/orchestration, Transactional Outbox.
- Service-to-service auth, gateway JWT validation/token propagation, distributed tracing.

**Plan:** TaskFlow starts with Auth and Task services, each owning data. Add Gateway and resilience when the services are working. Learn Eureka, Config Server, Feign, Saga, and service discovery with a playground or conceptual diagrams unless a clear project requirement appears.

### K. Kafka — playground first, TaskFlow later with notification use case

- Event-driven architecture and sync/async trade-offs.
- Brokers, topics, partitions, producers, consumers, consumer groups, offsets.
- Replication/acks; message keys/ordering; serialization/schema evolution.
- Spring Kafka, consumer lag, retries/DLT, idempotent consumers.
- At-most-once/at-least-once/exactly-once concepts; Kafka transactions and limitations; Outbox.

**Plan:** Learn concepts in a small producer/consumer exercise if required for interview preparation. Integrate Kafka into TaskFlow only for a real asynchronous workflow such as task-assignment notifications. Start with failure/retry handling and idempotency.

### L. MongoDB — standalone playground

- SQL vs NoSQL; architecture; collections/documents/BSON; CRUD.
- Embedded vs referenced documents; aggregation pipeline; indexes.
- Spring Data MongoDB/MongoRepository; schema design; transaction trade-offs.

**Plan:** Use a separate MongoDB playground. Do not force MongoDB into the relational task/project domain.

### M. WebSockets and real-time communication — standalone playground unless feature requires it

- WebSocket lifecycle; REST vs WebSocket vs SSE.
- Spring WebSocket, STOMP, SockJS purpose/fallback, broker concepts.
- Broadcasting/private messaging; authentication/authorization; Angular reconnect handling.

**Plan:** Do not add WebSockets to TaskFlow MVP. Build a compact standalone Spring Boot + Angular playground (for example, private notifications or chat) to learn the complete flow and security.

### N. Production engineering and system design — project + interview study

- SLF4J/Logback, structured logs, levels, correlation IDs, centralized logging concepts.
- Actuator, health/readiness/liveness, Micrometer, metrics, OpenTelemetry, tracing.
- Graceful shutdown, secrets/config management.
- Scaling, load balancing, availability, fault tolerance, recovery, pools/resource limits.
- SOLID, common design patterns, Clean Architecture/separation of concerns.
- CAP, eventual consistency, basic sharding, system design process and trade-offs.

**Plan:** Add Actuator, sensible logs, health endpoints, configuration/secrets, and basic observability to TaskFlow. Learn deeper tracing/metrics and distributed-system concepts through focused exercises and interview design practice. Do not make Kubernetes a prerequisite.

### O. AI/LLM integration — later project feature + playground

- LLM fundamentals, tokens/context windows, provider API, Spring AI, prompt engineering.
- Structured output, tool/function calling, embeddings, vector database, RAG.
- Ingestion/chunking, similarity/semantic search, hybrid search, metadata filtering, evaluation.
- Prompt injection/guardrails, PII handling, streaming, token/latency/cost management.

**Plan:** First add a simple structured-output LLM feature in AI Service. Add RAG/vector search only for a task-context retrieval feature. Cover security, validation, latency, cost, and evaluation—not just the happy-path API call.

## 8. Interview preparation plan

Interview preparation runs alongside learning; it is not postponed until the project is finished. Do not make this a separate calendar block with a prescribed number of minutes. Attach interview practice to each topic as it is learned and to each feature as it is implemented.

### Repeatable learning-and-interview loop

For each important concept:
1. Learn the mental model and why the concept exists.
2. Explain it aloud without notes.
3. Implement a small example in TaskFlow or the appropriate playground.
4. Test a success case and at least one failure/edge case.
5. Answer interview questions about the concept, internals, trade-offs, and common mistakes.
6. Record the status in the progress ledger and revisit it when an explanation or implementation is weak.

For each TaskFlow feature:
1. Explain the requirement and expected API/data flow.
2. Implement the smallest useful vertical slice.
3. Add tests and verify failure/authorization cases.
4. Explain the design choices and alternatives.
5. Update the README/project notes so the work can be discussed in an interview.

### Core interview areas

**Java:** Collections/HashMap, equals/hashCode, generics, streams, exceptions, immutability, concurrency, thread pools, CompletableFuture.

**Spring:** IoC/DI, bean lifecycle/scopes, auto-configuration, MVC request lifecycle, filters/interceptors, configuration/profiles, transactions, validation, exception handling.

**JPA/SQL:** entity states, persistence context, dirty checking, lazy/eager, N+1, fetch join/EntityGraph, cascade/orphan removal, transactions/isolation, indexes/EXPLAIN, joins and query design.

**Security:** authentication vs authorization, SecurityFilterChain, JWT signing/validation/expiry, refresh trade-offs, OAuth2 vs OIDC, CSRF vs CORS, RBAC, resource server.

**Testing:** unit vs integration tests, Mockito stubbing/verification, MockMvc, DataJpaTest, test isolation, external-service mocking.

**Microservices:** service boundaries, database per service, synchronous vs asynchronous calls, partial failure, timeout/retry/circuit breaker, idempotency, eventual consistency, Saga/Outbox, Kafka delivery semantics.

**Project deep dive:** Be able to explain architecture, request flow, login flow, token validation, task ownership, schema, key endpoints, error handling, test strategy, one bug/debugging story, one performance concern, and trade-offs. Do not claim a feature is complete unless it works and can be demonstrated.

## 9. How to work through the roadmap

This roadmap is deliberately **step-by-step, not time-bound**. Do not assign a number of days or hours to a phase, and do not treat the phase labels as deadlines. The next step depends on demonstrated understanding and the previous step's definition of done.

Use this repeatable cycle:

1. **Understand:** Read/learn the concept and ask for an explanation of what it is, why it exists, how it works internally, when to use it, and what can go wrong.
2. **Demonstrate:** Work through a small example before adding it to the main project.
3. **Implement:** Apply it to the relevant TaskFlow service only when the feature needs it; otherwise use the named playground.
4. **Test:** Cover normal behavior, invalid input, failure conditions, and security boundaries where relevant.
5. **Explain:** Give an interview-style explanation without notes, including trade-offs and alternatives.
6. **Record:** Update the progress ledger and select the next smallest actionable task.

Do not move to a new major technology just because the previous lesson is complete. Follow the project dependency order and the feature's actual needs. At the same time, do not over-study a concept after the stated definition of done has been met; deepen it through the next implementation and interview practice.

## 10. Milestone-based progression (no calendar dates)

### Milestone A — Spring Boot and JPA foundation

Complete the prerequisite sequence in Section 5. The exit condition is the ability to independently build and explain a small Spring Boot REST/JPA example, including validation, errors, basic persistence, and tests.

### Milestone B — Microservice foundations exist

Create separate Auth Service and Task Service applications with independent configuration, ports, builds, and data ownership. Each starts and can be tested independently. Do not create empty AI or Notification services.

### Milestone C — First useful Task Service feature

Complete task CRUD with MySQL, migrations, DTOs, validation, errors, pagination/filtering as appropriate, and meaningful tests. Be able to explain the generated SQL and transaction boundaries.

### Milestone D — Authentication and secure end-to-end flow

Complete registration/login in Auth Service, signed access-token issuance, Task Service JWT validation, and user-scoped task authorization. Verify both successful and rejected requests.

### Milestone E — Usable, documented application

Add API documentation, Postman collection, Angular integration, and the essential logging/health checks. A user should be able to authenticate and manage only their own tasks through the application.

### Milestone F — Reproducible local environment

Add Dockerfiles and Docker Compose after the core application works locally. Confirm that the services and their database dependencies can be started reproducibly using documented configuration.

### Milestone G — Advanced backend capabilities

Choose the next capability based on an actual feature or a learning gap: API Gateway/resilience, Kafka-based notification workflow, Redis caching/rate limiting, or another relevant capability. Do not attempt to add every technology simultaneously.

### Milestone H — AI feature

Add AI Service when the core task data and authorization flow are stable. Implement a useful LLM feature with structured output and validation. Add embeddings/vector storage/RAG only when the selected feature requires retrieval over stored task context.

### Milestone I — Interview-ready project and continued learning

Be able to explain and demonstrate the working system, its service boundaries, authentication flow, data model, tests, failure handling, and technology trade-offs. Continue the remaining checklist topics in the playground or through justified project features.

**Job-application rule:** Start applying once the minimum employability milestone in Section 11 is met. Do not wait for Milestones F–I or for every checklist topic to be completed. The user has a near-term job-readiness goal, but the learning sequence itself has no calendar deadlines.

## 11. Definition of job-ready minimum vs continued learning

### Minimum employability milestone — do not delay applications beyond this without a strong reason

- Can build a Spring Boot REST API from a blank project.
- Understands IoC/DI, beans, MVC request flow, DTOs, validation, and exception handling.
- Can model a relational database and write joins/aggregations/basic indexes.
- Can implement JPA persistence and explain transactions, persistence context, lazy loading, and N+1.
- Can explain and implement basic Spring Security/JWT authentication and authorization.
- Can write service unit tests and basic integration/controller tests.
- Can independently run and debug the two core services.
- Can explain TaskFlow architecture and demonstrate a working end-to-end use case.

### Continue learning after reaching that milestone

- Google OAuth2/OIDC and refresh-token lifecycle details.
- Kafka, Redis, MongoDB, WebSockets, advanced microservices patterns.
- Advanced observability, distributed tracing, performance tuning, and system design depth.
- Spring AI/RAG, if not already implemented as the selected differentiator.
- Cloud deployment and broader DevOps topics.

## 12. Rules for the AI assistant continuing this plan

When another AI assistant receives this document, it should:

1. Treat the user as someone who has completed the Core Java refresh, not as a Java beginner.
2. Start with the ordered Spring Boot foundations and JPA prerequisite steps, then begin TaskFlow. Do not ask the user to finish the whole syllabus first.
3. Respect the microservices-from-day-one decision: start with Auth Service and Task Service as distinct applications with distinct data ownership. Do not recommend building a monolith and splitting it later.
4. Keep AI Service and Notification Service for later, when their first features are ready. Do not scaffold empty services.
5. Do not add Kafka, Redis, Docker Compose, WebSockets, MongoDB, Kubernetes, or other technologies just to tick boxes. Use them only when justified by a TaskFlow feature or teach them in the separate playground.
6. Ensure every checklist subject is covered somewhere. A topic being outside TaskFlow means it belongs in a playground or conceptual/interview session, not that it is skipped.
7. Teach internals and trade-offs. For each new topic, explain the mental model, execution flow, common failures, and interview questions before/while implementing it.
8. Give one or a small number of actionable next tasks at a time. Include expected result and a definition of done.
9. Ask the user to write code and reason through it; review their implementation and explain bugs instead of replacing everything with a complete solution immediately.
10. Maintain a progress ledger with statuses such as `Not started`, `Learning`, `Implemented in TaskFlow`, `Practised in playground`, `Interview-ready`, and `Needs revision`.
11. Keep the roadmap sequence-based and adaptable. Do not assign fixed days, dates, weeks, hours, or calendar deadlines to the learning steps.
12. Never invent professional experience or encourage the user to claim technologies/features they cannot explain or demonstrate.
13. At the end of a learning session, provide a short recap, questions to test understanding, and the next concrete task.

## 13. Initial next actions

The next assistant session should begin with **Step 1: Spring Framework fundamentals — IoC, Dependency Injection, Beans, ApplicationContext, component scanning, bean lifecycle, and constructor injection**.

Teach the concepts with a small example, explain the internal flow, then give the user a hands-on exercise and a clear definition of done. Do not attach a day number or duration.

Proceed through the prerequisite sequence (Spring Boot/MVC, REST, SQL, JPA/Hibernate, Maven/testing, consolidation). Once the user meets the readiness criteria, create the Auth Service and Task Service skeletons as separate applications and begin the first Task Service vertical slice. Continue teaching advanced internals alongside implementation. Keep AI Service and Notification Service for later, feature-driven additions.

---

## Source documents used to prepare this roadmap

- `java_backend_3_yoe_learning_checklist.md` — the user's complete Java backend learning checklist, priority guidance, and suggested implementation topics.
- `Ansuman_Panigrahi_3years_Experience_Java_Angular_Developer.pdf` — the user's resume and stated experience/skills/project claims.

This roadmap organizes those materials around the user's clarified preference: Spring Boot and JPA foundations first, microservices from the beginning, feature-driven infrastructure, and a separate playground for topics that do not belong in the TaskFlow product.
