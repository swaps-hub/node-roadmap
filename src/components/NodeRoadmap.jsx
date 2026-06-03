import { useState } from "react";

const phases = [
  {
    id: 1,
    title: "Phase 1",
    subtitle: "Node.js Foundations",
    duration: "Week 1–2",
    color: "#00D4AA",
    icon: "⬡",
    modules: [
      {
        id: "1.1",
        title: "What is Node.js?",
        type: "theory",
        time: "1 day",
        content: {
          theory: [
            "Node.js is a JavaScript runtime built on Chrome's V8 engine — it lets you run JS outside the browser.",
            "It uses a single-threaded, event-driven, non-blocking I/O model. This means it can handle thousands of concurrent connections without spawning a thread per request.",
            "The Event Loop is the heart of Node: it processes callbacks from the event queue once the call stack is empty. Understanding this is critical for backend performance.",
            "Node.js ≠ a framework. Express, Fastify, NestJS are frameworks that run on top of Node.",
          ],
          keyPoints: [
            "V8 engine compiles JS to native machine code",
            "libuv handles async I/O and the event loop",
            "npm (Node Package Manager) is the world's largest software registry",
            "Node excels at I/O-heavy workloads, not CPU-intensive tasks",
          ],
          realWorld: "Netflix, LinkedIn, Uber, and PayPal all use Node.js in production for high-concurrency API layers.",
          docs: "https://nodejs.org/en/docs/guides/event-loop-timers-and-nexttick",
          task: {
            title: "Hello, Backend World",
            steps: [
              "Install Node.js LTS from nodejs.org",
              "Create a file `server.js`",
              "Write: console.log('Node version:', process.version)",
              "Add a setTimeout and a Promise.resolve() — log their order of execution",
              "Explain in a comment WHY the order is what it is",
            ],
            expected: "You should see: synchronous code → microtasks (Promises) → macrotasks (setTimeout)",
            stretch: "Research `process.nextTick()` vs `setImmediate()` and add them to your test",
          },
        },
      },
      {
        id: "1.2",
        title: "Modules & npm",
        type: "theory",
        time: "1 day",
        content: {
          theory: [
            "Node.js has two module systems: CommonJS (require/module.exports) and ES Modules (import/export). Most backend code still uses CJS but ESM is growing.",
            "npm init creates a package.json — the manifest for your project. It tracks dependencies, scripts, and metadata.",
            "Dependencies vs devDependencies: prod deps ship with your app; dev deps are tools only (like Jest, nodemon).",
            "package-lock.json locks exact versions. Always commit it. Never delete it.",
          ],
          keyPoints: [
            "require() is synchronous — don't use it dynamically in hot paths",
            "Node resolves modules in order: core → node_modules → relative path",
            "Semantic versioning: MAJOR.MINOR.PATCH — ^ means compatible, ~ means patch only",
            "npx runs packages without installing globally",
          ],
          docs: "https://nodejs.org/api/modules.html",
          task: {
            title: "Build a Math Utility Module",
            steps: [
              "Create `mathUtils.js` that exports: add, subtract, multiply, divide, factorial",
              "Create `index.js` that imports and uses all functions",
              "Add input validation: throw a TypeError for non-numbers",
              "Initialize npm and add a `start` script to package.json",
              "Install `lodash` as a dep and use `_.clamp()` in one function",
            ],
            expected: "Clean module with error handling, proper exports, and npm integration",
            stretch: "Convert to ES Modules (type: module in package.json) — fix any breaking changes",
          },
        },
      },
      {
        id: "1.3",
        title: "File System & Streams",
        type: "practical",
        time: "2 days",
        content: {
          theory: [
            "The `fs` module lets you read/write files. Always prefer async versions (fs.readFile) over sync (fs.readFileSync) in servers.",
            "Streams are Node's most powerful primitive. Instead of loading an entire file into memory, you process it in chunks. This is how you handle large files without crashing.",
            "4 stream types: Readable, Writable, Duplex, Transform. Pipe connects them: readable.pipe(writable).",
            "Backpressure is when the writable stream can't keep up with the readable. Node handles this automatically when using pipe().",
          ],
          keyPoints: [
            "fs.promises gives you async/await API — use it over callbacks",
            "Stream 'data' events vs async iteration: prefer `for await...of` in modern code",
            "path.join() over string concatenation — avoids OS-specific bugs",
            "Always handle 'error' events on streams or your app will crash",
          ],
          docs: "https://nodejs.org/api/stream.html",
          task: {
            title: "Log File Processor",
            steps: [
              "Generate a fake log file with 10,000 lines using a write stream",
              "Build a Transform stream that parses each line as JSON",
              "Filter lines where `level === 'ERROR'`",
              "Write matching lines to `errors.log`",
              "Log total lines processed and error count when done",
            ],
            expected: "Streaming pipeline: read → parse → filter → write. No full file in memory.",
            stretch: "Add a progress bar using readline to count total lines first",
          },
        },
      },
      {
        id: "1.4",
        title: "HTTP Module & Building a Server",
        type: "practical",
        time: "2 days",
        content: {
          theory: [
            "The `http` module is Node's built-in web server. It's low-level — you handle routing, parsing, and everything manually.",
            "A request object (IncomingMessage) contains method, url, headers, and body (as a stream). A response object (ServerResponse) lets you set status, headers, and send data.",
            "HTTP is stateless — every request is independent. The server doesn't remember previous requests unless you implement sessions/cookies.",
            "Understanding the raw http module is critical before learning Express — it shows you what frameworks abstract away.",
          ],
          keyPoints: [
            "req.on('data') + req.on('end') to collect body — or use a helper",
            "Always call res.end() or your client will hang",
            "Content-Type header tells the client how to parse the body",
            "Status codes matter: 200 OK, 201 Created, 400 Bad Request, 404 Not Found, 500 Internal Server Error",
          ],
          docs: "https://nodejs.org/api/http.html",
          task: {
            title: "Raw HTTP REST API",
            steps: [
              "Build a server with NO frameworks — only the `http` module",
              "Implement: GET /users → return JSON array of users",
              "Implement: POST /users → parse body, add user to in-memory array",
              "Implement: GET /users/:id → return single user or 404",
              "Implement: DELETE /users/:id → remove user",
              "Handle 404 for unknown routes and 405 for wrong methods",
            ],
            expected: "Fully functional REST API with manual routing, body parsing, and correct status codes",
            stretch: "Add query string support: GET /users?limit=5&offset=10",
          },
        },
      },
    ],
  },
  {
    id: 2,
    title: "Phase 2",
    subtitle: "Express.js & REST APIs",
    duration: "Week 3–4",
    color: "#FF6B6B",
    icon: "◈",
    modules: [
      {
        id: "2.1",
        title: "Express.js Core",
        type: "theory",
        time: "2 days",
        content: {
          theory: [
            "Express is a minimal, unopinionated framework. It wraps Node's http module and gives you routing, middleware, and a cleaner API.",
            "Middleware is the heart of Express: functions that have access to req, res, and next(). They run in order, like a pipeline. Call next() to pass to the next middleware, or end the request yourself.",
            "Router allows you to split routes into separate files. This is essential for maintainability — you don't want all routes in one file.",
            "Express error-handling middleware has 4 parameters: (err, req, res, next). It must be registered LAST.",
          ],
          keyPoints: [
            "app.use() mounts middleware; app.get/post/put/delete for specific methods",
            "Route params (:id) vs query strings (?key=val) — know when to use each",
            "express.json() and express.urlencoded() are built-in body parsers",
            "Morgan for logging, cors for cross-origin — install these immediately",
          ],
          docs: "https://expressjs.com/en/guide/routing.html",
          task: {
            title: "Product Catalog API",
            steps: [
              "Build an Express app with a `routes/products.js` Router",
              "CRUD: GET all, GET by id, POST create, PUT update, DELETE remove",
              "Add validation middleware: product needs name (string), price (number > 0), category",
              "Add a request logger middleware showing method + url + response time",
              "Return consistent JSON: `{ success, data, message }` always",
              "Handle all errors with a centralized error handler",
            ],
            expected: "Modular Express app with proper routing, validation, logging, and error handling",
            stretch: "Add pagination middleware: extract page/limit from query, attach to req.pagination",
          },
        },
      },
      {
        id: "2.2",
        title: "Authentication & JWT",
        type: "practical",
        time: "3 days",
        content: {
          theory: [
            "Authentication verifies identity (who are you?). Authorization verifies permissions (what can you do?). Most systems need both.",
            "JWT (JSON Web Token) is a stateless auth mechanism. The server signs a token with a secret; the client sends it with every request. No session storage needed.",
            "JWT structure: Header.Payload.Signature. The payload contains claims (userId, role, exp). Never store sensitive data in JWTs — they're base64 encoded, not encrypted.",
            "Refresh token pattern: short-lived access token (15min) + long-lived refresh token (7d). This limits damage if an access token is stolen.",
          ],
          keyPoints: [
            "Store JWTs in httpOnly cookies (not localStorage) to prevent XSS",
            "Always set token expiration — never create tokens that don't expire",
            "bcrypt for password hashing — never store plain text passwords",
            "Rate limit auth endpoints — brute force prevention is essential",
          ],
          docs: "https://jwt.io/introduction",
          task: {
            title: "Auth System with JWT",
            steps: [
              "POST /auth/register: validate email, hash password with bcrypt (10 rounds), save user",
              "POST /auth/login: verify credentials, return access token (15min) + refresh token (7d)",
              "POST /auth/refresh: verify refresh token, issue new access token",
              "POST /auth/logout: invalidate refresh token (add to blacklist in memory)",
              "Build `authenticate` middleware that verifies JWT on protected routes",
              "Add a protected GET /profile route",
            ],
            expected: "Full auth flow with register, login, refresh, logout, and middleware protection",
            stretch: "Add role-based access control: admin and user roles with different permissions",
          },
        },
      },
      {
        id: "2.3",
        title: "Input Validation & Security",
        type: "practical",
        time: "2 days",
        content: {
          theory: [
            "Never trust user input. Validation is your first line of defense against bad data; sanitization removes dangerous characters.",
            "Joi and Zod are popular schema validation libraries. Define schemas once and validate request bodies, params, and query strings.",
            "Helmet.js sets security headers (Content-Security-Policy, X-Frame-Options, etc.) — add it to every Express app.",
            "SQL injection, XSS, CSRF, and NoSQL injection are the big four input-based attacks. Understanding them makes you write better validation.",
          ],
          keyPoints: [
            "Validate early, validate everything: body, params, query, headers",
            "Whitelist validation (allow known good) > blacklist (block known bad)",
            "Rate limiting with express-rate-limit — apply globally AND on auth routes",
            "CORS: configure allowed origins explicitly — never use wildcard * in production",
          ],
          docs: "https://joi.dev/api",
          task: {
            title: "Secure API Hardening",
            steps: [
              "Add Helmet.js and configure a strict Content-Security-Policy",
              "Install express-rate-limit: 100 req/15min globally, 5 req/15min on /auth routes",
              "Build a Joi validation middleware factory: validateBody(schema), validateParams(schema)",
              "Create schemas for all your Product API endpoints",
              "Add CORS: only allow http://localhost:3000 in dev",
              "Write tests: send malformed data and confirm you get proper 400 responses",
            ],
            expected: "Hardened API with headers, rate limiting, structured validation, and CORS",
            stretch: "Implement request ID middleware (uuid) and add it to all error responses for tracing",
          },
        },
      },
    ],
  },
  {
    id: 3,
    title: "Phase 3",
    subtitle: "MySQL & Database Design",
    duration: "Week 5–6",
    color: "#4ECDC4",
    icon: "◫",
    modules: [
      {
        id: "3.1",
        title: "MySQL Fundamentals",
        type: "theory",
        time: "2 days",
        content: {
          theory: [
            "MySQL is a relational database: data is stored in tables with rows and columns. Tables relate to each other via foreign keys.",
            "ACID properties guarantee reliable transactions: Atomicity (all or nothing), Consistency (rules always hold), Isolation (transactions don't interfere), Durability (committed data survives crashes).",
            "Indexes dramatically speed up reads but slow down writes. Add indexes on columns you filter or join on. Never index everything.",
            "The N+1 query problem: fetching a list, then making one query per item. Always solve with JOINs or batch queries.",
          ],
          keyPoints: [
            "Normalize to 3NF to avoid data anomalies — but denormalize for read performance when needed",
            "Connection pooling is essential: don't open a new DB connection per request",
            "Transactions for operations that must succeed or fail together",
            "Explain ANALYZE to understand query execution plans",
          ],
          docs: "https://dev.mysql.com/doc/refman/8.0/en/",
          task: {
            title: "E-commerce Schema Design",
            steps: [
              "Design tables: users, products, categories, orders, order_items",
              "Add proper foreign keys, indexes on foreign keys and commonly queried fields",
              "Write seed SQL: 10 users, 50 products in 5 categories, 20 orders",
              "Query: top 5 products by revenue with category name (JOIN + GROUP BY)",
              "Query: users who haven't ordered in 30 days",
              "Query: monthly revenue for last 6 months",
            ],
            expected: "Normalized schema with FK constraints, indexes, and complex analytical queries",
            stretch: "Add soft deletes (deleted_at column) and update all queries to exclude soft-deleted records",
          },
        },
      },
      {
        id: "3.2",
        title: "MySQL with Node.js (mysql2)",
        type: "practical",
        time: "3 days",
        content: {
          theory: [
            "mysql2 is the recommended MySQL driver. Use the promise API for async/await. Always use connection pools — never single connections in a server.",
            "Prepared statements prevent SQL injection by parameterizing queries. NEVER concatenate user input into SQL strings.",
            "Query builders like Knex.js sit between raw SQL and full ORMs. They generate SQL from JS method chains and handle migrations.",
            "Migrations are version-controlled SQL changes. They let teams apply schema changes consistently. Think of them like Git for your database.",
          ],
          keyPoints: [
            "pool.query() for simple queries; pool.getConnection() when you need transactions",
            "Always release connections back to the pool in a finally block",
            "Use ? placeholders in mysql2 for parameterized queries",
            "Knex migrations: knex migrate:make, knex migrate:latest, knex migrate:rollback",
          ],
          docs: "https://github.com/sidorares/node-mysql2",
          task: {
            title: "E-commerce API with MySQL",
            steps: [
              "Set up mysql2 pool with env-configured credentials",
              "Build a repository layer: `UserRepository`, `ProductRepository`, `OrderRepository`",
              "Implement createOrder() as a transaction: insert order + all items or rollback",
              "Build endpoint: POST /orders — creates order, decrements stock, fails if insufficient stock",
              "Build endpoint: GET /orders/:id — returns order with all items and product details",
              "Add Knex migrations for all tables",
            ],
            expected: "Repository pattern, atomic transactions, migration system, protected SQL",
            stretch: "Add a database health check endpoint: GET /health returns DB connection status and pool stats",
          },
        },
      },
    ],
  },
  {
    id: 4,
    title: "Phase 4",
    subtitle: "Redis & Caching",
    duration: "Week 7",
    color: "#A855F7",
    icon: "◉",
    modules: [
      {
        id: "4.1",
        title: "Redis Core Concepts",
        type: "theory",
        time: "2 days",
        content: {
          theory: [
            "Redis is an in-memory data structure store. It's blazing fast (sub-millisecond) because everything lives in RAM. Used for caching, sessions, pub/sub, rate limiting, and queues.",
            "Key data types: Strings, Lists, Sets, Sorted Sets, Hashes, Streams. Each is optimized for different use cases — don't use strings for everything.",
            "TTL (Time To Live) is critical for caching. Set expiry on every cache key or you'll fill up memory and serve stale data forever.",
            "Cache invalidation strategies: TTL-based (simple), write-through (update cache on write), cache-aside (app manages cache). Each has trade-offs.",
          ],
          keyPoints: [
            "Redis is single-threaded — this is why it's fast and avoids race conditions",
            "Persistence: RDB snapshots vs AOF logs — use both in production",
            "ioredis is the recommended Node.js client (over node-redis for complex use cases)",
            "Redis Cluster for horizontal scaling; Redis Sentinel for high availability",
          ],
          docs: "https://redis.io/docs/",
          task: {
            title: "Caching Layer for Product API",
            steps: [
              "Set up Redis with ioredis and a connection health check",
              "Build a `cache.js` utility: get(key), set(key, value, ttl), del(key), delPattern(key*)",
              "Add cache-aside to GET /products: check cache first, miss → DB query → cache result",
              "Add cache invalidation: POST/PUT/DELETE products should clear relevant cache keys",
              "Implement Redis-based rate limiting: 100 req/15min per IP (use INCR + EXPIRE)",
              "Add cache headers (X-Cache: HIT/MISS) to responses",
            ],
            expected: "Transparent caching layer with TTL, invalidation, Redis rate limiting, and cache headers",
            stretch: "Implement distributed locking with Redis SETNX to prevent cache stampede on popular keys",
          },
        },
      },
      {
        id: "4.2",
        title: "Redis Sessions & Pub/Sub",
        type: "practical",
        time: "2 days",
        content: {
          theory: [
            "Session storage in Redis: instead of server memory (which breaks with multiple instances), store sessions in Redis. All app instances share the same session store.",
            "Redis Pub/Sub: publishers send messages to channels; subscribers receive them in real-time. Useful for real-time features but messages are NOT persisted.",
            "Redis Streams (XADD, XREAD) are a more robust alternative to Pub/Sub — messages are persisted and consumers can replay history. Good bridge before Kafka.",
            "Socket.io + Redis adapter: when you scale WebSocket servers to multiple instances, Redis pub/sub syncs events across them.",
          ],
          keyPoints: [
            "connect-redis integrates Redis sessions with Express-session",
            "Pub/Sub requires a separate Redis connection for subscribe (blocked connection)",
            "Use keyspace notifications to trigger logic when keys expire",
            "Redis Streams support consumer groups — multiple workers, each message processed once",
          ],
          docs: "https://redis.io/docs/interact/pubsub/",
          task: {
            title: "Real-time Notification System",
            steps: [
              "Replace JWT auth with Redis sessions (connect-redis + express-session)",
              "Build a pub/sub system: when an order is placed, publish to `orders:new` channel",
              "Create a subscriber that logs new orders and could send emails (mock the email)",
              "Build GET /notifications using Redis Streams: store last 50 notifications per user",
              "Test with two simultaneous connections receiving the same pub/sub event",
            ],
            expected: "Session management + real-time event system using Redis Pub/Sub and Streams",
            stretch: "Add a WebSocket endpoint using `ws` library that pushes Redis pub/sub events to browsers",
          },
        },
      },
    ],
  },
  {
    id: 5,
    title: "Phase 5",
    subtitle: "Kafka & Event-Driven Architecture",
    duration: "Week 8–9",
    color: "#F59E0B",
    icon: "⬡",
    modules: [
      {
        id: "5.1",
        title: "Kafka Fundamentals",
        type: "theory",
        time: "2 days",
        content: {
          theory: [
            "Apache Kafka is a distributed event streaming platform. Unlike Redis Pub/Sub, messages are durably persisted to disk and can be replayed by any consumer at any time.",
            "Core concepts: Topic (named stream of records), Partition (ordered, immutable log), Producer (writes), Consumer (reads), Consumer Group (multiple consumers sharing work).",
            "Kafka guarantees message ordering only within a partition. Design your partition keys carefully — same key always goes to the same partition.",
            "Kafka is not a job queue. It's an event log. Events are immutable facts that happened. Multiple independent systems can consume the same events for different purposes.",
          ],
          keyPoints: [
            "Offset: position of a consumer in a partition — consumers control their own offset",
            "Retention: Kafka holds messages for a configured period (default 7 days) regardless of consumption",
            "Consumer groups allow horizontal scaling: each partition assigned to one consumer in a group",
            "Exactly-once semantics requires idempotent producers + transactional consumers",
          ],
          docs: "https://kafka.js.org/docs/getting-started",
          task: {
            title: "Kafka Environment Setup",
            steps: [
              "Run Kafka + Zookeeper with Docker Compose (use confluentinc/cp-kafka image)",
              "Install kafkajs and create a producer that sends 100 test messages to `test-topic`",
              "Create a consumer that reads from the beginning and logs all messages",
              "Create a second consumer in a DIFFERENT consumer group — both should receive all messages",
              "Create a consumer group with 2 consumers — messages should be split between them",
              "Observe: stop one consumer, let messages queue, restart it — it resumes from offset",
            ],
            expected: "Working Kafka environment; deep understanding of consumer groups and offsets",
            stretch: "Add a Kafka UI (kafka-ui docker image) and observe partitions and consumer lag visually",
          },
        },
      },
      {
        id: "5.2",
        title: "Event-Driven Services with Kafka",
        type: "practical",
        time: "3 days",
        content: {
          theory: [
            "Event sourcing: the state of an entity is derived from a sequence of events rather than stored directly. Your events are the source of truth.",
            "CQRS (Command Query Responsibility Segregation): separate write models (commands) from read models (queries). Kafka events can keep read models in sync.",
            "Saga pattern for distributed transactions: a sequence of local transactions coordinated by events. If one step fails, compensating events undo previous steps.",
            "Dead Letter Queue (DLQ): when message processing fails repeatedly, route it to a DLQ for manual inspection instead of losing it or blocking the queue.",
          ],
          keyPoints: [
            "Make consumers idempotent: processing the same message twice should be safe",
            "Schema registry and Avro/Protobuf for message schema evolution",
            "Exactly-once delivery is hard; design for at-least-once + idempotency",
            "Message ordering: if order matters, use the same partition key for related events",
          ],
          docs: "https://kafka.js.org/docs/consuming",
          task: {
            title: "Order Processing Pipeline",
            steps: [
              "When POST /orders is called, publish `order.created` event to Kafka",
              "Build `inventory-service`: consumes `order.created`, checks stock, publishes `inventory.reserved` or `inventory.failed`",
              "Build `notification-service`: consumes both events, logs the outcome (mock email/SMS)",
              "Build `order-service` consumer: updates order status based on inventory events",
              "Add a Dead Letter Queue: failed messages after 3 retries go to `orders.dlq`",
              "Test failure scenario: what happens when inventory service is down for 30 seconds?",
            ],
            expected: "Multi-service event pipeline with Kafka, retry logic, DLQ, and saga-style coordination",
            stretch: "Add a `GET /orders/:id` that rebuilds order state from event log (basic event sourcing)",
          },
        },
      },
    ],
  },
  {
    id: 6,
    title: "Phase 6",
    subtitle: "Microservices & Docker",
    duration: "Week 10–12",
    color: "#06B6D4",
    icon: "◈",
    modules: [
      {
        id: "6.1",
        title: "Docker Fundamentals",
        type: "theory",
        time: "2 days",
        content: {
          theory: [
            "Docker packages your app and all its dependencies into a container — an isolated, reproducible environment that runs identically on any machine.",
            "Image vs Container: an image is a blueprint (like a class); a container is a running instance (like an object). Images are built from Dockerfiles.",
            "Layers: each Dockerfile instruction creates a layer. Layers are cached — if a layer hasn't changed, Docker reuses it. Put rarely-changing instructions first.",
            "Docker Compose orchestrates multi-container apps locally. Define all services, networks, and volumes in one `docker-compose.yml`.",
          ],
          keyPoints: [
            "Multi-stage builds: build stage (with dev deps) → production stage (only runtime). Keeps images small.",
            "Non-root user in production images — don't run as root",
            ".dockerignore is like .gitignore for Docker — exclude node_modules and .env",
            "COPY vs ADD: always use COPY unless you specifically need ADD's features",
          ],
          docs: "https://docs.docker.com/get-started/",
          task: {
            title: "Containerize Your API",
            steps: [
              "Write a Dockerfile for your Express API using multi-stage build",
              "Stage 1 (builder): install all deps, run any build steps",
              "Stage 2 (production): copy only production deps and built output",
              "Add a non-root user to run the app",
              "Write docker-compose.yml: api + mysql + redis services with networks",
              "Add healthchecks to mysql and redis services; make api depend on them being healthy",
              "Verify: docker-compose up --build → API works, connects to DB and Redis",
            ],
            expected: "Production-ready Dockerfile with multi-stage build, non-root user, and full compose stack",
            stretch: "Add a Makefile with commands: make up, make down, make logs, make shell (exec into api container)",
          },
        },
      },
      {
        id: "6.2",
        title: "Microservices Architecture",
        type: "practical",
        time: "4 days",
        content: {
          theory: [
            "Microservices split a monolith into independent services, each owning its data and deployed separately. Each service should do one thing well.",
            "API Gateway is the single entry point for clients. It routes requests, handles auth, rate limiting, and aggregates responses. Clients never talk to services directly.",
            "Service discovery: how does Service A find Service B? In Docker Compose, service names work. In production (k8s), DNS-based discovery. Consul and Eureka for dedicated discovery.",
            "The big microservices pitfalls: distributed monolith (tight coupling disguised as services), chatty services (too many synchronous calls), no observability (you're flying blind).",
          ],
          keyPoints: [
            "Database per service: each microservice owns its data. No shared databases.",
            "Sync communication (HTTP/gRPC) for queries; async (Kafka) for commands and events",
            "Circuit breaker pattern: stop calling a failing service; fail fast, recover gracefully",
            "Distributed tracing with correlation IDs: trace a request across multiple services",
          ],
          docs: "https://microservices.io/patterns/",
          task: {
            title: "Microservices E-commerce System",
            steps: [
              "Split your app into 4 services: user-service, product-service, order-service, api-gateway",
              "Each service has its own Express app, port, and database (or schema)",
              "API Gateway: receives all client requests, validates JWT, proxies to downstream services",
              "Services communicate via Kafka events for state changes (order created → inventory updated)",
              "Add correlation ID header (X-Request-ID) propagated across all services",
              "Docker Compose: all services + kafka + redis + mysql in one compose file",
              "Test: place an order and trace the event flow through all services via logs",
            ],
            expected: "4-service distributed system with gateway, event-driven communication, and full Docker Compose",
            stretch: "Add a circuit breaker with opossum library to the API gateway's proxy calls",
          },
        },
      },
      {
        id: "6.3",
        title: "Testing & Production Readiness",
        type: "practical",
        time: "3 days",
        content: {
          theory: [
            "Testing pyramid: many unit tests (fast, isolated), fewer integration tests (test with DB/external), few E2E tests (test the whole system). Don't invert this.",
            "Supertest lets you test Express routes without starting a real server — ideal for integration tests that hit your route handlers but mock the database.",
            "Structured logging (Winston or Pino) over console.log. Log level, timestamp, service name, request ID, and context in every log line. Use JSON format in production.",
            "12-Factor App methodology defines how production-ready apps should be built: config in env vars, stateless processes, disposable containers, structured logs.",
          ],
          keyPoints: [
            "Jest for unit/integration tests; Supertest for HTTP tests; Vitest as modern alternative",
            "Test database: use a separate MySQL database for tests, reset between test suites",
            "Graceful shutdown: drain in-flight requests before stopping (SIGTERM handler)",
            "Readiness vs Liveness probes: /health/ready (can I serve traffic?) vs /health/live (am I running?)",
          ],
          docs: "https://jestjs.io/docs/getting-started",
          task: {
            title: "Test Suite & Production Config",
            steps: [
              "Write unit tests for all validation functions and utility helpers (>80% coverage)",
              "Write integration tests for all API routes using Supertest + test database",
              "Add Winston logger: info/warn/error levels, JSON in production, pretty in dev",
              "Implement graceful shutdown: SIGTERM → stop accepting, drain requests, close DB pool",
              "Add /health/live and /health/ready endpoints used by Docker healthcheck",
              "Add environment validation at startup: crash if required env vars are missing",
            ],
            expected: "Full test suite + production-grade logging, health checks, graceful shutdown, and env validation",
            stretch: "Set up GitHub Actions CI: run tests on every PR with a test MySQL service container",
          },
        },
      },
    ],
  },
  {
    id: 7,
    title: "Phase 7",
    subtitle: "Interview Prep & Advanced Topics",
    duration: "Week 13–14",
    color: "#EF4444",
    icon: "◎",
    modules: [
      {
        id: "7.1",
        title: "System Design Fundamentals",
        type: "theory",
        time: "3 days",
        content: {
          theory: [
            "System design interviews test your ability to design scalable, reliable distributed systems. There's no single right answer — it's about your reasoning process.",
            "Start with requirements: functional (what it does) and non-functional (scale, latency, availability, consistency). Numbers matter: 1M DAU, p99 latency < 200ms, 99.9% uptime.",
            "Horizontal scaling (more servers) vs vertical scaling (bigger servers). Stateless apps scale horizontally; stateful ones require sticky sessions or externalized state.",
            "CAP Theorem: in a distributed system, you can only guarantee 2 of: Consistency, Availability, Partition Tolerance. Kafka is CP; Cassandra is AP; MySQL with replicas trades off.",
          ],
          keyPoints: [
            "Load balancer → API Servers → Cache → Database (this is the standard 3-tier architecture)",
            "CDN for static assets; database read replicas for read-heavy workloads",
            "Sharding for when a single DB server can't handle the load",
            "Rate limiting, circuit breakers, retries with backoff — resilience patterns",
          ],
          task: {
            title: "Design a URL Shortener",
            steps: [
              "Define requirements: 100M URLs/day writes, 10B redirects/day reads",
              "Estimate storage: 5 years × 100M/day × 100 bytes = ~18TB",
              "Design the data model and short code generation strategy",
              "Where does Redis fit? What does MySQL store? How do you handle hot URLs?",
              "Draw the full architecture diagram (use draw.io or paper)",
              "Answer: how do you scale to 10x traffic? What breaks first?",
            ],
            expected: "Structured system design document with estimates, architecture diagram, and trade-off analysis",
          },
        },
      },
      {
        id: "7.2",
        title: "Interview Questions: Node.js Deep Dive",
        type: "interview",
        time: "2 days",
        content: {
          theory: [
            "Be able to explain the Event Loop in detail: call stack, task queue, microtask queue, and the phases (timers, I/O, idle, poll, check, close).",
            "Worker Threads vs Child Processes vs Cluster: Worker Threads share memory (good for CPU tasks), Child Processes are isolated (good for running other programs), Cluster forks multiple Node instances (good for multi-core HTTP servers).",
            "Memory leaks in Node.js: common causes are global variables, event listener leaks, closure references holding large objects, and circular references.",
          ],
          keyPoints: [
            "What is backpressure and how does pipe() handle it?",
            "Explain the difference between process.nextTick() and setImmediate()",
            "How do you handle uncaught exceptions and unhandled promise rejections?",
            "What is the Reactor pattern and how does Node implement it?",
          ],
          questions: [
            { q: "What is the Event Loop and how does it work?", level: "mid" },
            { q: "How would you prevent memory leaks in a Node.js app?", level: "mid" },
            { q: "Explain the difference between require() caching and ES modules", level: "mid" },
            { q: "How do you implement a connection pool and why?", level: "senior" },
            { q: "Design a rate limiter using Redis — explain the algorithm", level: "senior" },
            { q: "How do you handle transactions across multiple microservices?", level: "senior" },
            { q: "What is the Saga pattern and when would you use it?", level: "senior" },
            { q: "How do you ensure exactly-once processing in Kafka consumers?", level: "lead" },
            { q: "Explain CQRS and event sourcing with a real example", level: "lead" },
          ],
        },
      },
      {
        id: "7.3",
        title: "Capstone Project",
        type: "project",
        time: "1 week",
        content: {
          theory: [
            "Your capstone should demonstrate every concept from this curriculum in a single, cohesive project that you can walk through in interviews.",
          ],
          task: {
            title: "Real-time Ride-Sharing API",
            steps: [
              "**User Service**: register, login (JWT), profile — own MySQL schema",
              "**Driver Service**: driver registration, location updates (Redis Geospatial), availability toggle",
              "**Ride Service**: request ride, match driver, track status via Kafka events",
              "**Notification Service**: Kafka consumer → mock push notifications",
              "**API Gateway**: auth, rate limiting (Redis), routes to services",
              "**Kafka Topics**: ride.requested → driver.matched → ride.started → ride.completed",
              "**Full Docker Compose**: all services + kafka + redis + mysql",
              "**Tests**: unit + integration tests for all core flows",
              "**Documentation**: OpenAPI/Swagger spec for all endpoints",
            ],
            expected: "Production-quality distributed system that demonstrates mastery of the entire stack",
          },
        },
      },
    ],
  },
];

const typeColors = {
  theory: { bg: "#1a2a3a", border: "#4ECDC4", text: "#4ECDC4", label: "THEORY" },
  practical: { bg: "#2a1a2a", border: "#A855F7", text: "#A855F7", label: "HANDS-ON" },
  interview: { bg: "#2a2a1a", border: "#F59E0B", text: "#F59E0B", label: "INTERVIEW" },
  project: { bg: "#1a2a1a", border: "#00D4AA", text: "#00D4AA", label: "PROJECT" },
};

const levelColors = {
  mid: "#4ECDC4",
  senior: "#F59E0B",
  lead: "#EF4444",
};

export default function NodeRoadmap() {
  const [activePhase, setActivePhase] = useState(0);
  const [activeModule, setActiveModule] = useState(null);
  const [activeTab, setActiveTab] = useState("theory");

  const phase = phases[activePhase];
  const module = activeModule !== null ? phase.modules[activeModule] : null;
  const tc = module ? typeColors[module.type] : null;

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0a0f1a",
      fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
      color: "#c8d6e5",
      display: "flex",
      flexDirection: "column",
    }}>
      {/* Header */}
      <div style={{
        borderBottom: "1px solid #1a2a3a",
        padding: "20px 28px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: "linear-gradient(90deg, #0a0f1a 0%, #0d1520 100%)",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{
            width: 38, height: 38, borderRadius: 8,
            background: "linear-gradient(135deg, #00D4AA, #06B6D4)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 18, fontWeight: 900, color: "#0a0f1a",
          }}>N</div>
          <div>
            <div style={{ fontSize: 16, fontWeight: 700, color: "#e8f4f8", letterSpacing: "-0.3px" }}>
              Node.js Backend Engineering
            </div>
            <div style={{ fontSize: 11, color: "#4a6a8a", marginTop: 2 }}>
              Beginner → Production-Level · 14 Weeks
            </div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          {["REST", "MySQL", "Redis", "Kafka", "Docker"].map(tag => (
            <span key={tag} style={{
              fontSize: 10, padding: "3px 8px", borderRadius: 4,
              background: "#0d1a2a", border: "1px solid #1a3a4a",
              color: "#4ECDC4", fontWeight: 600, letterSpacing: "0.5px",
            }}>{tag}</span>
          ))}
        </div>
      </div>

      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
        {/* Phase Sidebar */}
        <div style={{
          width: 220, background: "#080d16", borderRight: "1px solid #0f1e2e",
          padding: "16px 0", overflowY: "auto", flexShrink: 0,
        }}>
          <div style={{ padding: "0 16px 12px", fontSize: 10, color: "#2a4a6a", fontWeight: 700, letterSpacing: "1px" }}>
            CURRICULUM
          </div>
          {phases.map((p, i) => (
            <div
              key={p.id}
              onClick={() => { setActivePhase(i); setActiveModule(null); }}
              style={{
                padding: "10px 16px",
                cursor: "pointer",
                borderLeft: activePhase === i ? `3px solid ${p.color}` : "3px solid transparent",
                background: activePhase === i ? "rgba(255,255,255,0.03)" : "transparent",
                transition: "all 0.15s",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ color: p.color, fontSize: 14 }}>{p.icon}</span>
                <div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: activePhase === i ? "#e8f4f8" : "#6a8aaa" }}>
                    {p.title}
                  </div>
                  <div style={{ fontSize: 10, color: activePhase === i ? p.color : "#2a4a6a", marginTop: 1 }}>
                    {p.duration}
                  </div>
                </div>
              </div>
              <div style={{ fontSize: 10, color: "#3a5a7a", marginTop: 4, paddingLeft: 22 }}>
                {p.subtitle}
              </div>
            </div>
          ))}
        </div>

        {/* Main Content */}
        <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
          {/* Module List */}
          <div style={{
            width: 280, borderRight: "1px solid #0f1e2e",
            padding: "16px", overflowY: "auto", flexShrink: 0,
          }}>
            <div style={{
              marginBottom: 16, padding: "12px 14px",
              background: "#080d16", borderRadius: 8, border: "1px solid #0f1e2e",
            }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: phase.color }}>
                {phase.title}: {phase.subtitle}
              </div>
              <div style={{ fontSize: 11, color: "#4a6a8a", marginTop: 4 }}>
                {phase.duration} · {phase.modules.length} modules
              </div>
            </div>
            {phase.modules.map((mod, i) => {
              const tc = typeColors[mod.type];
              return (
                <div
                  key={mod.id}
                  onClick={() => { setActiveModule(i); setActiveTab("theory"); }}
                  style={{
                    padding: "12px 14px", marginBottom: 8, borderRadius: 8, cursor: "pointer",
                    border: `1px solid ${activeModule === i ? tc.border : "#0f1e2e"}`,
                    background: activeModule === i ? tc.bg : "#080d16",
                    transition: "all 0.15s",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <div style={{ fontSize: 12, fontWeight: 700, color: activeModule === i ? "#e8f4f8" : "#8aaccc" }}>
                      {mod.id} {mod.title}
                    </div>
                    <span style={{
                      fontSize: 9, padding: "2px 6px", borderRadius: 3,
                      background: "rgba(0,0,0,0.3)", color: tc.text,
                      border: `1px solid ${tc.border}`, flexShrink: 0, marginLeft: 8,
                    }}>{tc.label}</span>
                  </div>
                  <div style={{ fontSize: 10, color: "#3a5a7a", marginTop: 4 }}>{mod.time}</div>
                </div>
              );
            })}
          </div>

          {/* Content Panel */}
          <div style={{ flex: 1, overflowY: "auto", padding: "24px" }}>
            {!module ? (
              <div style={{
                height: "100%", display: "flex", flexDirection: "column",
                alignItems: "center", justifyContent: "center", textAlign: "center",
              }}>
                <div style={{ fontSize: 48, marginBottom: 16 }}>{phase.icon}</div>
                <div style={{ fontSize: 22, fontWeight: 700, color: phase.color, marginBottom: 8 }}>
                  {phase.title}: {phase.subtitle}
                </div>
                <div style={{ fontSize: 13, color: "#4a6a8a", maxWidth: 400 }}>
                  Select a module from the left to begin. Each module includes theory, hands-on tasks, and official documentation.
                </div>
                <div style={{ marginTop: 24, display: "flex", gap: 12 }}>
                  {Object.entries(typeColors).map(([type, style]) => (
                    <div key={type} style={{
                      padding: "6px 12px", borderRadius: 6,
                      border: `1px solid ${style.border}`, fontSize: 11,
                      color: style.text,
                    }}>{style.label}</div>
                  ))}
                </div>
              </div>
            ) : (
              <div>
                {/* Module Header */}
                <div style={{ marginBottom: 20 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                    <span style={{
                      fontSize: 10, padding: "3px 8px", borderRadius: 4,
                      border: `1px solid ${tc.border}`, color: tc.text, background: tc.bg,
                    }}>{tc.label}</span>
                    <span style={{ fontSize: 11, color: "#3a5a7a" }}>{module.time}</span>
                  </div>
                  <h1 style={{ fontSize: 22, fontWeight: 700, color: "#e8f4f8", margin: 0 }}>
                    {module.id} — {module.title}
                  </h1>
                </div>

                {/* Tabs */}
                <div style={{ display: "flex", gap: 4, marginBottom: 20, borderBottom: "1px solid #0f1e2e", paddingBottom: 0 }}>
                  {[
                    { id: "theory", label: "Theory" },
                    ...(module.content.task ? [{ id: "task", label: "Task" }] : []),
                    ...(module.content.questions ? [{ id: "questions", label: "Interview Qs" }] : []),
                  ].map(tab => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      style={{
                        padding: "8px 16px", border: "none", cursor: "pointer",
                        background: "transparent", fontSize: 12, fontWeight: 600,
                        color: activeTab === tab.id ? tc.text : "#4a6a8a",
                        borderBottom: `2px solid ${activeTab === tab.id ? tc.border : "transparent"}`,
                        marginBottom: -1, transition: "all 0.15s",
                        fontFamily: "inherit",
                      }}
                    >{tab.label}</button>
                  ))}
                </div>

                {/* Theory Tab */}
                {activeTab === "theory" && (
                  <div>
                    {/* Theory Content */}
                    <div style={{ marginBottom: 20 }}>
                      {module.content.theory.map((point, i) => (
                        <div key={i} style={{
                          padding: "14px 18px", marginBottom: 10, borderRadius: 8,
                          background: "#080d16", border: "1px solid #0f1e2e",
                          borderLeft: `3px solid ${tc.border}`,
                          fontSize: 13, lineHeight: 1.7, color: "#a8c4dc",
                        }}>
                          <span style={{ color: tc.text, fontWeight: 700, marginRight: 6 }}>
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          {point}
                        </div>
                      ))}
                    </div>

                    {/* Key Points */}
                    {module.content.keyPoints && (
                      <div style={{
                        padding: "16px 18px", borderRadius: 8,
                        background: "#080d16", border: "1px solid #0f1e2e", marginBottom: 16,
                      }}>
                        <div style={{ fontSize: 11, fontWeight: 700, color: tc.text, marginBottom: 10, letterSpacing: "0.8px" }}>
                          ◆ KEY POINTS
                        </div>
                        {module.content.keyPoints.map((kp, i) => (
                          <div key={i} style={{
                            fontSize: 12, color: "#8aaccc", padding: "5px 0",
                            borderBottom: i < module.content.keyPoints.length - 1 ? "1px solid #0a1a2a" : "none",
                            paddingLeft: 0, display: "flex", gap: 8,
                          }}>
                            <span style={{ color: tc.text, flexShrink: 0 }}>→</span>
                            {kp}
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Real World */}
                    {module.content.realWorld && (
                      <div style={{
                        padding: "14px 18px", borderRadius: 8, marginBottom: 16,
                        background: "rgba(0,212,170,0.05)", border: "1px solid rgba(0,212,170,0.15)",
                        fontSize: 12, color: "#6abcaa", fontStyle: "italic",
                      }}>
                        <span style={{ fontStyle: "normal", fontWeight: 700, color: "#00D4AA" }}>🌐 Real World: </span>
                        {module.content.realWorld}
                      </div>
                    )}

                    {/* Docs Link */}
                    {module.content.docs && (
                      <div style={{
                        padding: "12px 18px", borderRadius: 8,
                        background: "#080d16", border: "1px solid #0f1e2e",
                        display: "flex", alignItems: "center", gap: 10,
                      }}>
                        <span style={{ color: "#4ECDC4" }}>📖</span>
                        <div>
                          <div style={{ fontSize: 11, color: "#4a6a8a", marginBottom: 2 }}>OFFICIAL DOCUMENTATION</div>
                          <a href={module.content.docs} target="_blank" rel="noreferrer" style={{
                            fontSize: 12, color: "#4ECDC4", textDecoration: "none",
                          }}>{module.content.docs}</a>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Task Tab */}
                {activeTab === "task" && module.content.task && (
                  <div>
                    <div style={{ marginBottom: 16, padding: "16px 18px", borderRadius: 8, background: "#080d16", border: `1px solid ${tc.border}` }}>
                      <div style={{ fontSize: 11, fontWeight: 700, color: tc.text, letterSpacing: "0.8px", marginBottom: 6 }}>
                        ⚡ HANDS-ON TASK
                      </div>
                      <div style={{ fontSize: 16, fontWeight: 700, color: "#e8f4f8" }}>
                        {module.content.task.title}
                      </div>
                    </div>

                    <div style={{ marginBottom: 16 }}>
                      <div style={{ fontSize: 11, fontWeight: 700, color: "#4a6a8a", marginBottom: 10, letterSpacing: "0.8px" }}>
                        STEPS
                      </div>
                      {module.content.task.steps.map((step, i) => (
                        <div key={i} style={{
                          display: "flex", gap: 12, padding: "10px 14px", marginBottom: 6,
                          borderRadius: 6, background: "#080d16", border: "1px solid #0f1e2e",
                          fontSize: 12, color: "#8aaccc", lineHeight: 1.6,
                        }}>
                          <div style={{
                            width: 22, height: 22, borderRadius: "50%", flexShrink: 0,
                            background: tc.bg, border: `1px solid ${tc.border}`,
                            display: "flex", alignItems: "center", justifyContent: "center",
                            fontSize: 10, fontWeight: 700, color: tc.text, marginTop: 1,
                          }}>{i + 1}</div>
                          <span dangerouslySetInnerHTML={{
                            __html: step.replace(/`([^`]+)`/g, `<code style="background:#0a1825;color:#4ECDC4;padding:1px 5px;border-radius:3px;font-family:inherit">$1</code>`)
                              .replace(/\*\*([^*]+)\*\*/g, '<strong style="color:#e8f4f8">$1</strong>')
                          }} />
                        </div>
                      ))}
                    </div>

                    {module.content.task.expected && (
                      <div style={{
                        padding: "14px 18px", borderRadius: 8, marginBottom: 12,
                        background: "rgba(0,212,170,0.05)", border: "1px solid rgba(0,212,170,0.2)",
                        fontSize: 12, color: "#6abcaa",
                      }}>
                        <span style={{ fontWeight: 700, color: "#00D4AA" }}>✓ Expected Outcome: </span>
                        {module.content.task.expected}
                      </div>
                    )}

                    {module.content.task.stretch && (
                      <div style={{
                        padding: "14px 18px", borderRadius: 8,
                        background: "rgba(245,158,11,0.05)", border: "1px solid rgba(245,158,11,0.2)",
                        fontSize: 12, color: "#b09060",
                      }}>
                        <span style={{ fontWeight: 700, color: "#F59E0B" }}>🔥 Stretch Goal: </span>
                        {module.content.task.stretch}
                      </div>
                    )}

                    <div style={{
                      marginTop: 20, padding: "16px 18px", borderRadius: 8,
                      background: "#080d16", border: "1px dashed #1a3a5a",
                      fontSize: 12, color: "#4a6a8a", lineHeight: 1.7,
                    }}>
                      <div style={{ fontWeight: 700, color: "#6a8aaa", marginBottom: 6 }}>
                        📋 Code Review Checklist
                      </div>
                      Once you complete the task, paste your code here or share a GitHub link and I'll review it for: architecture, error handling, security gaps, performance issues, and suggest specific improvements with code examples.
                    </div>
                  </div>
                )}

                {/* Interview Qs Tab */}
                {activeTab === "questions" && module.content.questions && (
                  <div>
                    {module.content.questions.map((q, i) => (
                      <div key={i} style={{
                        padding: "14px 18px", marginBottom: 10, borderRadius: 8,
                        background: "#080d16", border: "1px solid #0f1e2e",
                      }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                          <div style={{ fontSize: 13, color: "#c8d6e5", flex: 1 }}>
                            <span style={{ color: "#F59E0B", marginRight: 8 }}>Q{i + 1}.</span>
                            {q.q}
                          </div>
                          <span style={{
                            fontSize: 9, padding: "3px 7px", borderRadius: 4,
                            background: "rgba(0,0,0,0.3)", marginLeft: 12, flexShrink: 0,
                            border: `1px solid ${levelColors[q.level]}`,
                            color: levelColors[q.level], fontWeight: 700,
                            textTransform: "uppercase", letterSpacing: "0.5px",
                          }}>{q.level}</span>
                        </div>
                      </div>
                    ))}
                    <div style={{
                      padding: "14px 18px", borderRadius: 8, marginTop: 8,
                      background: "rgba(245,158,11,0.05)", border: "1px solid rgba(245,158,11,0.15)",
                      fontSize: 12, color: "#9a8060",
                    }}>
                      Ask me any of these questions and I'll give you a model answer, then quiz you on it until you can explain it without notes.
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div style={{
        borderTop: "1px solid #0f1e2e", padding: "10px 28px",
        display: "flex", justifyContent: "space-between", alignItems: "center",
        background: "#080d16",
      }}>
        <div style={{ fontSize: 10, color: "#2a4a6a" }}>
          SELECT A MODULE → READ THEORY → COMPLETE TASK → PASTE CODE FOR REVIEW
        </div>
        <div style={{ display: "flex", gap: 16, fontSize: 10, color: "#2a4a6a" }}>
          <span>7 Phases</span>
          <span>22 Modules</span>
          <span>14 Weeks</span>
        </div>
      </div>
    </div>
  );
}
