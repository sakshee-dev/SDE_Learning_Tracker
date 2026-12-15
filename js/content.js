// Guide content structured in the same order as
// "Final_US_SDE_Interview_and_Job_Switch_Guide_Complete_With_Backend_Cloud_AI.pdf".
// Links are the exact hyperlinks embedded in the PDF. Strings are trusted, authored HTML.
(function () {
  const SEED = window.SEED;
  function L(url, text) { return '<a href="' + url + '" target="_blank" rel="noopener">' + text + '</a>'; }
  const U = {
    neetcode: 'https://neetcode.io/roadmap', leetcode: 'https://leetcode.com/', sdp: 'https://github.com/donnemartin/system-design-primer', gfg: 'https://www.geeksforgeeks.org/',
    cnc: 'https://www.youtube.com/@ConceptAndCodingByShrayansh', cncRoadmap: 'https://www.youtube.com/watch?v=rliSgjoOFTs',
    amazon: 'https://www.amazon.jobs/content/en/how-we-hire/sde-ii-interview-prep', googleTdg: 'https://techdevguide.withgoogle.com/', googleCareers: 'https://careers.google.com/',
    meta: 'https://www.metacareers.com/', microsoft: 'https://careers.microsoft.com/v2/global/en/hiring-tips', nvidia: 'https://www.nvidia.com/en-us/about-nvidia/careers/',
    appleSearch: 'https://jobs.apple.com/en-us/search?search=software%20engineer', apple: 'https://jobs.apple.com/', netflix: 'https://jobs.netflix.com/',
    uber: 'https://www.uber.com/us/en/careers/', linkedin: 'https://www.linkedin.com/careers/',
    openresume: 'https://open-resume.com/', jobscan: 'https://www.jobscan.co/', resumeworded: 'https://resumeworded.com/', teal: 'https://www.tealhq.com/',
    simplify: 'https://simplify.jobs/', jobcopilot: 'https://jobcopilot.com/', loopcv: 'https://www.loopcv.pro/',
    kafka101: 'https://developer.confluent.io/courses/apache-kafka/events/', confluentTraining: 'https://training.confluent.io/', kafkaDocs: 'https://kafka.apache.org/documentation/', kafkaQuick: 'https://kafka.apache.org/quickstart',
    awsTraining: 'https://aws.amazon.com/training/digital/', awsArch: 'https://aws.amazon.com/architecture/', azureArch: 'https://learn.microsoft.com/en-us/azure/architecture/',
    gcpTraining: 'https://cloud.google.com/learn/training', cncf: 'https://www.cncf.io/training/courses/',
    hfAgents: 'https://huggingface.co/learn/agents-course/en/unit0/introduction', hfMcp: 'https://huggingface.co/learn/mcp-course/', dlai: 'https://www.deeplearning.ai/short-courses/',
    openaiAcademy: 'https://academy.openai.com/', msAgents: 'https://learn.microsoft.com/en-us/training/paths/develop-ai-agents-on-azure/'
  };

  // Company table now uses the PDF's official links.
  SEED.companies = [
    ['Amazon', 'SDE II', 'Coding + system design + Leadership Principles. Prepare ownership, customer impact, dive deep, bias for action, trade-offs and STAR stories.', U.amazon],
    ['Google', 'Software Engineer (often L4 target)', 'Problem-solving and coding; communication; role-dependent design and behavioral depth. Use official Tech Dev Guide and virtual interview guide; logistics guide is not a complete syllabus.', U.googleTdg],
    ['Meta', 'Software Engineer (often E4 target)', 'Coding, design appropriate to level/role, behavioral and project discussion. Full-loop guide is useful where currently available.', U.meta],
    ['Microsoft', 'Software Engineer II', 'Problem-solving, coding, technical fundamentals, collaboration and experience-based discussion. Official tips explain interview preparation and process.', U.microsoft],
    ['NVIDIA', 'Software Engineer (team-specific)', 'Coding and strong role-specific fundamentals. For systems/performance roles, C++ and computer architecture may matter; for backend roles, distributed systems and service design may matter.', U.nvidia],
    ['Apple', 'Software Engineer (team-specific)', 'No single universal SWE II guide. Read the exact team\'s job description; prepare coding, systems knowledge and project-specific technical depth.', U.appleSearch],
    ['Netflix', 'Software Engineer (team-specific)', 'Technical fundamentals, project depth and culture/behavioral fit. Public resources may be aimed at specific hiring populations, not every experienced-hire loop.', U.netflix],
    ['Uber', 'Software Engineer II / Backend', 'Use role postings and engineering context; prepare coding, system design, backend/distributed systems and ownership.', U.uber],
    ['LinkedIn', 'Software Engineer', 'Use current role postings; prepare coding, design, backend/platform fundamentals and collaboration.', U.linkedin]
  ];

  SEED.resources = [
    ['DSA', 'NeetCode Roadmap', U.neetcode], ['DSA', 'LeetCode', U.leetcode], ['DSA', 'GeeksforGeeks', U.gfg], ['DSA', 'LeetCode Tracker (Blind 75 + Patterns)', 'tools/leetcode_tracker.html'],
    ['Design', 'Concept && Coding by Shrayansh — YouTube', U.cnc], ['Design', 'Featured LLD/HLD roadmap (video)', U.cncRoadmap], ['Design', 'System Design Primer', U.sdp],
    ['Kafka', 'Confluent — Apache Kafka 101', U.kafka101], ['Kafka', 'Confluent training portal', U.confluentTraining], ['Kafka', 'Apache Kafka documentation', U.kafkaDocs], ['Kafka', 'Kafka quickstart', U.kafkaQuick],
    ['Cloud', 'AWS Skill Builder / digital training', U.awsTraining], ['Cloud', 'AWS Architecture Center', U.awsArch], ['Cloud', 'Azure Architecture Center', U.azureArch], ['Cloud', 'Google Cloud training', U.gcpTraining], ['Cloud', 'CNCF courses', U.cncf],
    ['AI agents', 'Hugging Face Agents Course', U.hfAgents], ['AI agents', 'Hugging Face MCP Course', U.hfMcp], ['AI agents', 'DeepLearning.AI short courses', U.dlai], ['AI agents', 'OpenAI Academy', U.openaiAcademy], ['AI agents', 'Microsoft Learn — Develop AI agents on Azure', U.msAgents],
    ['Job search', 'OpenResume', U.openresume], ['Job search', 'Jobscan', U.jobscan], ['Job search', 'Resume Worded', U.resumeworded], ['Job search', 'Teal', U.teal], ['Job search', 'Simplify', U.simplify], ['Job search', 'JobCopilot', U.jobcopilot], ['Job search', 'LoopCV', U.loopcv]
  ];

  // Per-application checklist exactly as in the PDF ("The repeatable per-application checklist").
  SEED.applicationChecklist = [
    'Save the job description and link.', 'Duplicate the master resume; do not overwrite it.', 'Map the top requirements to real evidence.',
    'Reorder and refine summary, skills, and bullets for relevance.', 'Check keywords, readability, dates, links, and file format.',
    'Verify every claim and metric; prepare to explain each bullet.', 'Save the final version with a clear company/role filename.',
    'Update the application tracker and save the exact submitted copy.'
  ];
  SEED.atsChecklist = [
    'The resume parses into the correct text and section order.', 'The most important required qualifications are clearly evidenced where applicable.',
    'Relevant terminology from the posting appears naturally and accurately.', 'No unsupported technology, proficiency, ownership, scale, or metrics have been added.',
    'Bullets explain what you did, how you did it, and the result or engineering value.', 'Layout is readable, consistent, and follows the employer\'s requested format.',
    'The file opens correctly; dates, links, contact details, and spelling are checked.', 'The final role-specific version and job description are saved in the application tracker.'
  ];

  function items(prefix, list) {
    return list.map(function (x) {
      const p = x.split('|');
      return { id: prefix + '-' + p[0].toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''), title: p[0], detail: p[1] || '', kind: 'topic' };
    });
  }

  // Addendum: Backend, Cloud Architecture, Messaging & AI Agent Learning Plan — tracked topics.
  SEED.areas.adv = {
    title: 'Backend, Cloud Architecture, Messaging & AI Agents',
    intro: 'Treat this as an 8-week parallel track (≈3–4 h/week), not a replacement for DSA, system design or behavioral prep.',
    sections: [
      { title: '1. Kafka topics to master for interviews', items: items('adv-kafka', [
        'Queue vs pub/sub vs event log|When to use a broker instead of synchronous HTTP',
        'Topics, partitions, offsets, consumer groups|Ordering guarantees, retention, replication, leader/follower roles',
        'Delivery semantics|At-most-once, at-least-once, exactly-once; idempotent producers and consumers',
        'Retries and failure handling|Exponential backoff, dead-letter topics, poison messages, replay, schema evolution, message versioning',
        'Throughput and lag|Backpressure, consumer lag, throughput vs latency, partition-key selection, hot partitions',
        'Event-driven integration|Outbox pattern, change-data-capture (CDC), saga coordination, event-driven service boundaries']) },
      { title: '2. Microservices and cloud topics checklist', items: items('adv-cloud', [
        'Service decomposition|Bounded contexts, API gateways, service discovery, sync vs async communication',
        'Data ownership|Database-per-service trade-offs, distributed transactions, sagas, eventual consistency',
        'Resilience|Timeouts, retries, circuit breakers, bulkheads, rate limits, load shedding, graceful degradation',
        'Containers and orchestration|Docker images, health checks, Kubernetes Deployments/Services/ConfigMaps/Secrets, autoscaling, rolling releases',
        'Cloud fundamentals|IAM, VPC/VNet, subnets, load balancers, DNS, object storage, managed databases, queues, secrets management',
        'Observability|Structured logs, metrics, distributed tracing, correlation IDs, SLOs/SLIs, alerts, incident response',
        'Security and operations|Least privilege, encryption in transit/at rest, network boundaries, backups, DR, cost controls']) },
      { title: '3. AI agent architecture: concepts to understand', items: items('adv-agent', [
        'Core loop|Receive task → reason/plan → select tool → execute → inspect result → continue or stop',
        'Model and instructions|Model choice, system/developer instructions, context windows, structured outputs, prompt versioning',
        'Tools|Typed tool schemas, input validation, permissions, timeouts, retries, idempotency, audit logs',
        'State and memory|Conversation state, task state, durable workflow state, retrieval, what should not be stored',
        'Orchestration|Sequential workflows, routers, parallel tasks, supervisor/worker, handoffs, human approval',
        'Grounding|RAG, embeddings, chunking, retrieval quality, citations, freshness of knowledge sources',
        'Reliability and safety|Guardrails, prompt-injection defenses, least-privilege tools, budgets, loop limits, fallbacks, escalation',
        'Evaluation and observability|Task success, correctness, groundedness, tool-call accuracy, latency, cost, traces, regression tests, human review']) }
    ]
  };

  // Block types: p, callout, list, olist, table, checklist, links.
  const C = {};

  C.guide = {
    num: '0', title: 'How to use this guide', blocks: [
      { t: 'card', title: 'Your target profile', html: '<table class="tbl compact"><tbody>' +
        '<tr><td><b>Market</b></td><td>United States</td></tr><tr><td><b>Target experience</b></td><td>3–5 years</td></tr>' +
        '<tr><td><b>Target roles</b></td><td>SDE II / Software Engineer II / Backend Engineer / relevant platform roles</td></tr>' +
        '<tr><td><b>Preferred languages</b></td><td>Python + C++</td></tr><tr><td><b>Study window</b></td><td>24 weeks, adjustable to 30–32 weeks at a lighter pace</td></tr>' +
        '<tr><td><b>Core resources</b></td><td>DDIA (2nd edition), Software Architecture: The Hard Parts, ' + L(U.cnc, 'Concept &amp; Coding by Shrayansh') + ', curated DSA practice, official company interview resources.</td></tr></tbody></table>' },
      { t: 'callout', html: 'The goal is interview readiness, not collecting technologies: solve coding problems clearly, design reliable systems, demonstrate sound engineering judgment, and communicate ownership and impact.' },
      { t: 'list', title: 'How to use this guide', items: [
        'Follow the 24-week plan in order, but use the checkpoints to skip topics you already know.',
        'Keep DSA practice active every week; rotate LLD, HLD, CS fundamentals, books and project work.',
        'Use Python as your default interview language unless a role or interview explicitly requires another language. Keep C++ active for systems-oriented roles.',
        'Use the official company resources in <a href="#/companies">Section 9</a> to adapt your final preparation to the actual role and level.',
        'Study 12–15 focused hours weekly if possible; 8–10 hours is workable if you extend the schedule.'] },
      { t: 'table', title: 'Your priority order', head: ['Priority', 'Area', 'Evidence of readiness'], rows: [
        ['<b>1 — Highest</b>', '<a href="#/dsa">DSA and coding</a>', 'Solve and explain common medium problems, test edge cases, analyze complexity.'],
        ['<b>2</b>', '<a href="#/hld">HLD / system design</a>', 'Clarify requirements, design APIs/data/services, reason about scale, failures and trade-offs.'],
        ['<b>3</b>', '<a href="#/lld">LLD / OOP</a>', 'Model classes and interfaces, apply SOLID/patterns appropriately, discuss tests and concurrency.'],
        ['<b>4</b>', '<a href="#/cs">CS fundamentals / databases</a>', 'Explain OS, networking, SQL, transactions, indexing and concurrency.'],
        ['<b>5</b>', '<a href="#/project">Projects</a> / <a href="#/stories">behavioral</a>', 'Show ownership, debugging, reliability, collaboration and measurable impact.'],
        ['<b>6 — conditional</b>', 'Java / Spring Boot / cloud extras', 'Invest when target job descriptions and team requirements justify it.']] },
      { t: 'callout', html: '<b>The learning loop:</b> Learn → explain → implement → apply → interview. A video is not complete when watched. It is complete when you can explain the idea without notes, implement a small example, connect it to a real system and answer follow-up questions.' }
    ]
  };

  C.resources = {
    num: '1', title: 'Languages, Spring Boot and learning resources', blocks: [
      { t: 'list', title: 'Python + C++ strategy', items: [
        '<b>Python first:</b> use Python for most coding interviews. Be fluent with dict, set, list, tuple, heapq, deque, sorting, recursion, generators, exceptions, testing and complexity.',
        '<b>C++ second:</b> maintain STL containers/algorithms, references, pointers, memory basics, const correctness, RAII and complexity. Prioritize it for systems, performance, infrastructure, embedded or GPU-adjacent roles.',
        'Do not switch languages every problem. Build speed in Python; reimplement selected problems in C++ periodically.'] },
      { t: 'callout', html: '<b>Is Spring Boot important?</b> Not immediately. Spring Boot is a Java backend framework, not a universal SDE requirement. It is worth learning if the jobs you would accept repeatedly require Java/Spring or the target team uses that stack. Review 25–40 relevant US job descriptions. If Java/Spring appears consistently, add a focused 3–5 week track: Java collections/OOP, exceptions, Maven/Gradle, Spring Boot project structure, dependency injection, REST controllers, validation, persistence, testing with JUnit/Mockito and Docker. Otherwise build backend depth with Python/FastAPI and defer Spring Boot.' },
      { t: 'checklist', id: 'springboot', title: 'Spring Boot decision', items: ['Reviewed 25–40 relevant US job descriptions', 'Tallied how often Java/Spring appears', 'Made and recorded a reasoned Spring Boot decision'] },
      { t: 'list', title: 'Concept & Coding by Shrayansh', items: [
        L(U.cnc, 'Official YouTube channel') + ' — use its LLD, HLD, SOLID, design patterns, distributed systems, Kafka, Git, AWS and backend lessons. Some content may be members-only; choose freely accessible videos.',
        L(U.cncRoadmap, 'Featured LLD/HLD roadmap') + ' — use as a topic map, not a requirement to watch every video.'] },
      { t: 'list', title: 'Books and how to use them', items: [
        '<b>Designing Data-Intensive Applications (DDIA), 2nd edition:</b> main deep-reading resource for data models, storage, replication, partitioning, transactions, distributed systems, consistency and stream processing. → <a href="#/books">Book tracker</a>',
        '<b>Software Architecture: The Hard Parts:</b> companion for service boundaries, coupling, data ownership, synchronous/asynchronous communication and architecture trade-offs.',
        '<b>DDIA 1st edition:</b> earlier edition. Do not read both editions cover-to-cover; use the 2nd edition as your main copy and the earlier edition only as a reference.'] },
      { t: 'list', title: 'Other practice resources', items: [
        L(U.neetcode, 'NeetCode Roadmap') + ' — curated DSA sequence.', L(U.leetcode, 'LeetCode') + ' — problem practice and timed assessments.',
        L(U.sdp, 'System Design Primer') + ' — system-design reference.', L(U.gfg, 'GeeksforGeeks') + ' — supplementary explanations.'] }
    ]
  };

  C.roadmap = { num: '2', title: 'Your 24-week learning roadmap', intro: [
    { t: 'p', html: 'DSA continues every week. The DSA topic in Weeks 1–7 is the main pattern focus; after that, keep a minimum of 3–5 problems/retries weekly while emphasizing design and engineering depth.' },
    { t: 'callout', html: 'If you have only 8–10 hours weekly, extend the plan to 30–32 weeks rather than skipping review, mocks or implementation. Change your pace in <a href="#/settings">Settings</a>.' }] };

  C.dsa = { num: '3', title: 'DSA curriculum and interview method', intro: [
    { t: 'p', html: 'Aim for roughly 120–160 carefully reviewed problems on a first pass, adjusted to your baseline. Pattern recognition, explanation and review matter more than raw count. Practice on ' + L(U.neetcode, 'NeetCode Roadmap') + ' and ' + L(U.leetcode, 'LeetCode') + '.' },
    { t: 'list', title: 'For every problem', items: ['Clarify constraints and edge cases; restate the problem.', 'Explain brute force, then optimize and justify the data structure.', 'Write readable code, dry-run examples, test boundaries and state time/space complexity.', 'Log the pattern, the mistake, the correct insight and a retry date (e.g. 3 days later).'] },
    { t: 'table', title: 'DSA addendum — recommended solving routine', head: ['Step', 'What to do'], rows: [
      ['1. Learn the pattern', 'Understand when the pattern applies, its invariant/decision rule, and typical time and space complexity.'],
      ['2. Attempt independently', 'Spend a focused attempt before looking at hints. State the brute-force idea first, then improve it.'],
      ['3. Explain aloud', 'Describe the approach, correctness intuition, edge cases, and complexity as if in an interview.'],
      ['4. Implement in Python', 'Use Python as the primary interview language. Re-solve selected problems in C++ only when useful for fluency.'],
      ['5. Review', 'Revisit after 3 days and 7 days, ideally from a blank editor without copying the previous solution.'],
      ['6. Track weak patterns', 'If you cannot recognize or explain the pattern, mark it for another review rather than counting it as mastered.']] },
    { t: 'p', html: '<b>How the tracker fits the 24-week plan:</b> Weeks 1–6 Arrays &amp; Hashing, Two Pointers, Sliding Window, Stack, Binary Search, Linked List · Weeks 7–12 Trees, Tries, Heap, Backtracking, Graphs · Weeks 13–18 DP, Intervals, Greedy &amp; Bit Manipulation, Matrix &amp; Prefix Sum · Weeks 19–24 mixed timed practice, weak patterns, mocks.' },
    { t: 'callout', html: '<b>Readiness standard:</b> do not measure progress only by completion marks. A problem is interview-ready when you can (1) recognize the pattern, (2) derive an approach without memorized prompts, (3) explain correctness and complexity, (4) implement cleanly, and (5) handle edge cases.' }] };

  C.lld = { num: '4', title: 'Low-Level Design (LLD)', intro: [
    { t: 'p', html: 'Learn design principles in a language you know. Java is not required to learn LLD. Video lessons: ' + L(U.cnc, 'Concept &amp; Coding') + ' · ' + L(U.cncRoadmap, 'LLD/HLD roadmap') + '.' },
    { t: 'list', items: ['<b>OOP:</b> encapsulation, abstraction, inheritance, polymorphism, composition, interfaces, cohesion and coupling.', '<b>SOLID:</b> single responsibility, open/closed, Liskov substitution, interface segregation, dependency inversion.', '<b>Patterns:</b> Strategy, Observer, Factory/Abstract Factory, Decorator, Adapter, Builder, State, Command, Proxy, Chain of Responsibility.', '<b>Design process:</b> clarify scope; identify entities/responsibilities; define interfaces; walk through key flows; cover errors, persistence, concurrency and tests.'] },
    { t: 'table', title: 'Suggested LLD exercise sequence', head: ['Order', 'Topic', 'Your output'], rows: [
      ['1', 'SOLID + OOP', 'Explain each principle with a small Python example.'], ['2', 'Strategy / Observer / Factory / Decorator', 'Implement each; explain when useful and when not.'],
      ['3', 'Parking lot / elevator / tic-tac-toe', 'Requirements, class diagram, interfaces and runnable skeleton.'], ['4', 'State / Adapter / Builder / Command', 'Implement two patterns and discuss overengineering.'],
      ['5', 'Rate limiter / cache / booking', 'Discuss concurrency, thread safety, idempotency and storage.']] },
    { t: 'callout', html: 'Complete at least 4–6 designs deeply; do not try to finish every possible video exercise.' }] };

  C.hld = { num: '5', title: 'High-Level Design (HLD) and distributed systems', intro: [
    { t: 'p', html: 'HLD is about architecture: requirements, APIs, services, data stores, messaging, scale, reliability and trade-offs. References: ' + L(U.sdp, 'System Design Primer') + ' · ' + L(U.cnc, 'Concept &amp; Coding HLD') + '.' },
    { t: 'table', head: ['Stage', 'Topics', 'Interview question'], rows: [
      ['<b>Foundations</b>', 'HTTP/TCP/WebSocket, client-server, proxies, CDN, latency, throughput', 'What happens from client request to response?'],
      ['<b>Requirements and scale</b>', 'Functional/non-functional requirements, estimates, bottlenecks', 'What scale and constraints are we designing for?'],
      ['<b>Data architecture</b>', 'SQL/NoSQL, indexes, transactions, replication, partitioning, sharding', 'Which data model and access patterns fit?'],
      ['<b>Performance</b>', 'Caching, eviction/invalidation, load balancing, consistent hashing', 'How do we reduce load and distribute traffic?'],
      ['<b>Async systems</b>', 'Queues, Kafka, partitions, consumer groups, retries, ordering, idempotency', 'What if messages repeat or consumers lag?'],
      ['<b>Distributed behavior</b>', 'Consistency, CAP, leader election, SAGA, CQRS', 'Which guarantees and failure modes matter?'],
      ['<b>Reliability</b>', 'Timeouts, retries, circuit breakers, backpressure, observability, recovery', 'How does the system fail safely and recover?']] },
    { t: 'list', title: 'HLD case studies', items: ['<b>Start:</b> URL shortener, rate limiter, notification service.', '<b>Intermediate:</b> chat, news feed, search autocomplete, file storage.', '<b>Data-heavy:</b> event logging/metrics ingestion, time-series platform, key-value store.'] },
    { t: 'list', title: '45-minute design structure', items: ['0–5 min: clarify requirements; 5–10: estimate scale, APIs and data model.', '10–20: draw architecture and request/data flow; 20–35: deep dive into the hardest component.', '35–45: failures, monitoring, bottlenecks, trade-offs and future evolution.'] }] };

  C.books = { num: '6', title: 'Book-reading plan', intro: [
    { t: 'p', html: '<b>DDIA 2nd edition:</b> read the chapters/sections that match Weeks 13–15 and revisit them during HLD case studies. Follow the actual second-edition table of contents; do not assume first-edition chapter numbering. Focus on data models, storage/retrieval, encoding/evolution, replication, partitioning, transactions, distributed-system problems, consistency/consensus, batch and stream processing.' },
    { t: 'p', html: '<b>Software Architecture: The Hard Parts:</b> read alongside Weeks 15–17. Use it to reason about monolith vs microservices, service boundaries, coupling, data ownership, communication styles and trade-offs. For each architecture decision, write the option chosen, alternatives, benefits, costs and failure implications.' },
    { t: 'callout', html: '<b>Reading method:</b> before a chapter, write 2–3 questions; while reading, note concepts and diagrams; afterward, write a 5–10 sentence summary and connect it to one real system. Avoid passive highlighting.' }] };

  C.cs = { num: '7', title: 'CS fundamentals and backend engineering', intro: [
    { t: 'table', head: ['Area', 'Core topics', 'Be ready to explain'], rows: [
      ['<b>Operating systems</b>', 'Processes/threads, context switches, stack/heap, virtual memory, deadlocks', 'How shared state and deadlocks arise.'],
      ['<b>Concurrency</b>', 'Race conditions, locks, mutexes, semaphores, atomicity, thread safety', 'How to protect shared state and prevent duplicate work.'],
      ['<b>Networking</b>', 'DNS, TCP, HTTP/HTTPS, TLS, sockets, load balancers', 'How a request travels through the network.'],
      ['<b>Databases</b>', 'Indexes, joins, query plans, ACID, isolation, locks', 'Why indexes help reads and may add write cost.'],
      ['<b>Backend APIs</b>', 'REST, status codes, validation, auth concepts, pagination, idempotency', 'How to make writes safe to retry.'],
      ['<b>Testing</b>', 'Unit/integration/contract tests, mocks, test data, regression', 'What to mock and what to test end-to-end.'],
      ['<b>Production</b>', 'Logs, metrics, traces, alerts, deployments, rollback, incidents', 'How to diagnose latency/errors and recover.']] },
    { t: 'list', title: 'Backend technology baseline', items: ['<b>PostgreSQL:</b> schema, joins, indexes, transactions, query plans, connection pools and migrations.', '<b>Redis:</b> caching, TTL, eviction and invalidation pitfalls.', '<b>Kafka/queue:</b> producers, consumers, partitions, offsets, retries, dead-letter queues and delivery semantics.', '<b>Docker:</b> images, containers, volumes, ports and environment configuration.', '<b>Cloud:</b> choose one provider; understand compute, object storage, networking, IAM, managed databases and monitoring.'] }] };

  C.project = {
    num: '8', title: 'Practical project: data ingestion and monitoring service', blocks: [
      { t: 'p', html: 'Build one coherent backend project rather than many small demos. A service that accepts events, validates/batches them, processes asynchronously, stores event/time-series data and exposes query/health APIs lets you demonstrate backend engineering and system-design concepts.' },
      { t: 'table', head: ['Layer', 'Suggested stack', 'Deliverable'], rows: [
        ['<b>API</b>', 'Python + FastAPI', 'Ingestion endpoint, validation, pagination, health and API docs.'], ['<b>Database</b>', 'PostgreSQL; TimescaleDB if justified', 'Schema, migrations, indexes, retention and query examples.'],
        ['<b>Async</b>', 'Redis queue or Kafka', 'Worker, batching, retries, idempotency and dead-letter handling.'], ['<b>Observability</b>', 'Structured logs + Prometheus/Grafana', 'Request/worker metrics, dashboard and alert examples.'],
        ['<b>Packaging</b>', 'Docker Compose', 'Repeatable local startup and documented config.'], ['<b>Quality</b>', 'pytest + integration tests', 'Validation, duplicates, retries and failure-path tests.']] },
      { t: 'checklist', id: 'proj-ms', title: 'Build milestones', items: ['1. Define use cases, architecture diagram, API contract and data model.', '2. Implement API, persistence, migrations and tests.', '3. Add async worker, batching, retries and idempotency.', '4. Add observability, Docker and failure demonstrations.', '5. Write README, architecture decisions, trade-offs and a five-minute walkthrough.'] },
      { t: 'callout', warn: true, html: 'Do not disclose employer-confidential code, data, diagrams or internal metrics. Use a clean independent implementation and only discuss work examples you are authorized to share.' }
    ]
  };

  C.companies = {
    num: '9', title: 'Company-specific interview reference library', blocks: [
      { t: 'p', html: 'Use company material to understand the process and adapt preparation. Public guides can change, and some pages describe logistics rather than a complete technical syllabus. The actual team, level, location and job description determine the interview loop.' },
      { t: 'companies' },
      { t: 'callout', html: '<b>Useful role-level framing (approximate only):</b> Amazon SDE II, Google L4, Meta E4 and Microsoft Software Engineer II can be reasonable comparison points for experienced individual-contributor roles, but leveling systems are not interchangeable. Scope, autonomy, impact and interview expectations vary by organization and team.' },
      { t: 'p', html: '<b>Official company resources and links:</b> Amazon SDE II prep: ' + L(U.amazon, 'Amazon Jobs') + '. Google: ' + L(U.googleTdg, 'Google Tech Dev Guide') + ' and ' + L(U.googleCareers, 'Google Careers') + '. Microsoft: ' + L(U.microsoft, 'Hiring Tips') + '. NVIDIA: ' + L(U.nvidia, 'Careers') + '. Meta: ' + L(U.meta, 'Meta Careers') + '. Apple: ' + L(U.apple, 'Apple Jobs') + '. Netflix: ' + L(U.netflix, 'Netflix Jobs') + '. Uber: ' + L(U.uber, 'Uber Careers') + '. LinkedIn: ' + L(U.linkedin, 'LinkedIn Careers') + '.' },
      { t: 'p', html: '<span class="muted small">Company interview processes and job requirements change. Verify each link and the exact role description before applying.</span>' }
    ]
  };
  // Per-company study checklist (same four steps for every company).
  SEED.companyChecklist = ['Save the official interview guide, job description and exact role/level.', 'Extract required languages, core systems, domain skills and stated interview stages.', 'Map each requirement to your study plan; do not assume every team uses the same loop.', 'Practice the likely coding/design/behavioral format and prepare questions for the recruiter.'];

  C.stories = { num: '10', title: 'Behavioral interviews — STAR stories', intro: [
    { t: 'p', html: 'For 3–5 years of experience, demonstrate independent delivery, sound technical judgment, collaboration, debugging and operational ownership.' },
    { t: 'table', title: 'Prepare 8–10 STAR stories', head: ['Theme', 'What your story should show'], rows: [
      ['<b>Ownership</b>', 'You owned a component, delivery or ambiguous problem.'], ['<b>Technical depth</b>', 'You diagnosed a difficult bug or made a meaningful design decision.'],
      ['<b>Impact</b>', 'You improved latency, reliability, cost, quality or productivity; use truthful metrics.'], ['<b>Failure / learning</b>', 'You took accountability and changed a process or design.'],
      ['<b>Disagreement</b>', 'You resolved a technical disagreement using evidence and collaboration.'], ['<b>Incident</b>', 'You mitigated an issue, found root cause and prevented recurrence.'],
      ['<b>Prioritization</b>', 'You made trade-offs under deadline/resource constraints.'], ['<b>Teamwork / mentoring</b>', 'You helped a teammate or improved team execution.']] },
    { t: 'list', title: 'STAR structure', items: ['<b>Situation/Task:</b> short context and what was at stake.', '<b>Action:</b> most of the answer; your decisions, steps and collaboration.', '<b>Result:</b> outcome, evidence and learning.'] }] };

  C.mocks = { num: '10', title: 'Mock interview cadence', intro: [
    { t: 'list', items: ['From Week 5: one timed coding mock per week.', 'From Week 10: one LLD or HLD mock per week.', 'From Week 15: practice a realistic loop with coding, design, behavioral and project deep dive.'] }] };

  C.resume = {
    num: '10', title: 'Resume & ATS: tailor, audit and check every application', blocks: [
      { t: 'list', title: 'Resume and applications (Section 10)', items: ['Use a concise, impact-focused resume: systems built, APIs, databases, reliability, testing, ownership and measurable outcomes.', 'Review 25–40 target US job descriptions; tally language/framework/cloud requirements before choosing extra study.', 'Search SDE II, Software Engineer II, Backend Engineer, Platform Engineer and relevant infrastructure roles.', 'Track company, title/level, location, required skills, date, referral, stage and follow-up → <a href="#/jobs">Application tracker</a>.', 'Clarify work authorization and sponsorship requirements early.'] },
      { t: 'h', text: 'Tailor, audit & update your resume for every application' },
      { t: 'p', html: '<b>1. Keep a master resume and a role-specific copy.</b> Maintain one complete master resume containing all verified experience, projects, skills, metrics, and accomplishments. For each application, duplicate it and create a role-specific version (for example: <code>Company_Role_Resume_2026-12-15.docx</code>). Never edit your only master copy.' },
      { t: 'list', title: '2. Collect the job description and identify what matters', items: ['Save the full job description, including responsibilities, required qualifications, preferred qualifications, level, location, and team/product context.', 'Separate must-haves from nice-to-haves. Highlight repeated technical terms, core responsibilities, system scale, reliability expectations, and collaboration/ownership language.', 'Identify the role\'s emphasis: backend services, distributed systems, infrastructure, data platforms, ML systems, developer tools, or full-stack.', 'Build a short evidence map: for each important requirement, point to a real project, work example, measurable result, or skill you can honestly demonstrate.'] },
      { t: 'p', html: '<b>3. Score the match before editing.</b> Use a simple 0–2 score for each major requirement: 0 = no evidence, 1 = partial/adjacent evidence, 2 = strong direct evidence. Prioritize the requirements that appear repeatedly or are explicitly marked required. This is a planning aid, not an ATS score. (The <a href="#/jobs">application tracker</a> computes this match for you.)' },
      { t: 'list', title: '4. Tailor the resume in this order', items: ['<b>Headline / summary:</b> specific and factual; reflect the role\'s level and strongest matching area; avoid generic claims such as "passionate rockstar."', '<b>Skills:</b> relevant, demonstrable skills first, grouped (Languages, Backend, Data, Cloud/DevOps, Testing/Observability). Do not add a technology merely because it appears in the posting.', '<b>Experience bullets:</b> reorder so the most relevant accomplishments appear first; rewrite for clarity without changing the facts.', '<b>Projects:</b> feature only projects that reinforce the role; describe architecture, your contribution, decisions and outcomes.', '<b>Education / extras:</b> concise and relevant; certifications or publications only when they add credible evidence.'] },
      { t: 'p', html: '<b>5. Evidence-based bullets:</b> Action + what you built/changed + technical approach or scale + measurable result / why it mattered. Example structure: "Redesigned [service/workflow] using [technology], reducing [latency/failures/manual effort] by [verified amount] for [measured workload]." If you do not have a reliable metric, state the concrete outcome without inventing a number.' },
      { t: 'list', title: '6. ATS and formatting quality check', items: ['Clean, single-column layout with standard section headings; avoid graphics, skill bars, text boxes, and complex tables.', 'Consistent dates, job titles, punctuation, and tense; concise bullets.', 'Use exact job-description terminology where it truthfully describes your experience; do not keyword-stuff or hide keywords.', 'Spell out an acronym once when useful (e.g. "continuous integration/continuous delivery (CI/CD)").', 'Check that the PDF text can be selected/copied and the exported file opens correctly. Follow the employer\'s requested format.', 'For a 3–5 year profile, a focused one- or two-page resume.'] },
      { t: 'list', title: '7. Final truthfulness and interview-defensibility audit', items: ['Can you explain every listed technology, tool, and architecture choice at a practical level?', 'Can you describe exactly what you personally owned versus what the team delivered?', 'Are all numbers, scale claims, performance improvements, and dates accurate and supportable?', 'Does each bullet describe work you actually did? Remove inflated ownership, fabricated metrics, and unsupported proficiency claims.', 'Does the resume tell a consistent story with your LinkedIn profile and application form?'] },
      { t: 'prompt', i: 0, title: '8. A reusable prompt for each job application' },
      { t: 'p', html: '<b>9. Maintain an application tracker</b> — company, role/title and level, job URL, date applied, resume version, top 5 requirements, strongest matching evidence, gaps, recruiter/contact, status, next follow-up date, interview notes. → <a href="#/jobs">Open the tracker</a>' },
      { t: 'static-list', title: '10. The repeatable per-application checklist (tick it per application in the tracker)', items: 'applicationChecklist' },
      { t: 'callout', html: '<b>Best practice:</b> Tailor for relevance, not reinvention. A strong resume is a truthful, selective presentation of your experience—not a rewritten version of the job description.' },
      { t: 'h', text: 'ATS pre-application check' },
      { t: 'p', html: 'Make this a mandatory final gate before submitting every application. No third-party checker can perfectly reproduce an employer\'s ATS or guarantee an interview.' },
      { t: 'table', title: '1. Use different tools for different checks', head: ['Tool', 'Use it for'], rows: [
        [L(U.openresume, 'OpenResume'), 'Parsing check. Confirm extracted text preserves your name, contact details, job titles, employers, dates, headings, and bullet order.'],
        [L(U.jobscan, 'Jobscan'), 'Job-description match. Compare the tailored resume with the exact posting; review missing relevant skills and keywords. Free scans may be limited.'],
        [L(U.resumeworded, 'Resume Worded'), 'Writing and impact review: vague bullets, weak action language, clearer results.'],
        [L(U.teal, 'Teal'), 'Tailoring and application tracking: role-specific versions and application status.']] },
      { t: 'olist', title: '2. Run this sequence before every application', items: ['Save the complete job description and its URL. Note the company, exact title, level, location, and date.', 'Create a role-specific copy from your master resume. Keep the master unchanged.', 'Run the resume through ' + L(U.openresume, 'OpenResume') + ' and inspect the extracted text. Fix scrambled sections, missing text, or incorrect reading order.', 'Compare the tailored resume with the exact posting in ' + L(U.jobscan, 'Jobscan') + '. Include only skills you genuinely have and can discuss.', 'Use ' + L(U.resumeworded, 'Resume Worded') + ' to inspect bullet clarity, action verbs, and evidence of impact.', 'Use ' + L(U.teal, 'Teal') + ' or <a href="#/jobs">your own tracker</a> to record the resume version, job link, date applied, status, and follow-up.', 'Bring the job description, resume, and checker feedback into ChatGPT for a final evidence-based review.', 'Export the requested file format, reopen the final PDF, check links and contact details, and save the exact submitted copy.'] },
      { t: 'static-list', title: '3. Final ATS and application checklist (tick it per application in the tracker)', items: 'atsChecklist' },
      { t: 'prompt', i: 1, title: '4. Reusable ATS review prompt' },
      { t: 'callout', warn: true, html: '<b>Privacy note:</b> A resume contains personal information. Before uploading it to any third-party checker, review its privacy, storage, and data-retention policies. <b>Decision rule:</b> treat ATS tools as diagnostic aids, not gatekeepers. A cleanly parsed, relevant, honest resume is the target—not a 100% score.' }
    ]
  };

  C.jobs = { num: '10', title: 'Application tracker', intro: [
    { t: 'p', html: 'Record company, role/title and level, job URL, date applied, resume version, top requirements with 0–2 evidence scores, gaps, contact, status, follow-up and interview notes. Each application carries the per-application and ATS checklists from <a href="#/resume">Resume &amp; ATS</a>.' }] };

  C.automation = {
    num: '10', title: 'Automate your daily job search', blocks: [
      { t: 'p', html: 'The aim is to reduce repetitive searching and form-filling so you can focus on learning and interview preparation. A practical setup combines a job-discovery platform, a resume-matching workflow, an application tracker, and a short human approval step.' },
      { t: 'table', title: '1. Tools to evaluate', head: ['Tool', 'What it offers'], rows: [
        [L(U.simplify, 'Simplify'), 'Job discovery and application autofill; its Copilot can reduce repetitive form entry. Review the current product and plan features before relying on automatic submissions.'],
        [L(U.jobcopilot, 'JobCopilot'), 'Job discovery and automated application workflows. Check supported sites, review controls, pricing, and current terms.'],
        [L(U.loopcv, 'LoopCV'), 'Job-search automation and application workflows. Confirm current coverage, review mode, and pricing.'],
        [L(U.jobscan, 'Jobscan'), 'Matching a resume to a specific job description and identifying relevant keyword gaps; treat its score as a diagnostic.']] },
      { t: 'p', html: '<span class="muted small">Product features, supported job boards, pricing, and automation policies can change. Verify them directly before subscribing or connecting accounts.</span>' },
      { t: 'olist', title: '2. Recommended daily workflow', items: ['Discover new US openings each day for SDE II, Software Engineer II, Backend Engineer, and closely related roles.', 'Filter for the target experience range (≈3–5 years), relevant Python/C++ work, backend/distributed-systems responsibilities, location, and other must-haves.', 'Deduplicate postings and exclude roles already applied to or previously reviewed.', 'Compare each posting with the master resume. Explain the match using evidence; flag missing requirements rather than pretending they are met.', 'Prioritize a manageable shortlist: company, title, level, location, posting date, salary when disclosed, job link, fit rationale, and gaps.', 'For selected roles, prepare a tailored resume and optional cover letter using only verified experience. Run the <a href="#/resume">ATS checks</a>.', 'Prepare application answers, but leave legal declarations, work authorization, sponsorship, demographic questions, salary expectations, and uncertain answers for you to verify.', 'Ask for approval before submitting. Record the exact resume version, job URL, submission date, and status in the <a href="#/jobs">tracker</a>.'] },
      { t: 'p', html: '<b>3. What should be automated vs. reviewed.</b> <b>Automate:</b> discovering postings, collecting job descriptions, filtering by stated criteria, detecting duplicates, comparing requirements with resume evidence, drafting tailored documents, and updating a tracker. <b>Keep human review:</b> final resume approval, accuracy of experience and metrics, work authorization and sponsorship answers, legal attestations, demographic or voluntary disclosures, salary expectations, and final submission.' },
      { t: 'p', html: '<b>4. Daily report format:</b> company; exact job title and level; location/work arrangement; job URL; date found; salary range if disclosed; fit summary; matching evidence; missing or uncertain requirements; resume version prepared; ATS/parsing issues; application status; and action needed from you.' },
      { t: 'checklist', id: 'jobauto-setup', title: '5. Setup checklist', items: ['Create and maintain one master resume with verified experience, projects, skills, and metrics.', 'Set target titles: SDE II, Software Engineer II, Backend Software Engineer, and equivalent mid-level roles.', 'Set target geography and work arrangement; do not assume remote or nationwide flexibility.', 'Choose target companies and job sources; include official company career pages where possible.', 'Create a tracker with applied, shortlisted, rejected, interview, and follow-up statuses.', 'Connect only the accounts and permissions needed; review privacy, data retention, and platform terms.', 'Start in review-before-submit mode. Measure match quality and error rate before considering more automation.'] },
      { t: 'prompt', i: 2, title: '6. Reusable instruction for a daily job-search assistant' },
      { t: 'callout', warn: true, html: '<b>7. Important limitation:</b> A scheduled daily report can automate discovery and preparation only to the extent the connected tools and job sources support it. It does not guarantee complete coverage, real-time detection, successful form completion, or submission. <b>Recommended operating model:</b> automate discovery, matching, tailoring, and preparation; keep final approval with you.' }
    ]
  };

  C.routine = {
    num: '11', title: 'Weekly study routine and final checklist', blocks: [
      { t: 'table', title: 'Sample weekday session (about 2.5 hours)', head: ['Time', 'Task', 'Method'], rows: SEED.sessionTemplate.map(function (r) { return ['<b>' + r[0] + '</b>', r[1], r[2]]; }) },
      { t: 'p', html: '<b>Weekly cadence:</b> Mon: core concept + DSA; Tue: DSA + video/book; Wed: DSA + implementation; Thu: DSA + design/project application; Fri: retry missed problems and summarize; Sat: mock or longer project session; Sun: rest/light review.' },
      { t: 'readiness' },
      { t: 'callout', html: '<b>Your default strategy:</b> Primary language: Python. Secondary: C++. Primary priorities: DSA, HLD, LLD, CS fundamentals, databases, distributed systems and project depth. Books: DDIA 2nd edition + Software Architecture: The Hard Parts. Video: ' + L(U.cnc, 'Concept &amp; Coding by Shrayansh') + ', using free lessons aligned to this sequence. Spring Boot: defer unless your target postings justify it.' },
      { t: 'p', html: '<b>Final principle:</b> You do not need to finish every playlist or learn every framework. You need to become an engineer who can solve problems, design reliable systems, explain trade-offs, build and operate software, and communicate personal impact. Consistent deliberate practice beats resource-hopping.' }
    ]
  };

  C.advanced = {
    num: 'A', title: 'Backend, Cloud Architecture, Messaging & AI Agent Learning Plan', blocks: [
      { t: 'p', html: 'This addendum expands the SDE II plan with message queues (especially Apache Kafka), microservices, cloud architecture, Hugging Face agents, and AI agent architecture. The resources are free learning materials or free documentation at the time of preparation; some cloud labs, hosted services, certificates, and usage may incur charges.' },
      { t: 'h', text: '1. Apache Kafka and message queues' },
      { t: 'p', html: '<b>Why learn this:</b> Message brokers and event streaming are core distributed-systems topics for backend/platform interviews. Learn both the concepts and the operational trade-offs—not just Kafka commands.' },
      { t: 'table', title: 'Recommended free resources', head: ['Resource', 'What to study', 'Link'], rows: [
        ['Confluent Developer – Apache Kafka 101', 'Beginner introduction to Kafka, brokers, topics, partitions, producers, consumers, and streaming.', L(U.kafka101, 'Free course')],
        ['Confluent Kafka Fundamentals', 'Structured fundamentals and knowledge checks; verify current course/accreditation terms.', L(U.confluentTraining, 'Course portal')],
        ['Apache Kafka documentation', 'Architecture, design, producer/consumer APIs, delivery semantics, transactions, and operations.', L(U.kafkaDocs, 'Official docs')],
        ['Kafka tutorials', 'Hands-on walkthroughs for getting started and building producers/consumers.', L(U.kafkaQuick, 'Tutorials')]] },
      { t: 'topics', section: 0 },
      { t: 'callout', html: '<b>Hands-on target:</b> Build a Python producer that publishes simulated equipment/telemetry events, a consumer that validates and stores them, and a retry/dead-letter path. Add metrics for throughput, consumer lag, processing failures, and end-to-end latency. Use Docker Compose locally; a paid managed Kafka cluster is not required.' },
      { t: 'h', text: '2. Microservices and cloud architecture' },
      { t: 'p', html: '<b>Learning goal:</b> Be able to design a service-based application, explain its data and communication boundaries, deploy it on a cloud platform, and reason about reliability, security, cost, and operations.' },
      { t: 'table', title: 'Free official learning resources', head: ['Provider / resource', 'Focus', 'Link'], rows: [
        ['AWS Skill Builder', 'Free digital training catalog; cloud fundamentals, architecture, containers, serverless, and messaging modules. Some labs/subscriptions are paid.', L(U.awsTraining, 'Free training')],
        ['AWS Architecture Center', 'Reference architectures, Well-Architected guidance, microservices, event-driven design, and reliability patterns.', L(U.awsArch, 'Architecture Center')],
        ['Microsoft Learn – Azure Architecture', 'Cloud design fundamentals, architecture patterns, reliability, scalability, security, and cost optimization.', L(U.azureArch, 'Architecture Center')],
        ['Google Cloud training', 'Cloud learning catalog; no-cost access varies by program/credits. Architecture, containers, networking, data services.', L(U.gcpTraining, 'Training')],
        ['CNCF free courses', 'Cloud-native building blocks such as Kubernetes, service mesh, and Protocol Buffers. Select free courses.', L(U.cncf, 'Course catalog')]] },
      { t: 'topics', section: 1 },
      { t: 'callout', html: '<b>Interview expectation:</b> Explain why you chose a monolith or microservices, how services communicate, what happens when a dependency fails, how data consistency is handled, and how you monitor and deploy the system. Do not assume microservices are automatically better; discuss complexity and operational cost.' },
      { t: 'h', text: '3. Hugging Face AI Agents and AI agent architecture' },
      { t: 'p', html: 'Treat this as applied software engineering. The goal is to understand how an agent uses a model, tools, state, and control flow to complete a task, and how to evaluate and operate it safely—not simply how to write prompts.' },
      { t: 'table', title: 'Free learning resources', head: ['Resource', 'What it teaches', 'Link'], rows: [
        ['Hugging Face Agents Course', 'Build agents using smolagents, LlamaIndex, and LangGraph; practical agent concepts and exercises. Free completion certificate subject to its requirements.', L(U.hfAgents, 'Start course')],
        ['Hugging Face MCP Course', 'Model Context Protocol concepts and building MCP-connected applications.', L(U.hfMcp, 'MCP course')],
        ['DeepLearning.AI – Agentic AI', 'Agent design patterns including tool use, planning, reflection, and multi-agent workflows; free access terms can vary.', L(U.dlai, 'Course catalog')],
        ['OpenAI Academy – Design and Build Agentic Systems', 'Practical system design for multi-agent workflows, roles, tools, handoffs, and controls.', L(U.openaiAcademy, 'OpenAI Academy')],
        ['Microsoft Learn – Develop AI agents on Azure', 'Agent development with Microsoft Foundry Agent Service and Microsoft Agent Framework; free self-paced modules.', L(U.msAgents, 'Learning path')]] },
      { t: 'topics', section: 2 },
      { t: 'callout', html: '<b>Architecture rule of thumb:</b> Start with a single-agent workflow and a small, explicit set of tools. Add multi-agent roles only when there is a clear separation of responsibilities or measurable benefit. More agents add coordination, latency, cost, and failure modes.' },
      { t: 'h', text: '4. Integrated capstone: event-driven AI incident assistant' },
      { t: 'p', html: 'Build one portfolio project that connects the new subjects rather than four unrelated demos. Use synthetic application logs or telemetry data so the project is safe to share publicly and does not expose employer information.' },
      { t: 'table', title: 'Suggested architecture', head: ['Component', 'Responsibility'], rows: [
        ['<b>FastAPI ingestion service</b>', 'Accept events, validate schemas, authenticate clients, and publish messages.'], ['<b>Kafka</b>', 'Buffer and distribute events; partition by a stable key; support replay and consumer groups.'],
        ['<b>Processing consumer</b>', 'Enrich, deduplicate, classify, and persist events to PostgreSQL.'], ['<b>Storage and retrieval</b>', 'Store normalized events and searchable incident context; optionally use pgvector for embeddings.'],
        ['<b>AI agent service</b>', 'Answer incident questions, retrieve relevant evidence, summarize patterns, and call approved read-only tools.'], ['<b>Observability</b>', 'Expose metrics, logs, traces, consumer lag, agent latency, token/cost estimates, and error rates.'],
        ['<b>Deployment</b>', 'Docker Compose locally; document a cloud deployment option and secure configuration.']] },
      { t: 'checklist', id: 'cap-ms', title: 'Suggested build milestones', items: ['Milestone 1 – Messaging: producer/consumer flow, schema validation, retries, dead-letter handling, and tests.', 'Milestone 2 – Service boundaries: split ingestion, processing, and query APIs; document API contracts and data ownership.', 'Milestone 3 – Cloud readiness: containerize services, health checks, secrets/config handling, deployment diagram, cloud cost/security note.', 'Milestone 4 – Agent workflow: read-only agent with two or three tools, RAG over sample incidents, source citations, explicit stopping rules.', 'Milestone 5 – Production quality: dashboards, tracing, load tests, failure injection, evaluation dataset, short architecture decision record.'] },
      { t: 'checklist', id: 'cap-pub', title: 'What to publish in GitHub', items: ['Readable README with setup instructions, sample data, architecture diagram, API examples, and demo screenshots.', 'Architecture decision records explaining Kafka vs direct HTTP, database choices, partition key, and agent design.', 'Automated tests, Docker Compose, CI workflow, sample environment file without secrets, and operational runbook.', 'A short benchmark report with measured throughput, latency, failure behavior, and agent evaluation results.'] },
      { t: 'h', text: '5. Suggested 8-week study sequence' },
      { t: 'checklist', id: 'adv-8wk', title: 'Tick each block when its deliverable is done', items: ['Weeks 1–2 — Kafka basics, producers/consumers, partitions, offsets, delivery semantics, retries → Working event pipeline with tests.', 'Weeks 3–4 — Microservices, API boundaries, data ownership, resilience, Docker, cloud fundamentals → Three-service design and deployment diagram.', 'Week 5 — Cloud architecture, networking, IAM, managed services, observability, cost and reliability → Cloud-ready architecture and runbook.', 'Week 6 — Hugging Face Agents Course and basic tool-using agent implementation → Single-agent prototype with tools.', 'Week 7 — Agent architecture: state, RAG, orchestration, guardrails, evaluation, MCP concepts → Grounded incident assistant with evaluation cases.', 'Week 8 — Integrate, test, measure, document, and prepare interview explanations → Portfolio-ready project and system design walkthrough.'] },
      { t: 'callout', html: '<b>Balance with interview preparation:</b> Treat this as an 8-week parallel track, not a replacement for DSA, system design practice, or behavioral preparation. A reasonable target is 3–4 hours per week for the new topics, increasing only when the core SDE interview routine remains on track.' },
      { t: 'p', html: '<span class="muted small">Course availability, free tiers, certification terms, lab credits, and product names can change. Always set budgets and shut down cloud resources after practice.</span>' }
    ]
  };

  window.CONTENT = C;
  window.CONTENT_PDF = 'docs/Final_US_SDE_Interview_and_Job_Switch_Guide_Complete_With_Backend_Cloud_AI.pdf';
})();
