# Java Backend --- 3 YOE Learning Checklist

**Target:** Java + Angular full-stack roles (approximately 3 years of
experience)\
**Approach:** Learn by building a small microservices-based application
progressively. Do not build a large monolith and split it later.
Introduce services and infrastructure only when the relevant concepts
are understood.

## How to use this checklist

-   **Core** --- Learn deeply and implement. These topics matter most
    for backend interviews and day-to-day development.
-   **Practical** --- Implement a focused example and understand common
    failure cases.
-   **Conceptual** --- Understand the design, trade-offs and interview
    questions; implement only a small demonstration where useful.
-   You do not need to finish every advanced topic before applying for
    jobs.

------------------------------------------------------------------------

## 0. Java Skills Refresh

You already know Java fundamentals, so use this as a targeted revision
rather than restarting Java from scratch.

-   [ ] Collections Framework: List, Set, Map, Queue, HashMap internals
-   [ ] equals() and hashCode()
-   [ ] Generics
-   [ ] Streams API and common collectors
-   [ ] Optional
-   [ ] Exception handling and custom exceptions
-   [ ] Immutability and records
-   [ ] Functional interfaces and lambdas
-   [ ] Multithreading fundamentals
-   [ ] ExecutorService, thread pools and CompletableFuture
-   [ ] Synchronization, race conditions and thread safety
-   [ ] Virtual threads: use cases and limitations

**Depth:** Core Java concepts should be interview-ready. Prioritize
Collections, Streams, exceptions and concurrency.

## 1. Maven

-   [x] Maven project structure and `pom.xml`
-   [x] Dependencies and transitive dependencies
-   [x] Dependency scopes
-   [x] Maven lifecycle: validate, compile, test, package, verify,
    install, deploy
-   [x] Maven plugins and goals
-   [x] Dependency management and version management
-   [x] Maven Wrapper (`mvnw`)
-   [x] JAR vs WAR
-   [x] Multi-module Maven project fundamentals

**Depth:** Core --- understand the lifecycle and be able to troubleshoot
dependency/build issues.

## 2. Spring Framework & Spring Boot

-   [x] IoC and Dependency Injection
-   [x] Beans and ApplicationContext
-   [x] Bean lifecycle and scopes
-   [x] `@Component`, `@Service`, `@Repository`, `@Controller`,
    `@RestController`
-   [x] Constructor injection vs field injection
-   [x] Spring Boot auto-configuration and starters
-   [x] Embedded server (Tomcat)
-   [x] `application.properties` / `application.yml`
-   [x] Spring Profiles
-   [ ] `@ConfigurationProperties`
-   [ ] Spring MVC architecture
-   [ ] DispatcherServlet and request lifecycle
-   [ ] Filters vs Interceptors
-   [ ] `@Async` and `@Scheduled` fundamentals
-   [ ] Spring application events fundamentals

**Depth:** Core --- implement a service and understand how a request
moves through Spring.

## 3. REST API Development

-   [ ] REST principles and resource-oriented API design
-   [ ] HTTP methods, status codes and headers
-   [ ] `@RequestBody`, `@PathVariable`, `@RequestParam`
-   [ ] `ResponseEntity`
-   [ ] Request DTOs and response DTOs
-   [ ] Entity vs DTO
-   [ ] Bean Validation: `@Valid` and custom validators
-   [ ] Global exception handling: `@RestControllerAdvice`
-   [ ] Custom exceptions and consistent error responses
-   [ ] Pagination and sorting (`Pageable`)
-   [ ] Filtering and searching
-   [ ] API versioning approaches
-   [ ] Idempotency and idempotency keys
-   [ ] CORS
-   [ ] File upload and download
-   [ ] Content negotiation
-   [ ] HTTP caching and ETags fundamentals
-   [ ] API rate limiting concepts
-   [ ] Security headers and API security basics

**Depth:** Core --- build well-designed APIs and handle validation,
errors and edge cases.

## 4. API Documentation & API Testing Tools

-   [ ] OpenAPI Specification
-   [ ] Swagger UI and Swagger tooling
-   [ ] Springdoc OpenAPI
-   [ ] `@Operation`, `@ApiResponse`
-   [ ] `@Schema`, `@Parameter`
-   [ ] Document request/response DTOs and error responses
-   [ ] Document JWT Bearer authentication
-   [ ] Postman collections and environments
-   [ ] API testing with positive, negative and boundary cases
-   [ ] API contract fundamentals

**Depth:** Core --- document every API you build and maintain a useful
Postman collection.

## 5. SQL, MySQL, JPA & Hibernate

### SQL and database fundamentals

-   [ ] SELECT, INSERT, UPDATE, DELETE
-   [ ] Joins, subqueries, aggregations and GROUP BY
-   [ ] Window functions fundamentals
-   [ ] Database normalization and denormalization
-   [ ] Primary keys, foreign keys and constraints
-   [ ] Indexes: single and composite
-   [ ] Query execution plans and `EXPLAIN`
-   [ ] ACID properties
-   [ ] Transactions and rollback
-   [ ] Isolation levels and common anomalies
-   [ ] JDBC fundamentals

### JPA, Hibernate and Spring Data JPA

-   [ ] JPA vs Hibernate vs Spring Data JPA
-   [ ] Entity mapping and annotations
-   [ ] Entity lifecycle
-   [ ] One-to-One, One-to-Many and Many-to-Many
-   [ ] Owning side and `mappedBy`
-   [ ] Cascade types and orphan removal
-   [ ] Lazy vs eager loading
-   [ ] JPQL, native queries and derived query methods
-   [ ] Persistence Context and dirty checking
-   [ ] First-level cache; second-level cache concepts
-   [ ] N+1 query problem
-   [ ] Fetch Join and EntityGraph
-   [ ] Projections and DTO queries
-   [ ] `@Transactional` and transaction boundaries
-   [ ] Optimistic vs pessimistic locking
-   [ ] Batch inserts/updates fundamentals
-   [ ] HikariCP and connection pooling
-   [ ] Database migrations with Flyway or Liquibase

**Depth:** Core --- this is one of the most important areas. Be able to
explain generated SQL, transaction boundaries and performance problems.

## 6. Spring Security, JWT, OAuth2, OIDC & Google Login

### Spring Security and application authentication

-   [ ] Spring Security architecture
-   [ ] `SecurityFilterChain`
-   [ ] Authentication vs authorization
-   [ ] AuthenticationManager and AuthenticationProvider
-   [ ] UserDetails and UserDetailsService
-   [ ] PasswordEncoder and BCrypt
-   [ ] JWT structure, signing and validation
-   [ ] Access tokens and refresh tokens
-   [ ] Custom JWT filter and filter-chain ordering
-   [ ] Stateless authentication
-   [ ] Role-Based Access Control (RBAC)
-   [ ] Method-level security (`@PreAuthorize`)
-   [ ] CORS vs CSRF
-   [ ] Session-based vs token-based authentication
-   [ ] Token expiry, refresh, logout and revocation trade-offs
-   [ ] Password reset, email verification and account locking concepts

### OAuth2, OIDC and Google Login

-   [ ] OAuth 2.0 purpose and terminology
-   [ ] Authorization Code Flow
-   [ ] PKCE
-   [ ] OpenID Connect (OIDC)
-   [ ] OAuth2 Client vs Resource Server
-   [ ] ID token vs access token
-   [ ] Scopes, claims, state and nonce
-   [ ] Redirect URI and callback handling
-   [ ] OIDC discovery and JWKS fundamentals
-   [ ] Single Sign-On (SSO) fundamentals
-   [ ] Client Credentials Flow and when it is used
-   [ ] Google Cloud Console OAuth client setup
-   [ ] Configure Google Login using Spring Security OAuth2 Client
-   [ ] Validate Google identity and retrieve user information
-   [ ] Find or create a local application user
-   [ ] Link Google identity to an existing account safely
-   [ ] Assign application roles locally; never trust Google login as an
    application role
-   [ ] Integrate Google Login with Angular
-   [ ] Decide between a server-side session and issuing application
    JWTs
-   [ ] Protect client secrets and configure allowed redirect URIs

**Depth:** Core --- implement username/password + JWT and Google Login.
Understand OAuth2/OIDC flows rather than implementing the protocol
yourself.

## 7. Unit Testing, Mockito & Integration Testing

-   [ ] JUnit 5
-   [ ] Mockito: `@Mock`, `@InjectMocks`
-   [ ] `when()` / `thenReturn()`
-   [ ] `verify()` and `ArgumentCaptor`
-   [ ] `assertThrows()`
-   [ ] Service-layer unit testing
-   [ ] Controller testing
-   [ ] `@WebMvcTest` and MockMvc
-   [ ] `@DataJpaTest`
-   [ ] `@SpringBootTest`
-   [ ] Integration testing
-   [ ] Testcontainers for database-backed tests
-   [ ] Mock external HTTP services with WireMock (fundamentals)
-   [ ] Code coverage with JaCoCo

**Depth:** Core --- write meaningful tests for service logic,
controllers and persistence. Focus on test quality, not chasing 100%
coverage.

## 8. Redis & Caching

-   [ ] Why caching is used; cache hit and miss
-   [ ] Cache eviction and invalidation
-   [ ] Redis architecture and common use cases
-   [ ] Redis data structures: strings, hashes, lists, sets, sorted sets
-   [ ] Spring Cache Abstraction
-   [ ] `@Cacheable`, `@CachePut`, `@CacheEvict`
-   [ ] TTL
-   [ ] Cache-aside pattern
-   [ ] Distributed caching
-   [ ] Redis-based rate limiting
-   [ ] Distributed locks: use cases and risks
-   [ ] Cache stampede basics
-   [ ] Redis Pub/Sub fundamentals

**Depth:** Practical --- implement caching and one Redis-backed rate
limiter. Understand invalidation and consistency trade-offs.

## 9. Microservices & Spring Cloud

### Architecture and communication

-   [ ] Monolith vs modular monolith vs microservices
-   [ ] Microservice boundaries and service decomposition
-   [ ] Database per service and data ownership
-   [ ] API Gateway purpose and responsibilities
-   [ ] Spring Cloud Gateway
-   [ ] Synchronous vs asynchronous inter-service communication
-   [ ] RestClient
-   [ ] OpenFeign
-   [ ] Service discovery concepts
-   [ ] Eureka Server / Client fundamentals
-   [ ] Centralized configuration concepts
-   [ ] Client-side load balancing

### Resilience and distributed data

-   [ ] Timeouts
-   [ ] Retries and exponential backoff
-   [ ] Circuit Breaker
-   [ ] Resilience4j
-   [ ] Fallbacks and their limitations
-   [ ] Bulkhead pattern
-   [ ] Distributed transactions and why they are difficult
-   [ ] Saga pattern: choreography vs orchestration
-   [ ] Transactional Outbox pattern
-   [ ] Service-to-service authentication
-   [ ] Gateway JWT validation and token propagation
-   [ ] Distributed tracing fundamentals

**Depth:** Strong concepts + practical implementation. Build a small
number of services with clear boundaries. Do not add Eureka, Config
Server or every Spring Cloud component unless the learning example needs
it.

## 10. Apache Kafka

-   [ ] Event-Driven Architecture
-   [ ] Synchronous vs asynchronous communication
-   [ ] Kafka architecture and brokers
-   [ ] Topics and partitions
-   [ ] Producers and consumers
-   [ ] Consumer groups
-   [ ] Offsets and offset commits
-   [ ] Replication and acknowledgements
-   [ ] Message keys and ordering
-   [ ] Serialization and schema evolution fundamentals
-   [ ] Spring Kafka
-   [ ] Consumer lag
-   [ ] Retries and Dead Letter Topics (DLT)
-   [ ] Idempotent consumers
-   [ ] Delivery semantics: at-most-once, at-least-once and exactly-once
    concepts
-   [ ] Kafka transactions and their limitations
-   [ ] Transactional Outbox integration concept

**Depth:** Practical basics + interview concepts. Implement one event
flow between services, including failure/retry handling.

## 11. MongoDB

-   [ ] SQL vs NoSQL and suitable use cases
-   [ ] MongoDB architecture
-   [ ] Collections, documents and BSON
-   [ ] CRUD operations
-   [ ] Embedded documents vs references
-   [ ] Aggregation Pipeline fundamentals
-   [ ] Indexing
-   [ ] Spring Data MongoDB
-   [ ] MongoRepository
-   [ ] Schema design and data modelling
-   [ ] MongoDB transactions: when they are needed and trade-offs

**Depth:** Fundamentals + CRUD. Do not spend time mastering advanced
MongoDB administration.

## 12. WebSockets & Real-Time Communication

-   [ ] WebSocket protocol and connection lifecycle
-   [ ] REST vs WebSocket vs Server-Sent Events (SSE)
-   [ ] Spring WebSocket
-   [ ] STOMP
-   [ ] SockJS: purpose and fallback concept
-   [ ] Message broker concepts
-   [ ] Broadcasting and private messaging
-   [ ] WebSocket authentication and authorization
-   [ ] Angular WebSocket integration and reconnect handling

**Depth:** Practical --- build a small real-time notification or
messaging feature.

## 13. Production Engineering & System Design

### Operating and observing services

-   [ ] Logging with SLF4J / Logback
-   [ ] Structured logging and log levels
-   [ ] Correlation IDs and request tracing
-   [ ] Centralized logging concepts
-   [ ] Spring Boot Actuator
-   [ ] Health checks and readiness/liveness concepts
-   [ ] Micrometer
-   [ ] Metrics and monitoring
-   [ ] OpenTelemetry fundamentals
-   [ ] Distributed tracing
-   [ ] Graceful shutdown
-   [ ] Secrets and configuration management

### Reliability and design

-   [ ] Horizontal scaling and load balancing
-   [ ] High availability and fault tolerance
-   [ ] Failure recovery
-   [ ] Connection pooling and resource limits
-   [ ] SOLID principles
-   [ ] Common design patterns used in backend applications
-   [ ] Clean Architecture and separation of concerns
-   [ ] CAP theorem and eventual consistency
-   [ ] Basic sharding concepts
-   [ ] System design fundamentals: requirements, APIs, data model,
    bottlenecks and trade-offs

**Depth:** Strong conceptual understanding plus practical observability
and troubleshooting.

## 14. AI / LLM Integration

-   [ ] LLM fundamentals
-   [ ] Tokens and context windows
-   [ ] OpenAI API integration
-   [ ] Spring AI fundamentals
-   [ ] Prompt engineering
-   [ ] Structured output
-   [ ] Function / tool calling
-   [ ] Embeddings
-   [ ] Vector database fundamentals
-   [ ] RAG architecture
-   [ ] Document ingestion and chunking
-   [ ] Similarity and semantic search
-   [ ] Hybrid search
-   [ ] Metadata filtering
-   [ ] RAG evaluation fundamentals
-   [ ] Prompt injection and AI guardrails
-   [ ] PII protection and sensitive-data handling
-   [ ] LLM streaming
-   [ ] Token usage, latency and cost management

**Depth:** Introductory practical level --- build one small AI feature
with retrieval. Avoid going deep into ML model training.

------------------------------------------------------------------------

# Recommended Learning Priority

  Area                         Target depth                                 Priority
  ---------------------------- -------------------------------------------- ----------
  Java refresh                 Interview-ready                              High
  Maven + Spring Boot          Deep                                         High
  REST + OpenAPI/Swagger       Deep                                         High
  SQL + JPA + Hibernate        Deep                                         High
  Spring Security + JWT        Deep                                         High
  OAuth2/OIDC + Google Login   Practical + strong concepts                  High
  JUnit + Mockito              Deep                                         High
  Microservices                Strong concepts + practical implementation   High
  Redis                        Practical basics                             Medium
  Kafka                        Practical basics + interview concepts        Medium
  Production engineering       Strong concepts                              Medium
  MongoDB                      Fundamentals + CRUD                          Medium
  WebSockets                   Practical basics                             Medium
  AI / RAG                     Introductory practical implementation        Later

## Suggested implementation sequence

The learning project will start small and evolve into a
microservices-based system. It will **not** start as a large monolith
that is later split apart.

1.  **Foundation:** Maven and one Spring Boot service; build REST
    endpoints and document them.
2.  **Persistence:** Add MySQL, JPA/Hibernate, validation, migrations
    and tests.
3.  **Service boundaries:** Introduce a second independently deployable
    service and establish service-owned data.
4.  **Gateway and security:** Add Spring Cloud Gateway, JWT
    authentication, authorization and Google Login.
5.  **Resilience:** Add timeouts, retries and circuit breakers.
6.  **Messaging and caching:** Introduce Kafka and Redis when their
    concepts are covered.
7.  **Additional capabilities:** Add MongoDB, WebSockets and
    observability.
8.  **AI:** Add one Spring AI / RAG use case.

The Angular UI will be used to exercise real user flows and integrate
with the backend. Postman will still be used for API-level testing.

## Scope rules

-   Do not create a separate Spring Boot application for every topic.
-   Create separate services when learning service boundaries and
    distributed communication.
-   Redis, Kafka and MongoDB are infrastructure/data services; they do
    not each require a new Spring Boot application.
-   Keep the number of microservices small and purposeful.
-   Do not duplicate Docker and CI/CD learning already covered in the
    separate TaskFlow learning work.
-   Do not make Kubernetes, advanced cloud infrastructure or deep DevOps
    a prerequisite for this backend roadmap.
-   Do not wait to tick every advanced topic before applying for jobs.

## Completion standard

For each **High** priority topic, aim to: 1. Explain the concept without
relying on memorized definitions. 2. Implement a working example. 3.
Explain common errors, security implications and trade-offs. 4. Test at
least the important success and failure cases. 5. Explain how the
concept fits into the overall application architecture.

**The goal is interview-ready engineering ability, not checking every
box.**
