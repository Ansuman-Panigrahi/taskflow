# Hands-On Learning TODO (Playground & TaskFlow)

## Section 2: Spring Framework & Spring Boot (`playground/spring-basics-playground`)
*(Keep this short & focused—just enough to see each concept run.)*

- [ ] **1. Project Setup, Starters & Auto-Config:**
  - Create a minimal Spring Boot 3 app with `spring-boot-starter-web`.
  - Run with `--debug` once and spot `WebMvcAutoConfiguration` (Positive) vs `DataSourceAutoConfiguration` (Negative).
- [ ] **2. `application.yml`, Profiles & `@ConfigurationProperties`:**
  - Set `server.port: 8081` in `application.yml` and `server.port: 8082` in `application-dev.yml`.
  - Create `@ConfigurationProperties(prefix = "app.demo") record DemoProps(String name, int maxRetries) {}` + `@ConfigurationPropertiesScan`, and print it on startup via `CommandLineRunner`.
  - Run with `--spring.profiles.active=dev` and verify port `8082` + `DemoProps` values.
- [ ] **3. MVC, `DispatcherServlet`, Filter & Interceptor:**
  - Add a tiny `@RestController` with `GET /ping` returning `"pong"`.
  - Add a `OncePerRequestFilter` that logs `[Filter] URI` and a `HandlerInterceptor` (`preHandle`) that logs `[Interceptor] HandlerMethod` so you see Filter → Interceptor → Controller order.
- [ ] **4. `@Async` & Custom `ThreadPoolTaskExecutor`:**
  - Add `@EnableAsync` + a `ThreadPoolTaskExecutor` bean (prefix `async-`).
  - Call an `@Async` method from `CommandLineRunner` and print `Thread.currentThread().getName()` in both caller and async method.
  - Verify self-invocation (`this.asyncMethod()`) runs on `main` instead of `async-`.
- [ ] **5. `@Scheduled`:**
  - Add `@EnableScheduling` and a `@Scheduled(fixedDelay = 5000)` method that logs a counter + thread name.
- [ ] **6. Spring Application Events:**
  - Define `record DemoEvent(String message) {}`, publish via `ApplicationEventPublisher`, and listen with `@EventListener` (and `@Async @EventListener`).

## TaskFlow Tasks (Upcoming)
- [ ] **Filters (`OncePerRequestFilter`):** Implement JWT authentication filter in `auth-service` / `task-service`.
