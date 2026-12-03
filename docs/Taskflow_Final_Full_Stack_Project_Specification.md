# TASKFLOW ENTERPRISE

## Full-Stack Project & Learning Specification

**Angular · Java 21 · Spring Boot · MySQL · Microservices · Kafka ·
Docker · CI/CD · Kubernetes**

*A practical, interview-oriented project for a developer targeting 3 YOE
full-stack roles.*

------------------------------------------------------------------------

## 1. Purpose and working rules

Taskflow is the single project we will use to strengthen full-stack
engineering skills. The objective is not to build an unnecessarily large
enterprise platform; it is to demonstrate the important skills expected
of a developer who can contribute to an Angular + Java/Spring Boot
application and understand its delivery and runtime environment.

-   No timelines, deadlines, or artificial daily targets.
-   Implementation-first for important job skills. Advanced topics
    receive focused theory and interview preparation unless a small
    practical exercise adds clear value.
-   We will not build a monolith and later dismantle it. The project
    starts with a small, deliberate microservices architecture.
-   Use existing Angular knowledge. Do not spend time re-learning
    Angular fundamentals, NgRx, RxJS, Signals, or basic frontend
    tooling.
-   Prefer free and local tooling. Do not require paid cloud
    infrastructure.
-   Do not add technologies merely to make the architecture look
    impressive. Every component must serve a feature or learning
    objective.
-   This specification is the source of truth. Any scope change should
    be agreed and reflected here.

## 2. Product scope

Taskflow is a multi-user task and project management application. Users
can authenticate, create or join projects, manage tasks, collaborate
with teammates, and receive notifications.

### Core user-facing capabilities

-   Registration, login, logout, profile management, and Google sign-in.
-   JWT-based authentication with refresh-token handling and role-based
    access control.
-   Projects, teams, memberships, and project-level roles.
-   Tasks with title, description, status, priority, assignee, due date,
    tags, and filtering/search.
-   Comments and a basic activity history for important task changes.
-   In-app notifications triggered by relevant events.
-   Angular UI integrated with backend APIs; retain and extend the
    existing app rather than rebuilding it.

## 3. Target architecture

Use three small Spring Boot services, an API Gateway, MySQL, and Kafka.
Keep service boundaries understandable and avoid unnecessary
infrastructure.

  -----------------------------------------------------------------------
  Component                           Responsibility
  ----------------------------------- -----------------------------------
  Angular frontend                    User interface; communicates with
                                      backend through the API Gateway.

  API Gateway                         Single backend entry point; routes
                                      requests to the relevant service.

  Auth Service                        Registration, credentials, login,
                                      JWT/refresh tokens, roles, user
                                      identity, Google OAuth2/OIDC login.

  Task Service                        Projects, teams, memberships,
                                      tasks, assignments, comments, task
                                      search and updates.

  Notification Service                Consumes Kafka events and creates
                                      in-app notifications; exposes APIs
                                      for notification retrieval.

  MySQL                               Persistent relational storage.
                                      Services own their data; avoid
                                      direct cross-service table access.

  Kafka                               Asynchronous event transport
                                      between services, initially focused
                                      on task-related notifications.
  -----------------------------------------------------------------------

**Communication model:** synchronous REST for request/response
operations; Kafka events for asynchronous work such as task assignment
or comment notifications. Start with a local Docker Compose environment.

## 4. Practical implementation requirements

### A. Java 21 and Spring Boot

-   Java essentials used in production code: OOP, interfaces,
    collections, generics, streams, exceptions, records, Optional, and
    concurrency fundamentals.
-   Spring IoC/DI, beans, configuration, profiles, Maven, and
    application properties.
-   REST API design, DTOs, request validation, consistent error
    responses, pagination, sorting, and API documentation with
    OpenAPI/Swagger.
-   Spring Data JPA/Hibernate: entity mapping, relationships, lazy/eager
    loading, persistence context, dirty checking, transactions, and
    query methods.
-   Spring Security: password hashing, JWT access/refresh tokens, RBAC,
    method-level security, CORS/CSRF fundamentals, and Google
    OAuth2/OIDC login.
-   Testing with JUnit 5, Mockito, MockMvc, and integration tests. Use
    Testcontainers where it materially improves database integration
    testing.
-   WebSockets or server-sent updates only if needed for a meaningful
    live-update feature; do not let this delay core delivery.

### B. MySQL and database engineering

These are core practical skills, not optional interview-only topics.

-   Design normalized relational schemas, primary/foreign keys,
    constraints, and appropriate relationships.
-   Write joins, subqueries, aggregations, CTEs, and pagination queries.
-   Create single-column and composite indexes; understand column order
    and selectivity.
-   Use `EXPLAIN` to inspect query plans and demonstrate how an index
    changes query execution.
-   Implement and call stored procedures; understand parameters, result
    sets, and when a procedure is or is not appropriate.
-   Implement transactions and understand ACID, isolation levels,
    locking, deadlocks, and optimistic/pessimistic locking.
-   Use views where useful; understand triggers and their trade-offs.
-   Configure connection pooling with HikariCP and manage schema changes
    with Flyway migrations.
-   Understand replication, partitioning, and sharding conceptually; no
    cluster-building exercise is required.

### C. Microservices and Kafka

-   Build and run the Auth, Task, and Notification services
    independently.
-   Define service responsibilities and API contracts; avoid sharing
    database tables across services.
-   Use REST for synchronous service communication where needed.
-   Run Kafka locally and implement a real event flow: Task Service
    publishes an event; Notification Service consumes it and persists a
    notification.
-   Work with topics, partitions, keys, offsets, producers, consumers,
    consumer groups, and delivery semantics.
-   Implement practical error handling: retries, dead-letter topic
    (DLT), idempotent consumer behavior, and duplicate-event protection.
-   Understand eventual consistency and service failure behavior.
-   Learn the outbox pattern and Saga pattern through focused examples
    or a small implementation only if it fits the project naturally.

### D. Docker and local environment

-   Write Dockerfiles for the Angular frontend and each Spring Boot
    service.
-   Use multi-stage builds, image layers/cache, `.dockerignore`,
    environment configuration, and non-root runtime practices where
    practical.
-   Use Docker Compose to run the application stack: frontend, services,
    MySQL, Kafka, and supporting components.
-   Understand port mapping, container networking, service DNS,
    persistent volumes, logs, health checks, and container
    troubleshooting.
-   Build and tag images consistently; publish to GitHub Container
    Registry (GHCR).

### E. CI/CD and Kubernetes

-   Create GitHub Actions workflows for build, test, and quality checks.
-   Build Docker images and publish them to GHCR after successful
    checks.
-   Use repository secrets and environment variables correctly; never
    commit credentials.
-   Deploy the services locally to Minikube using `kubectl`.
-   Practically use Pods, Deployments, Services, ConfigMaps, Secrets,
    readiness/liveness probes, resource requests/limits, rollout status,
    and rollback.
-   Understand Ingress, persistent volumes/claims, scaling, and Helm;
    implement only the pieces needed for the local deployment.
-   Know the purpose of Jenkins and how a Jenkins pipeline compares with
    GitHub Actions; no separate Jenkins infrastructure is required.

### F. Observability and reliability

-   Use Spring Boot Actuator and structured application logging.
-   Include useful request/error context and correlation identifiers
    where practical.
-   Expose application metrics with Micrometer; connect Prometheus and
    Grafana locally if the setup remains lightweight.
-   Understand health checks, timeouts, retries/backoff, circuit
    breakers, rate limiting, and idempotency.
-   Understand the purpose of distributed tracing and OpenTelemetry;
    implement a basic trace only if it can be done without distracting
    from core features.

## 5. Theory and interview coverage

The following topics must be understood well enough to explain
trade-offs, common failure modes, and practical use cases. They do not
all require a full production implementation.

  -----------------------------------------------------------------------
  Topic                               Expected depth
  ----------------------------------- -----------------------------------
  Microservice design                 Service boundaries,
                                      database-per-service, REST vs
                                      events, API Gateway, service
                                      discovery, synchronous vs
                                      asynchronous communication.

  Distributed data                    Eventual consistency, Saga, outbox
                                      pattern, idempotency, duplicate
                                      delivery, ordering, and failure
                                      recovery.

  Kafka internals                     Broker, replication, partitions,
                                      offsets, retention, consumer
                                      rebalancing, delivery semantics,
                                      and scaling consumers.

  Kubernetes                          Control plane concepts, scheduling,
                                      self-healing, service discovery,
                                      Ingress, storage, scaling, and
                                      deployment strategies.

  JVM and concurrency                 Heap/stack, garbage collection
                                      basics, thread pools,
                                      synchronization, virtual threads,
                                      and when concurrency matters.

  Database scale                      Replication, partitioning,
                                      sharding, indexing trade-offs,
                                      isolation anomalies, and deadlock
                                      handling.

  Security                            OAuth2 vs OIDC, JWT trade-offs,
                                      access vs refresh tokens, CSRF,
                                      CORS, password storage, and common
                                      web vulnerabilities.

  Resilience/observability            Timeouts, retries, circuit
                                      breakers, bulkheads, metrics, logs,
                                      traces, and incident diagnosis.
  -----------------------------------------------------------------------

## 6. Implementation order and completion gates

Follow this sequence to avoid building infrastructure before the
application needs it. Each stage has a clear completion gate. The
sequence is not a calendar or deadline.

### Stage 1 --- Repository and service skeleton

-   Create a clean repository structure for Angular, API Gateway, Auth
    Service, Task Service, and Notification Service.
-   Create Spring Boot service skeletons, shared conventions,
    configuration profiles, and health endpoints.
-   **Completion gate:** all services start independently and expose
    health endpoints.

### Stage 2 --- Database and core task domain

-   Design MySQL schemas and Flyway migrations for users, projects,
    memberships, tasks, comments, and notifications.
-   Implement Task Service CRUD, validation, pagination, filtering, and
    relationships.
-   Add practical SQL exercises: joins, indexes, `EXPLAIN`, stored
    procedure, and transaction handling against project data.
-   **Completion gate:** core task/project workflows work through REST
    APIs and database migrations recreate the schema.

### Stage 3 --- Authentication and authorization

-   Implement registration/login, password hashing, JWT access and
    refresh tokens, logout/refresh behavior, and RBAC.
-   Integrate Google OAuth2/OIDC login using Spring Security.
-   Protect Task Service endpoints and validate user/project
    permissions.
-   **Completion gate:** unauthenticated and unauthorized access is
    rejected; permitted roles can perform their allowed actions.

### Stage 4 --- Frontend integration

-   Connect the existing Angular application to the gateway and backend
    APIs.
-   Implement login, Google sign-in, projects, task management,
    comments, and notification views.
-   **Completion gate:** a user can complete the main workflows through
    the UI.

### Stage 5 --- Kafka event flow

-   Publish task-created, task-assigned, or comment-created events from
    Task Service.
-   Consume events in Notification Service and persist in-app
    notifications.
-   Add retry/DLT handling and idempotency for the consumer.
-   **Completion gate:** a task action produces a notification
    asynchronously, and duplicate/retried events do not create duplicate
    notifications.

### Stage 6 --- Testing and code quality

-   Add unit tests for service logic and security-sensitive behavior.
-   Add controller tests and integration tests for important database
    workflows.
-   Add tests for Kafka event handling where practical.
-   **Completion gate:** critical workflows are covered by repeatable
    automated tests.

### Stage 7 --- Docker and Compose

-   Containerize the frontend and each backend service.
-   Create a Compose stack for the complete local environment, including
    MySQL and Kafka.
-   Verify configuration, networking, volumes, startup dependencies,
    logs, and health checks.
-   **Completion gate:** a clean environment can start the application
    stack using the documented Compose workflow.

### Stage 8 --- CI/CD

-   Create GitHub Actions workflows to build and test the application.
-   Build and publish versioned images to GHCR.
-   Keep secrets outside source control and document the pipeline.
-   **Completion gate:** a code push or pull request triggers automated
    validation; the intended branch/workflow publishes images.

### Stage 9 --- Kubernetes and observability

-   Deploy the services to local Minikube using manifests or Helm where
    appropriate.
-   Configure Deployments, Services, ConfigMaps, Secrets, probes, and
    resource settings.
-   Practice rollout, rollback, logs, and basic troubleshooting.
-   Add Actuator/Micrometer and a lightweight Prometheus/Grafana setup
    if practical.
-   **Completion gate:** the application runs locally on Kubernetes and
    basic health/metrics can be inspected.

### Stage 10 --- Hardening and interview review

-   Review security, validation, SQL performance, error handling,
    retries, and service failure behavior.
-   Prepare architecture diagrams and explain the major design decisions
    and trade-offs.
-   Practice project-based interview questions and troubleshooting
    scenarios.
-   **Completion gate:** you can explain the system end-to-end,
    demonstrate the key flows, and justify the main engineering choices.

## 7. Suggested repository structure

``` text
taskflow/
  frontend/                 # Angular application
  backend/
    api-gateway/
    auth-service/
    task-service/
    notification-service/
  infrastructure/
    docker/
    compose/
    kafka/
    kubernetes/
  docs/
    architecture/
    api/
    decisions/
  .github/
    workflows/
  README.md
```

## 8. Tools and cost constraints

  -----------------------------------------------------------------------
  Purpose                             Tooling
  ----------------------------------- -----------------------------------
  Frontend                            Existing Angular application and
                                      current toolchain.

  Backend                             Java 21, Spring Boot, Maven, Spring
                                      Security, Spring Data JPA.

  Database                            MySQL Community 8.4, Flyway,
                                      database client of choice.

  Messaging                           Kafka in a local KRaft-based setup;
                                      no ZooKeeper-based legacy tutorial
                                      setup.

  Containers                          Docker Engine and Docker Compose
                                      locally.

  CI/CD and registry                  GitHub Actions and GHCR, staying
                                      within applicable free quotas.

  Kubernetes                          Minikube and `kubectl` locally;
                                      Helm when useful.

  Testing                             JUnit 5, Mockito, MockMvc,
                                      Testcontainers where useful.

  Observability                       Actuator, Micrometer, Prometheus,
                                      Grafana; OpenTelemetry concepts.

  Source control                      Git and GitHub.
  -----------------------------------------------------------------------

The local development environment is the primary target. Cloud
deployment is not required for project completion. Do not introduce paid
infrastructure or services without discussing the cost and benefit
first.

## 9. Explicitly out of scope

-   Building a monolith first and later migrating it into microservices.
-   More than the three planned business services unless a real
    requirement justifies another service.
-   A custom OAuth2 identity provider or custom cryptographic/token
    implementation.
-   Production-scale multi-broker Kafka operations, complex cluster
    administration, or advanced Kafka Streams.
-   Cloud-managed Kubernetes, EKS/AKS, paid databases, or paid
    monitoring platforms.
-   Deep Kubernetes administration, service mesh, and complex
    multi-cluster networking.
-   Sharding/replication lab environments; learn the concepts and
    trade-offs instead.
-   Unrelated toy projects or rebuilding the existing Angular frontend
    from scratch.

## 10. Final competency checklist

### Application engineering

-   [ ] Design and implement REST APIs using Spring Boot.
-   [ ] Build secure authentication and role/permission checks.
-   [ ] Map relational data correctly with JPA and write efficient SQL.
-   [ ] Write meaningful unit, controller, and integration tests.
-   [ ] Integrate an Angular frontend with multiple backend services.

### Distributed backend

-   [ ] Explain service boundaries and service-to-service communication.
-   [ ] Publish and consume Kafka events reliably.
-   [ ] Handle retries, duplicate events, and consumer failures.
-   [ ] Explain eventual consistency, outbox, and Saga patterns.

### Delivery and operations

-   [ ] Build and run the stack with Docker Compose.
-   [ ] Explain and demonstrate a GitHub Actions CI pipeline.
-   [ ] Publish and use versioned container images.
-   [ ] Deploy and troubleshoot the application on local Kubernetes.
-   [ ] Inspect application health, logs, and basic metrics.

### Database and interview readiness

-   [ ] Use indexes and `EXPLAIN` to reason about query performance.
-   [ ] Create and call a stored procedure.
-   [ ] Explain transactions, isolation, locks, and deadlocks.
-   [ ] Discuss trade-offs and failure scenarios in the architecture.
-   [ ] Walk through the project confidently from browser request to
    database/event processing.

## 11. How we will work through this specification

-   Work stage by stage and do not jump ahead until the current
    completion gate is met.
-   Before a new topic, explain what problem it solves and where it fits
    in Taskflow.
-   Use official documentation for setup and version-sensitive details;
    guide through the relevant steps rather than dumping unexplained
    scripts.
-   When implementing, explain the important code and decisions, then
    work through implementation with review and debugging support.
-   For advanced concepts, provide concise architecture explanations,
    practical examples, trade-offs, and interview questions rather than
    forcing a large implementation.
-   Keep the project scope stable. If a topic is low-value for the
    target role, explicitly classify it as theory/interview coverage
    instead of expanding the project.

------------------------------------------------------------------------

**END OF PROJECT SPECIFICATION**
