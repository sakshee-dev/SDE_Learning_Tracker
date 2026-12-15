// Static curriculum content. Sourced from "Final US SDE Interview & Job-Switch Guide" + SWE_Backend_Interview_Roadmap.md.
window.SEED = (function () {
  const patterns = [
    { id: 'arrays', name: 'Arrays / strings', target: 18, master: 'Traversal, prefix sums, sorting, 2D arrays, edge cases.' },
    { id: 'hash', name: 'Hash maps / sets', target: 12, master: 'Frequency maps, lookup, grouping and duplicates.' },
    { id: 'twoptr', name: 'Two pointers / sliding window', target: 12, master: 'Invariants, window updates, sorted-array reasoning.' },
    { id: 'bsearch', name: 'Binary search', target: 9, master: 'Boundaries, answer-space search, off-by-one correctness.' },
    { id: 'linear', name: 'Linked lists / stacks / queues', target: 14, master: 'Pointer manipulation, monotonic stack, deque.' },
    { id: 'trees', name: 'Trees / BST / heaps', target: 20, master: 'DFS/BFS, recursion, validation, LCA, top-k.' },
    { id: 'graphs', name: 'Graphs', target: 14, master: 'BFS/DFS, visited states, topological order, shortest paths.' },
    { id: 'dp', name: 'Dynamic programming', target: 15, master: 'State, recurrence, base cases, memoization/tabulation.' },
    { id: 'bgi', name: 'Backtracking / greedy / intervals', target: 14, master: 'Pruning, merge intervals, greedy reasoning.' },
    { id: 'misc', name: 'Union-find / tries / bit basics', target: 6, master: 'Connected components, prefix search, bit operations.' }
  ];

  // name|slug|difficulty
  const raw = {
    arrays: `Best Time to Buy and Sell Stock|best-time-to-buy-and-sell-stock|E
Product of Array Except Self|product-of-array-except-self|M
Maximum Subarray|maximum-subarray|M
Range Sum Query - Immutable|range-sum-query-immutable|E
Subarray Sum Equals K|subarray-sum-equals-k|M
Find Pivot Index|find-pivot-index|E
Rotate Image|rotate-image|M
Spiral Matrix|spiral-matrix|M
Set Matrix Zeroes|set-matrix-zeroes|M
Merge Sorted Array|merge-sorted-array|E
Majority Element|majority-element|E
Rotate Array|rotate-array|M
Sort Colors|sort-colors|M
Next Permutation|next-permutation|M
Longest Common Prefix|longest-common-prefix|E
String Compression|string-compression|M
Encode and Decode Strings|encode-and-decode-strings|M
Merge Strings Alternately|merge-strings-alternately|E`,
    hash: `Contains Duplicate|contains-duplicate|E
Valid Anagram|valid-anagram|E
Two Sum|two-sum|E
Group Anagrams|group-anagrams|M
Top K Frequent Elements|top-k-frequent-elements|M
Longest Consecutive Sequence|longest-consecutive-sequence|M
Valid Sudoku|valid-sudoku|M
Isomorphic Strings|isomorphic-strings|E
Ransom Note|ransom-note|E
Happy Number|happy-number|E
Insert Delete GetRandom O(1)|insert-delete-getrandom-o1|M
Contiguous Array|contiguous-array|M`,
    twoptr: `Valid Palindrome|valid-palindrome|E
Move Zeroes|move-zeroes|E
Two Sum II - Input Array Is Sorted|two-sum-ii-input-array-is-sorted|M
3Sum|3sum|M
Container With Most Water|container-with-most-water|M
Trapping Rain Water|trapping-rain-water|H
Longest Substring Without Repeating Characters|longest-substring-without-repeating-characters|M
Longest Repeating Character Replacement|longest-repeating-character-replacement|M
Permutation in String|permutation-in-string|M
Minimum Size Subarray Sum|minimum-size-subarray-sum|M
Minimum Window Substring|minimum-window-substring|H
Sliding Window Maximum|sliding-window-maximum|H`,
    bsearch: `Binary Search|binary-search|E
Search a 2D Matrix|search-a-2d-matrix|M
Koko Eating Bananas|koko-eating-bananas|M
Find Minimum in Rotated Sorted Array|find-minimum-in-rotated-sorted-array|M
Search in Rotated Sorted Array|search-in-rotated-sorted-array|M
Find First and Last Position of Element in Sorted Array|find-first-and-last-position-of-element-in-sorted-array|M
Time Based Key-Value Store|time-based-key-value-store|M
Capacity To Ship Packages Within D Days|capacity-to-ship-packages-within-d-days|M
Median of Two Sorted Arrays|median-of-two-sorted-arrays|H`,
    linear: `Valid Parentheses|valid-parentheses|E
Implement Queue using Stacks|implement-queue-using-stacks|E
Min Stack|min-stack|M
Evaluate Reverse Polish Notation|evaluate-reverse-polish-notation|M
Daily Temperatures|daily-temperatures|M
Car Fleet|car-fleet|M
Largest Rectangle in Histogram|largest-rectangle-in-histogram|H
Reverse Linked List|reverse-linked-list|E
Merge Two Sorted Lists|merge-two-sorted-lists|E
Linked List Cycle|linked-list-cycle|E
Reorder List|reorder-list|M
Remove Nth Node From End of List|remove-nth-node-from-end-of-list|M
Copy List with Random Pointer|copy-list-with-random-pointer|M
Add Two Numbers|add-two-numbers|M
Find the Duplicate Number|find-the-duplicate-number|M
LRU Cache|lru-cache|M
Merge k Sorted Lists|merge-k-sorted-lists|H
Next Greater Element I|next-greater-element-i|E
Linked List Cycle II|linked-list-cycle-ii|M`,
    trees: `Invert Binary Tree|invert-binary-tree|E
Maximum Depth of Binary Tree|maximum-depth-of-binary-tree|E
Diameter of Binary Tree|diameter-of-binary-tree|E
Balanced Binary Tree|balanced-binary-tree|E
Same Tree|same-tree|E
Subtree of Another Tree|subtree-of-another-tree|E
Lowest Common Ancestor of a Binary Search Tree|lowest-common-ancestor-of-a-binary-search-tree|M
Binary Tree Level Order Traversal|binary-tree-level-order-traversal|M
Binary Tree Right Side View|binary-tree-right-side-view|M
Count Good Nodes in Binary Tree|count-good-nodes-in-binary-tree|M
Validate Binary Search Tree|validate-binary-search-tree|M
Kth Smallest Element in a BST|kth-smallest-element-in-a-bst|M
Construct Binary Tree from Preorder and Inorder Traversal|construct-binary-tree-from-preorder-and-inorder-traversal|M
Lowest Common Ancestor of a Binary Tree|lowest-common-ancestor-of-a-binary-tree|M
Binary Tree Maximum Path Sum|binary-tree-maximum-path-sum|H
Serialize and Deserialize Binary Tree|serialize-and-deserialize-binary-tree|H
Kth Largest Element in a Stream|kth-largest-element-in-a-stream|E
Last Stone Weight|last-stone-weight|E
K Closest Points to Origin|k-closest-points-to-origin|M
Kth Largest Element in an Array|kth-largest-element-in-an-array|M
Task Scheduler|task-scheduler|M
Find Median from Data Stream|find-median-from-data-stream|H`,
    graphs: `Number of Islands|number-of-islands|M
Max Area of Island|max-area-of-island|M
Clone Graph|clone-graph|M
Walls and Gates|walls-and-gates|M
Rotting Oranges|rotting-oranges|M
Pacific Atlantic Water Flow|pacific-atlantic-water-flow|M
Surrounded Regions|surrounded-regions|M
Course Schedule|course-schedule|M
Course Schedule II|course-schedule-ii|M
Graph Valid Tree|graph-valid-tree|M
Number of Connected Components in an Undirected Graph|number-of-connected-components-in-an-undirected-graph|M
Word Ladder|word-ladder|H
Network Delay Time|network-delay-time|M
Cheapest Flights Within K Stops|cheapest-flights-within-k-stops|M
Min Cost to Connect All Points|min-cost-to-connect-all-points|M
Alien Dictionary|alien-dictionary|H`,
    dp: `Climbing Stairs|climbing-stairs|E
Min Cost Climbing Stairs|min-cost-climbing-stairs|E
House Robber|house-robber|M
House Robber II|house-robber-ii|M
Longest Palindromic Substring|longest-palindromic-substring|M
Palindromic Substrings|palindromic-substrings|M
Decode Ways|decode-ways|M
Coin Change|coin-change|M
Maximum Product Subarray|maximum-product-subarray|M
Word Break|word-break|M
Longest Increasing Subsequence|longest-increasing-subsequence|M
Partition Equal Subset Sum|partition-equal-subset-sum|M
Unique Paths|unique-paths|M
Longest Common Subsequence|longest-common-subsequence|M
Coin Change II|coin-change-ii|M
Target Sum|target-sum|M
Best Time to Buy and Sell Stock with Cooldown|best-time-to-buy-and-sell-stock-with-cooldown|M
Edit Distance|edit-distance|M`,
    bgi: `Subsets|subsets|M
Combination Sum|combination-sum|M
Permutations|permutations|M
Subsets II|subsets-ii|M
Combination Sum II|combination-sum-ii|M
Word Search|word-search|M
Palindrome Partitioning|palindrome-partitioning|M
Letter Combinations of a Phone Number|letter-combinations-of-a-phone-number|M
N-Queens|n-queens|H
Jump Game|jump-game|M
Jump Game II|jump-game-ii|M
Gas Station|gas-station|M
Hand of Straights|hand-of-straights|M
Partition Labels|partition-labels|M
Merge Intervals|merge-intervals|M
Insert Interval|insert-interval|M
Non-overlapping Intervals|non-overlapping-intervals|M
Meeting Rooms|meeting-rooms|E
Meeting Rooms II|meeting-rooms-ii|M`,
    misc: `Implement Trie (Prefix Tree)|implement-trie-prefix-tree|M
Design Add and Search Words Data Structure|design-add-and-search-words-data-structure|M
Word Search II|word-search-ii|H
Redundant Connection|redundant-connection|M
Accounts Merge|accounts-merge|M
Single Number|single-number|E
Number of 1 Bits|number-of-1-bits|E
Counting Bits|counting-bits|E
Reverse Bits|reverse-bits|E
Missing Number|missing-number|E
Sum of Two Integers|sum-of-two-integers|M`
  };

  // Problems in docs addendum "LeetCode Blind 75 + Patterns Tracker" (tools/leetcode_tracker.html).
  const blind = ('two-sum contains-duplicate valid-anagram group-anagrams top-k-frequent-elements product-of-array-except-self encode-and-decode-strings longest-consecutive-sequence ' +
    'valid-palindrome two-sum-ii-input-array-is-sorted 3sum container-with-most-water trapping-rain-water ' +
    'best-time-to-buy-and-sell-stock longest-substring-without-repeating-characters longest-repeating-character-replacement permutation-in-string minimum-window-substring sliding-window-maximum ' +
    'valid-parentheses min-stack daily-temperatures next-greater-element-i largest-rectangle-in-histogram ' +
    'binary-search find-minimum-in-rotated-sorted-array search-in-rotated-sorted-array ' +
    'reverse-linked-list merge-two-sorted-lists reorder-list remove-nth-node-from-end-of-list linked-list-cycle linked-list-cycle-ii merge-k-sorted-lists ' +
    'invert-binary-tree maximum-depth-of-binary-tree same-tree subtree-of-another-tree lowest-common-ancestor-of-a-binary-search-tree binary-tree-level-order-traversal validate-binary-search-tree kth-smallest-element-in-a-bst construct-binary-tree-from-preorder-and-inorder-traversal binary-tree-maximum-path-sum serialize-and-deserialize-binary-tree ' +
    'implement-trie-prefix-tree design-add-and-search-words-data-structure word-search-ii find-median-from-data-stream ' +
    'combination-sum word-search palindrome-partitioning ' +
    'number-of-islands clone-graph pacific-atlantic-water-flow course-schedule course-schedule-ii number-of-connected-components-in-an-undirected-graph graph-valid-tree ' +
    'climbing-stairs house-robber house-robber-ii longest-palindromic-substring palindromic-substrings decode-ways coin-change maximum-product-subarray word-break longest-increasing-subsequence unique-paths longest-common-subsequence ' +
    'insert-interval merge-intervals non-overlapping-intervals meeting-rooms meeting-rooms-ii ' +
    'maximum-subarray jump-game number-of-1-bits counting-bits reverse-bits missing-number sum-of-two-integers ' +
    'rotate-image spiral-matrix set-matrix-zeroes range-sum-query-immutable subarray-sum-equals-k').split(' ');

  const problems = [];
  Object.keys(raw).forEach(function (pat) {
    raw[pat].split('\n').forEach(function (line) {
      const parts = line.split('|');
      problems.push({ id: parts[1], name: parts[0], pattern: pat, difficulty: parts[2], url: 'https://leetcode.com/problems/' + parts[1] + '/', blind: blind.indexOf(parts[1]) >= 0 });
    });
  });

  // 24-week roadmap (PDF section 2) with concrete tasks.
  const roadmap = [
    { w: 1, topic: 'Arrays, strings, hash maps', resource: 'NeetCode + Python', output: 'Traversal, frequency, prefix sums; solve and log mistakes.', page: 'dsa', tasks: ['Review Python toolkit: dict, set, Counter, heapq, deque, sorting', 'Learn prefix sums + frequency-map patterns', 'Solve 8–10 arrays/hashing problems', 'Log mistake + insight for every problem', 'Set up master resume (source of truth)'] },
    { w: 2, topic: 'Two pointers, sliding window, binary search', resource: 'NeetCode + LeetCode', output: 'Explain invariants and boundaries; complete timed practice.', page: 'dsa', tasks: ['Learn two-pointer and sliding-window templates', 'Learn binary search boundaries + search-on-answer', 'Solve 8–10 problems across the three patterns', 'One timed set (3 problems in 75 min)', 'Retry all problems due for review'] },
    { w: 3, topic: 'Linked lists, stacks, queues, recursion', resource: 'NeetCode', output: 'Implement structures; practice monotonic stack and recursion.', page: 'dsa', tasks: ['Implement linked list, stack, queue from scratch (Python)', 'Practice monotonic stack problems', 'Practice recursion: base case + trust the call', 'Solve 8–10 problems', 'Re-solve 1 problem in C++'] },
    { w: 4, topic: 'Trees, BSTs, heaps', resource: 'NeetCode', output: 'DFS/BFS, tree recursion, top-k; coding checkpoint.', page: 'dsa', tasks: ['Tree DFS (pre/in/post) + BFS level order', 'BST validation, LCA', 'Heaps: top-k, two-heap median', 'Solve 10–12 problems', 'Coding checkpoint: 2 unseen mediums timed'] },
    { w: 5, topic: 'Graphs: BFS, DFS, topological sort', resource: 'NeetCode', output: 'Connected components, dependency ordering, shortest-path basics.', page: 'dsa', tasks: ['Grid BFS/DFS + visited states', 'Topological sort (Kahn + DFS)', 'Dijkstra basics', 'Solve 8–10 problems', 'First timed coding mock (weekly from now on)'] },
    { w: 6, topic: 'Dynamic programming and greedy', resource: 'NeetCode', output: 'State, transition, base cases, memoization and tabulation.', page: 'dsa', tasks: ['DP framework: state, transition, base case, order', 'Memoization → tabulation conversion', '1-D DP problems', '2-D DP problems (LCS, edit distance)', 'Greedy: jump game, gas station', 'Weekly coding mock'] },
    { w: 7, topic: 'Backtracking, intervals, union-find, tries', resource: 'NeetCode', output: 'Mixed timed set and mock coding interview.', page: 'dsa', tasks: ['Backtracking template (choose / explore / un-choose)', 'Intervals: merge, insert, meeting rooms', 'Union-find + trie implementations', 'Mixed timed set (4 problems)', 'Mock coding interview'] },
    { w: 8, topic: 'OOP, SOLID, UML/class modelling', resource: 'Concept & Coding LLD', output: 'Explain SOLID; model parking lot or notification system.', page: 'lld', tasks: ['Explain each SOLID principle with a small Python example', 'Composition vs inheritance; cohesion & coupling', 'UML class diagram basics', 'Model parking lot OR notification system', 'DSA maintenance: 3–5 problems/retries'] },
    { w: 9, topic: 'Design patterns', resource: 'Concept & Coding LLD', output: 'Strategy, Observer, Factory, Decorator; implement in Python/C++.', page: 'lld', tasks: ['Implement Strategy + Observer', 'Implement Factory + Decorator', 'For each: when useful, when NOT (overengineering)', 'Implement one pattern in C++', 'DSA maintenance: 3–5 problems/retries'] },
    { w: 10, topic: 'LLD case studies I', resource: 'Concept & Coding', output: 'Parking lot, elevator or tic-tac-toe; classes, methods, tests.', page: 'lld', tasks: ['Parking lot: requirements → classes → runnable skeleton', 'Elevator or tic-tac-toe design', 'Write unit tests for core flows', 'First LLD/HLD mock (weekly from now on)', 'DSA maintenance: 3–5 problems/retries'] },
    { w: 11, topic: 'LLD case studies II + concurrency', resource: 'Concept & Coding', output: 'Rate limiter or booking flow; race conditions and idempotency.', page: 'lld', tasks: ['Rate limiter (token bucket) with thread safety', 'Booking flow: seat locking, race conditions', 'Idempotency keys for retries', 'State / Adapter / Builder / Command — implement two', 'Weekly design mock + DSA maintenance'] },
    { w: 12, topic: 'HLD foundations and estimation', resource: 'Concept & Coding HLD', output: 'HTTP/TCP, CAP, requirements, estimates, scale fundamentals.', page: 'hld', tasks: ['Client → DNS → LB → service → DB request lifecycle', 'HTTP/TCP/WebSocket, proxies, CDN', 'Back-of-envelope estimation drills (QPS, storage)', 'CAP / PACELC', 'DDIA ch 1–2 (trade-offs, nonfunctional requirements)'] },
    { w: 13, topic: 'Databases and storage', resource: 'DDIA 2nd ed.', output: 'SQL/NoSQL, indexes, storage, transactions, replication, sharding.', page: 'books', tasks: ['DDIA ch 3 (data models) — key sections', 'DDIA ch 4 (storage: B-tree vs LSM)', 'SQL vs NoSQL decision matrix', 'Indexes and their write cost', 'Skim DDIA ch 5 (encoding & evolution)'] },
    { w: 14, topic: 'Caching, queues, Kafka, event-driven systems', resource: 'DDIA + channel', output: 'Cache policies, consumer groups, retries, ordering, idempotency.', page: 'hld', tasks: ['DDIA ch 6 (replication) + ch 7 (sharding)', 'Cache-aside / write-through / eviction / invalidation', 'Kafka: partitions, consumer groups, offsets', 'Delivery semantics + idempotent consumers', 'DDIA ch 12 (stream processing) — key sections'] },
    { w: 15, topic: 'Distributed systems and microservices', resource: 'DDIA + Hard Parts', output: 'Consistency, failures, SAGA, CQRS, service boundaries and data ownership.', page: 'books', tasks: ['DDIA ch 8 (transactions) + ch 9 (trouble with distributed systems)', 'DDIA ch 10 (consistency & consensus) — key sections', 'Hard Parts ch 1–2 (trade-offs, coupling)', 'Hard Parts ch 9 + 12 (data ownership, sagas)', 'First realistic loop practice (coding + design + behavioral)'] },
    { w: 16, topic: 'HLD case studies I', resource: 'Concept & Coding HLD', output: 'Design URL shortener, rate limiter, notification service.', page: 'hld', tasks: ['Design URL shortener (45 min, timed)', 'Design distributed rate limiter', 'Design notification service', 'Hard Parts ch 6–7 (pulling apart data, granularity)', 'Self-score each design with rubric'] },
    { w: 17, topic: 'HLD case studies II', resource: 'Concept & Coding HLD', output: 'Design chat, feed, file storage or search autocomplete.', page: 'hld', tasks: ['Design chat system', 'Design news feed', 'Design file storage OR search autocomplete', 'Hard Parts ch 11 + 13 (workflows, contracts)', 'Design mock with a peer'] },
    { w: 18, topic: 'OS, networking, concurrency', resource: 'CS notes + practice', output: 'Processes/threads, memory, deadlocks, TCP, DNS, HTTP/TLS.', page: 'cs', tasks: ['Processes vs threads, context switch, stack/heap, virtual memory', 'Deadlocks: conditions + prevention', 'Locks, semaphores, atomicity, thread safety', 'TCP, DNS, HTTP/HTTPS, TLS handshake', '"What happens when you type a URL" in 5 minutes'] },
    { w: 19, topic: 'SQL, transactions, testing, APIs', resource: 'PostgreSQL docs + code', output: 'Joins, indexes, query plans, ACID, REST, unit/integration tests.', page: 'cs', tasks: ['Joins, window functions, CTEs practice', 'EXPLAIN ANALYZE on real queries', 'ACID, isolation levels, locks', 'REST design: status codes, pagination, idempotency', 'Unit vs integration vs contract tests'] },
    { w: 20, topic: 'Project: API + data model', resource: 'Build project', output: 'API, schema, migrations, validation, tests and design note.', page: 'cs', tasks: ['Define use cases, architecture diagram, API contract', 'FastAPI ingestion endpoint + validation + pagination', 'PostgreSQL schema + migrations + indexes', 'pytest unit + integration tests', 'Write design note'] },
    { w: 21, topic: 'Project: async + reliability', resource: 'Build project', output: 'Queue/worker, retries, idempotency, caching where justified.', page: 'cs', tasks: ['Redis queue or Kafka worker with batching', 'Retries with backoff + dead-letter handling', 'Idempotency on duplicate events', 'Caching where justified (measure before/after)', 'Failure-path tests'] },
    { w: 22, topic: 'Observability, deployment, polish', resource: 'Prometheus/Grafana + Docker', output: 'Logs, metrics, dashboard, Docker, README and demo.', page: 'cs', tasks: ['Structured logs + Prometheus metrics', 'Grafana dashboard + alert example', 'Docker Compose for full stack', 'README with ADRs and trade-offs', 'Record 5-minute walkthrough'] },
    { w: 23, topic: 'Behavioral, resume, mocks', resource: 'STAR + mock practice', output: '8–10 stories, project deep dives, resume and interview mocks.', page: 'stories', tasks: ['Write 8–10 STAR stories', 'Prepare two project deep dives', 'Finalize master resume', 'Review 25–40 job descriptions; make Spring Boot decision', 'Behavioral mock'] },
    { w: 24, topic: 'Interview sprint and applications', resource: 'Company-specific guides', output: 'Simulated loops, targeted applications, feedback and revision.', page: 'jobs', tasks: ['Company prep folder per target company', 'Full simulated loop', 'Targeted applications with tailored resumes + ATS check', 'Revise weak areas from mock feedback', 'Complete final readiness checklist'] }
  ];

  const lldRubric = ['Requirements', 'Entities', 'Interfaces', 'Patterns', 'Code quality', 'Concurrency/Extensibility'];
  const hldRubric = ['Requirements', 'Estimation', 'API', 'Data model', 'Architecture', 'Deep dive', 'Failures/Trade-offs', 'Communication'];

  function items(prefix, list, kind) {
    return list.map(function (x) {
      const parts = x.split('|');
      return { id: prefix + '-' + parts[0].toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''), title: parts[0], detail: parts[1] || '', kind: kind || 'topic' };
    });
  }

  const areas = {
    lld: {
      title: 'Low-Level Design', rubric: lldRubric,
      intro: 'Learn principles in a language you know (Python, then C++). Complete at least 4–6 designs deeply — do not chase every video.',
      sections: [
        { title: 'Fundamentals', items: items('lld', ['OOP pillars|Encapsulation, abstraction, inheritance, polymorphism', 'Composition vs inheritance|Prefer composition; when inheritance is OK', 'Cohesion and coupling|High cohesion, low coupling', 'Single Responsibility|One reason to change', 'Open/Closed|Extend via new classes, not if/elif chains', 'Liskov Substitution|Subtypes honor the parent contract', 'Interface Segregation|Small focused interfaces (abc / Protocol)', 'Dependency Inversion|Depend on abstractions; inject dependencies', 'UML class diagrams|Association, aggregation, composition, inheritance', 'Sequence diagrams|Walk through key flows']) },
        { title: 'Design patterns', items: items('lld', ['Strategy|Pluggable algorithms (pricing, fees, rate limiting)', 'Observer|Pub/sub, event notification', 'Factory / Abstract Factory|Create families of objects', 'Decorator|Add behavior dynamically (logging, retry, cache)', 'Adapter|Wrap legacy / 3rd-party interfaces', 'Builder|Construct complex objects step by step', 'State|Vending machine, elevator, order lifecycle', 'Command|Undo/redo, job queues', 'Proxy|Lazy load, access control, caching', 'Chain of Responsibility|Middleware, approval flows', 'Singleton|Config/logger — and why it is often an anti-pattern', 'Facade|Simplify a subsystem', 'Template Method|Fixed skeleton, overridable steps']) },
        { title: 'Case studies (score with rubric)', items: items('lld', ['Parking Lot|Strategy for fees, Factory for spots', 'Elevator System|State + scheduling strategy', 'Tic-Tac-Toe|Board, players, win detection, extensibility', 'Rate Limiter|Token bucket / sliding window, thread safety', 'LRU Cache|Hashmap + doubly linked list, thread safety', 'Booking System (movie/seat)|Seat locking, idempotency, concurrency', 'Notification System|Observer + channels + retries', 'Vending Machine|State pattern', 'Splitwise|Balances, simplification', 'Logger / Pub-Sub|Observer + Chain of Responsibility'], 'case') }
      ]
    },
    hld: {
      title: 'High-Level Design & Distributed Systems', rubric: hldRubric,
      intro: 'Architecture: requirements, APIs, services, data stores, messaging, scale, reliability and trade-offs. Target: at least 5 full HLD designs with self-scored rubric.',
      sections: [
        { title: 'Foundations', items: items('hld', ['Request lifecycle|What happens from client request to response?', 'HTTP / TCP / WebSocket / SSE|Protocols and when to use each', 'Proxies, load balancers, CDN|L4 vs L7, reverse proxy, edge caching', 'Latency vs throughput|p50/p95/p99, tail latency', 'Functional & non-functional requirements|What scale and constraints?', 'Back-of-envelope estimation|QPS, storage, bandwidth']) },
        { title: 'Data architecture', items: items('hld', ['SQL vs NoSQL|Which data model fits the access patterns?', 'Indexes|B-tree vs LSM, write cost', 'Replication|Leader-follower, multi-leader, leaderless, quorums', 'Partitioning / sharding|Range vs hash, hot keys, rebalancing', 'Consistent hashing|Virtual nodes, minimal movement', 'Transactions & isolation|ACID, isolation anomalies']) },
        { title: 'Performance', items: items('hld', ['Caching strategies|Cache-aside, read/write-through, write-back', 'Eviction & invalidation|LRU/LFU/TTL, stampede', 'Load balancing algorithms|Round robin, least-conn, hashing']) },
        { title: 'Async systems', items: items('hld', ['Queues vs streams|SQS/RabbitMQ vs Kafka', 'Kafka partitions & consumer groups|Offsets, rebalancing, ordering', 'Delivery semantics & idempotency|At-least-once + idempotent consumer', 'Retries, DLQ, backpressure|What if messages repeat or consumers lag?']) },
        { title: 'Distributed behavior', items: items('hld', ['CAP / PACELC|Which guarantees matter?', 'Consistency models|Strong, eventual, read-your-writes', 'Leader election & consensus|Raft basics', 'SAGA|Orchestration vs choreography, compensation', 'CQRS / event sourcing|Separate read and write models', 'Unique ID generation|UUID, Snowflake', 'Distributed locks|Fencing tokens, pitfalls']) },
        { title: 'Reliability', items: items('hld', ['Timeouts, retries, backoff + jitter|Avoid retry storms', 'Circuit breakers & bulkheads|Fail fast, isolate', 'Rate limiting algorithms|Token/leaky bucket, sliding window', 'Observability|Logs, metrics, traces, alerts', 'Failover & disaster recovery|RPO/RTO, multi-region']) },
        { title: 'Case studies (score with rubric)', items: items('hld', ['URL Shortener|Start', 'Rate Limiter (distributed)|Start', 'Notification Service|Start', 'Chat System|Intermediate', 'News Feed|Intermediate', 'Search Autocomplete|Intermediate', 'File Storage (Dropbox)|Intermediate', 'Event Logging / Metrics Ingestion|Data-heavy — your domain', 'Time-Series Platform|Data-heavy — your domain', 'Key-Value Store|Data-heavy', 'Web Crawler|Extra', 'Video Streaming|Extra', 'Ride Sharing|Extra', 'Ticketmaster|Extra — high contention', 'Payment System|Extra — idempotency, ledger'], 'case') }
      ]
    },
    cs: {
      title: 'CS Fundamentals, Backend & Tech Stack',
      intro: 'Be ready to explain each topic out loud. Tech stack priorities: Python & C++ (very high), SQL/PostgreSQL (very high), Linux/OS/networking, Docker/K8s, Kafka/Redis, AWS (high).',
      sections: [
        { title: 'Operating systems', items: items('cs', ['Processes vs threads|Context switches', 'Stack vs heap|Memory layout', 'Virtual memory & paging|Page cache', 'Deadlocks|Four conditions, prevention', 'File descriptors & epoll|Why event loops scale']) },
        { title: 'Concurrency', items: items('cs', ['Race conditions|How shared state breaks', 'Locks, mutexes, semaphores|Protecting shared state', 'Atomicity & thread safety|Preventing duplicate work', 'Python GIL & asyncio|threading vs multiprocessing vs asyncio', 'Producer-consumer|Bounded queues']) },
        { title: 'Networking', items: items('cs', ['DNS resolution|Recursive vs iterative', 'TCP vs UDP|Handshake, flow & congestion control', 'HTTP/1.1 vs 2 vs 3|Multiplexing, QUIC', 'TLS handshake|Certificates, keys', 'Sockets & load balancers|How a request travels']) },
        { title: 'Databases / SQL', items: items('cs', ['Joins & window functions|Practice: LeetCode SQL 50', 'Indexes & query plans|EXPLAIN ANALYZE, composite index order', 'ACID & isolation levels|Dirty/non-repeatable/phantom reads, write skew', 'Locks & MVCC|SELECT FOR UPDATE', 'Schema design & normalization|When to denormalize', 'Connection pools & migrations|PgBouncer, Alembic']) },
        { title: 'Backend APIs, testing, production', items: items('cs', ['REST design|Status codes, validation, pagination', 'Idempotent writes|How to make writes safe to retry', 'AuthN vs AuthZ|Sessions, JWT, OAuth2', 'Unit / integration / contract tests|What to mock vs test end-to-end', 'Logs, metrics, traces, alerts|Diagnose latency/errors', 'Deployments & rollback|Blue-green, canary, incidents']) },
        { title: 'Tech stack', items: items('cs', ['Python depth|Data model, generators, typing, concurrency, pytest', 'C++ for interviews|STL, RAII, smart pointers, move semantics, const', 'PostgreSQL|Schema, indexes, transactions, TimescaleDB', 'Redis|Caching, TTL, eviction, sorted sets, locks', 'Kafka|Producers, consumers, partitions, offsets, DLQ', 'Docker|Images, layers, volumes, compose', 'Kubernetes|Pods, deployments, services, probes, HPA', 'AWS core|IAM, VPC, EC2, S3, RDS, SQS/SNS, CloudWatch', 'Linux|Processes, signals, systemd, strace, tcpdump', 'Spring Boot decision|Only if 25–40 target JDs justify it']) },
        { title: 'Portfolio project milestones', items: items('cs', ['Project M1: use cases & architecture|Diagram, API contract, data model', 'Project M2: API + persistence + tests|FastAPI, Postgres, migrations, pytest', 'Project M3: async worker|Batching, retries, idempotency, DLQ', 'Project M4: observability + Docker|Prometheus/Grafana, compose, failure demos', 'Project M5: README + ADRs + demo|Trade-offs, 5-minute walkthrough']) }
      ]
    },
    books: {
      title: 'Books', notesTemplate: 'Questions before reading:\n1.\n2.\n\nKey concepts / diagrams:\n\nSummary (5–10 sentences):\n\nConnection to a real system:\n\nInterview sentence ("If asked about X, I would say..."):\n',
      intro: 'Reading method: write 2–3 questions before a chapter; note concepts and diagrams while reading; afterwards write a 5–10 sentence summary and connect it to one real system. Avoid passive highlighting. DDIA chapter titles follow the 2nd edition — match by title if your numbering differs.',
      sections: [
        { title: 'Designing Data-Intensive Applications (2nd ed.)', items: items('ddia', ['Ch 1 · Trade-Offs in Data Systems Architecture|Week 12', 'Ch 2 · Defining Nonfunctional Requirements|Week 12', 'Ch 3 · Data Models and Query Languages|Week 13', 'Ch 4 · Storage and Retrieval|Week 13 — B-trees vs LSM, column stores', 'Ch 5 · Encoding and Evolution|Week 13 (skim)', 'Ch 6 · Replication|Week 14', 'Ch 7 · Sharding|Week 14', 'Ch 8 · Transactions|Week 15', 'Ch 9 · The Trouble with Distributed Systems|Week 15 — clocks!', 'Ch 10 · Consistency and Consensus|Week 15', 'Ch 11 · Batch Processing|Optional / revisit', 'Ch 12 · Stream Processing|Week 14', 'Ch 13 · Streaming systems philosophy|Optional', 'Ch 14 · Doing the Right Thing|Optional']) },
        { title: 'Software Architecture: The Hard Parts', items: items('hp', ['Ch 1 · No "Best Practices"|Week 15 ⭐', 'Ch 2 · Discerning Coupling|Week 15 ⭐', 'Ch 3 · Architectural Modularity|Later', 'Ch 4 · Architectural Decomposition|Later', 'Ch 5 · Component-Based Decomposition Patterns|Later', 'Ch 6 · Pulling Apart Operational Data|Week 16 ⭐', 'Ch 7 · Service Granularity|Week 16', 'Ch 8 · Reuse Patterns|Later', 'Ch 9 · Data Ownership and Distributed Transactions|Week 15 ⭐', 'Ch 10 · Distributed Data Access|Week 16', 'Ch 11 · Managing Distributed Workflows|Week 17 ⭐', 'Ch 12 · Transactional Sagas|Week 15 ⭐', 'Ch 13 · Contracts|Week 17', 'Ch 14 · Managing Analytical Data|Later', 'Ch 15 · Build Your Own Trade-Off Analysis|Week 17']) }
      ]
    }
  };

  // Flashcards: "deck|question|answer"
  const cardsRaw = [
    'DSA|When do you reach for a sliding window?|Contiguous subarray/substring with a constraint (max/min length, at most K of something). Expand right, shrink left while invalid; track best.',
    'DSA|Binary search on the answer — when?|When the answer space is monotonic: if X works, everything bigger (or smaller) also works. Binary search the smallest/largest feasible value.',
    'DSA|Monotonic stack is used for…|"Next greater/smaller element", spans, histogram areas. Keep the stack increasing/decreasing; pop while the invariant breaks.',
    'DSA|Topological sort — two methods?|Kahn (BFS with in-degree 0 queue; cycle if processed < n) and DFS post-order reversed (cycle if you hit a node in the current path).',
    'DSA|Dijkstra complexity and limitation?|O((V+E) log V) with a heap. Does not work with negative edge weights (use Bellman-Ford).',
    'DSA|DP framework (4 steps)?|1) State definition 2) Transition/recurrence 3) Base cases 4) Order of computation (memo top-down or tabulation bottom-up).',
    'DSA|Union-Find optimizations?|Path compression + union by rank/size → near O(1) amortized (inverse Ackermann).',
    'DSA|n ≤ 10^5 — what complexity is acceptable?|O(n log n) or O(n). n ≤ 20 → 2^n; n ≤ 500 → n^3; n ≤ 10^4 → n^2.',
    'Python|Python max-heap?|heapq is a min-heap only — push negated keys: heappush(h, (-score, item)).',
    'Python|Bug in [[0]*m]*n?|All rows are the same list object. Use [[0]*m for _ in range(n)].',
    'Python|threading vs multiprocessing vs asyncio?|GIL: threads for I/O-bound, multiprocessing for CPU-bound, asyncio for very high-concurrency I/O with a single event loop.',
    'C++|Python heapq vs C++ priority_queue default?|C++ priority_queue is a MAX-heap by default; min-heap: priority_queue<int, vector<int>, greater<int>>.',
    'C++|What is RAII?|Resource Acquisition Is Initialization: tie resource lifetime to object lifetime; destructor releases it (smart pointers, lock_guard).',
    'C++|unique_ptr vs shared_ptr vs weak_ptr?|unique_ptr: sole ownership, movable not copyable. shared_ptr: ref-counted shared ownership. weak_ptr: non-owning observer that breaks cycles.',
    'C++|Why virtual destructors?|Deleting a derived object via a base pointer without a virtual destructor is undefined behavior; derived destructor would not run.',
    'LLD|Open/Closed principle in one line?|Open for extension, closed for modification — add a new class (e.g., new Strategy) instead of editing an if/elif chain.',
    'LLD|Dependency Inversion?|High-level modules depend on abstractions, not concrete classes; inject the dependency (constructor injection).',
    'LLD|Strategy vs State?|Strategy: client chooses an interchangeable algorithm. State: object changes its own behavior as its internal state transitions.',
    'LLD|Decorator vs inheritance?|Decorator wraps an object to add behavior at runtime and composes freely; inheritance fixes behavior at compile time and explodes combinations.',
    'LLD|LLD interview flow?|Clarify scope → entities & responsibilities → interfaces/class diagram → walk key flows in code → errors, persistence, concurrency, tests.',
    'HLD|45-minute HLD structure?|0–5 requirements; 5–10 estimates, APIs, data model; 10–20 architecture + data flow; 20–35 deep dive; 35–45 failures, monitoring, trade-offs, evolution.',
    'HLD|1M requests/day ≈ ? QPS|≈ 12 QPS (86,400 s/day ≈ 10^5). Peak ≈ 2–3× average.',
    'HLD|Cache-aside pattern?|App reads cache; on miss reads DB and populates cache with TTL. On write: update DB, then invalidate cache.',
    'HLD|Fan-out on write vs read (news feed)?|Write: push post into followers\' feeds (fast reads, expensive for celebrities). Read: assemble at read time. Hybrid: push for normal users, pull for celebrities.',
    'HLD|Consistent hashing benefit?|Adding/removing a node moves only ~1/N of keys; virtual nodes smooth the distribution.',
    'HLD|CAP in one sentence?|During a network partition you must choose consistency or availability. PACELC adds: Else (no partition) choose latency vs consistency.',
    'HLD|Exactly-once in practice?|At-least-once delivery + idempotent processing (dedupe by idempotency key / event ID), or transactional outbox.',
    'HLD|SAGA orchestration vs choreography?|Orchestration: a central coordinator issues commands. Choreography: services react to each other\'s events. Both use compensating actions instead of 2PC.',
    'HLD|Circuit breaker states?|Closed (normal) → Open (fail fast after error threshold) → Half-open (trial requests) → Closed or Open.',
    'HLD|Token bucket vs sliding window rate limiting?|Token bucket allows bursts up to bucket size at a steady refill rate. Sliding window log/counter gives smoother, more accurate limits at higher memory cost.',
    'DB|B-tree vs LSM-tree?|B-tree: in-place updates, fast reads, write amplification on random writes. LSM: append to memtable → SSTables + compaction; fast writes, reads may check multiple files (bloom filters help).',
    'DB|Isolation anomalies?|Dirty read, non-repeatable read, phantom read, lost update, write skew. Serializable prevents all.',
    'DB|Composite index (a, b) helps which queries?|Filters on a, or a + b (leftmost prefix). Not b alone.',
    'DB|Why do indexes slow writes?|Every insert/update must also update each index structure; more I/O and storage.',
    'DB|Offset vs keyset pagination?|OFFSET scans and discards rows (slow deep pages, unstable with inserts). Keyset (WHERE id > last_id LIMIT n) is O(log n) and stable.',
    'OS|Four deadlock conditions?|Mutual exclusion, hold and wait, no preemption, circular wait. Break any one (e.g., global lock ordering).',
    'OS|Process vs thread?|Process: own address space, isolated, heavier. Threads share the process memory; cheaper to switch but need synchronization.',
    'Network|TCP 3-way handshake?|SYN → SYN-ACK → ACK. Teardown: FIN/ACK each direction; TIME_WAIT on the closer.',
    'Network|What happens when you type a URL?|DNS lookup → TCP handshake → TLS handshake → HTTP request → LB/reverse proxy → app → DB/cache → response → browser renders (more requests for assets/CDN).',
    'Kafka|Ordering guarantee in Kafka?|Only within a partition. Choose the partition key so related events (same entity) land on the same partition.',
    'Kafka|Consumer group?|Each partition is consumed by exactly one consumer in a group; add consumers up to #partitions to scale. Different groups read independently.',
    'Redis|Redis sorted set use case?|Leaderboards, time-ordered feeds, rate limiting windows — O(log n) insert, range by score/rank.',
    'Behavioral|STAR proportions?|Situation/Task short; Action is most of the answer (your decisions); Result with evidence/metrics and learning. ≤ 3 minutes.',
    'Behavioral|8 story themes to cover?|Ownership, Technical depth, Impact, Failure/learning, Disagreement, Incident, Prioritization, Teamwork/mentoring.'
  ];
  const cards = cardsRaw.map(function (l, i) {
    const p = l.split('|');
    return { id: 'seed-' + i, deck: p[0], q: p[1], a: p[2] };
  });

  const cadence = {
    1: 'Core concept + DSA', 2: 'DSA + video/book', 3: 'DSA + implementation', 4: 'DSA + design/project application',
    5: 'Retry missed problems and summarize', 6: 'Mock interview or longer project session', 0: 'Rest / light review'
  };

  const sessionTemplate = [
    ['45 min', 'DSA lesson + one problem', 'Learn one pattern; attempt independently.'],
    ['40 min', 'DSA practice/review', 'Second problem or retry a missed one.'],
    ['40 min', "Current week's design/CS topic", 'Video/book lesson, then explain and draw.'],
    ['25 min', 'Book/project/behavioral notes', 'Read actively, implement or prepare a story.']
  ];

  const readiness = [
    'Can solve common medium coding problems and explain complexity/edge cases.',
    'Can implement core data structures and patterns in Python; can use C++ comfortably where needed.',
    'Can design at least 4–6 LLD exercises and explain SOLID/patterns without overengineering.',
    'Can complete at least 5 HLD designs, discussing requirements, APIs, data, scale, failure and trade-offs.',
    'Can explain SQL, indexes, transactions, OS, networking and concurrency fundamentals.',
    'Have one polished backend project with tests, documentation, observability and a clear architecture story.',
    'Have 8–10 STAR stories and two strong project deep dives.',
    'Have reviewed target job descriptions and made a reasoned Spring Boot decision.',
    'Have a company-specific prep folder and completed realistic mock interviews.'
  ];

  const storyThemes = ['Ownership', 'Technical depth', 'Impact', 'Failure / learning', 'Disagreement', 'Incident', 'Prioritization', 'Teamwork / mentoring'];

  const applicationChecklist = [
    'Save the job description and link',
    'Duplicate the master resume (do not overwrite it)',
    'Map the top requirements to real evidence (0–2 score)',
    'Reorder and refine summary, skills and bullets for relevance',
    'OpenResume parsing check',
    'Jobscan keyword relevance check (only true skills)',
    'Resume Worded bullet clarity check',
    'Verify every claim and metric; can explain each bullet',
    'Export final file; check links, dates, contact details',
    'Save exact submitted copy + update tracker'
  ];

  const jobStatuses = ['Shortlisted', 'Applied', 'Online assessment', 'Recruiter screen', 'Technical screen', 'Onsite / loop', 'Offer', 'Rejected', 'Withdrawn'];

  const companies = [
    ['Amazon', 'SDE II', 'Coding + system design + Leadership Principles. Ownership, customer impact, dive deep, bias for action, trade-offs, STAR stories.', 'https://www.amazon.jobs/en/landing_pages/interviewing-at-amazon'],
    ['Google', 'Software Engineer (often L4)', 'Problem-solving and coding; communication; role-dependent design and behavioral depth.', 'https://techdevguide.withgoogle.com/'],
    ['Meta', 'Software Engineer (often E4)', 'Coding, design appropriate to level/role, behavioral and project discussion.', 'https://www.metacareers.com/'],
    ['Microsoft', 'Software Engineer II', 'Problem-solving, coding, technical fundamentals, collaboration and experience-based discussion.', 'https://careers.microsoft.com/v2/global/en/hiring-tips'],
    ['NVIDIA', 'Software Engineer (team-specific)', 'Coding + role-specific fundamentals. Systems roles: C++ and computer architecture; backend roles: distributed systems.', 'https://www.nvidia.com/en-us/about-nvidia/careers/'],
    ['Apple', 'Software Engineer (team-specific)', 'Read the exact team JD; prepare coding, systems knowledge and project-specific depth.', 'https://jobs.apple.com/'],
    ['Netflix', 'Software Engineer (team-specific)', 'Technical fundamentals, project depth and culture/behavioral fit.', 'https://jobs.netflix.com/'],
    ['Uber', 'Software Engineer II / Backend', 'Coding, system design, backend/distributed systems and ownership.', 'https://www.uber.com/us/en/careers/'],
    ['LinkedIn', 'Software Engineer', 'Coding, design, backend/platform fundamentals and collaboration.', 'https://careers.linkedin.com/']
  ];

  const resources = [
    ['DSA', 'NeetCode Roadmap', 'https://neetcode.io/roadmap'],
    ['DSA', 'LeetCode', 'https://leetcode.com/'],
    ['DSA', 'LeetCode SQL 50', 'https://leetcode.com/studyplan/top-sql-50/'],
    ['DSA', 'GeeksforGeeks', 'https://www.geeksforgeeks.org/'],
    ['Design', 'Concept && Coding (Shrayansh) — YouTube', 'https://www.youtube.com/@ConceptandCoding'],
    ['Design', 'System Design Primer', 'https://github.com/donnemartin/system-design-primer'],
    ['Design', 'Refactoring Guru — design patterns', 'https://refactoring.guru/design-patterns'],
    ['Design', 'Awesome Low-Level Design', 'https://github.com/ashishps1/awesome-low-level-design'],
    ['Design', 'Hello Interview — system design', 'https://www.hellointerview.com/learn/system-design/in-a-hurry/introduction'],
    ['CS', 'Use The Index, Luke (SQL indexing)', 'https://use-the-index-luke.com/'],
    ['CS', 'PostgreSQL docs', 'https://www.postgresql.org/docs/current/'],
    ['CS', 'OSTEP (Operating Systems: Three Easy Pieces)', 'https://pages.cs.wisc.edu/~remzi/OSTEP/'],
    ['CS', 'cppreference', 'https://en.cppreference.com/'],
    ['Mocks', 'Pramp', 'https://www.pramp.com/'],
    ['Mocks', 'interviewing.io', 'https://interviewing.io/'],
    ['Job search', 'OpenResume (parser check)', 'https://www.open-resume.com/resume-parser'],
    ['Job search', 'Jobscan', 'https://www.jobscan.co/'],
    ['Job search', 'Resume Worded', 'https://resumeworded.com/'],
    ['Job search', 'Teal', 'https://www.tealhq.com/'],
    ['Job search', 'Simplify', 'https://simplify.jobs/'],
    ['Job search', 'JobCopilot', 'https://jobcopilot.com/'],
    ['Job search', 'LoopCV', 'https://www.loopcv.pro/']
  ];

  const prompts = [
    { title: 'Resume tailoring prompt (per application)', text: 'I am applying for this specific role. Review my attached resume against the job description below. First, extract the role\'s core requirements and distinguish required from preferred qualifications. Then create a requirement-to-evidence matrix using only facts present in my resume. Identify missing evidence and gaps without inventing experience. Recommend targeted edits to my summary, skills, experience bullets, and projects. Rewrite only bullets that can be supported by my actual experience; preserve my real scope, ownership, tools, dates, and metrics. Do not add keywords or technologies unless supported. Then provide: (1) a tailored resume draft, (2) a concise list of changes and why, (3) any questions you need me to answer to strengthen truthful bullets, and (4) a final ATS/readability/truthfulness checklist. Do not claim to know an ATS score or guarantee an interview. Ask before making assumptions.\n\nJOB DESCRIPTION:\n[Paste the full job description here]' },
    { title: 'ATS review prompt', text: 'I am preparing to apply for this exact role. Review my attached resume and the complete job description. First, check whether the resume is likely to parse cleanly: identify columns, tables, text boxes, graphics, headers/footers, unusual headings, or other structures that may disrupt extraction. Do not claim to run the employer\'s actual ATS. Then map the role\'s required and preferred qualifications to evidence in my resume. Identify missing relevant keywords, but do not insert any skill or technology unless my experience supports it. Review bullet clarity, action, ownership, technical depth, and measurable impact. Flag vague or unsupported claims. Suggest targeted edits and produce a truthful tailored draft. Finish with a pass/fix checklist for parsing, relevance, readability, accuracy, and file readiness. Do not invent an ATS score or guarantee an interview.\n\nJOB DESCRIPTION:\n[Paste the complete job description here]' },
    { title: 'Daily job-search assistant prompt', text: 'Search for newly posted US mid-level Software Engineer/SDE roles that fit my verified background and preferences. Prioritize SDE II, Software Engineer II, and backend engineering roles where Python and/or C++ are relevant. Use my master resume as the source of truth. Deduplicate jobs and exclude roles I have already applied to or reviewed. For each strong match, provide the exact job link, company, title, level, location, posting date if available, salary if disclosed, a clear fit explanation tied to evidence in my resume, and any important gaps. Do not invent requirements or claim that I meet a qualification without evidence. For the best matches, prepare a tailored resume and optional cover letter, then run parsing, keyword relevance, readability, and truthfulness checks. Prepare but do not submit applications. Leave work authorization, sponsorship, legal attestations, demographic disclosures, and uncertain application answers for my review. Show me a concise daily shortlist and the specific actions awaiting my approval.' }
  ];

  return {
    patterns: patterns, problems: problems, roadmap: roadmap, areas: areas, cards: cards, cadence: cadence,
    sessionTemplate: sessionTemplate, readiness: readiness, storyThemes: storyThemes, applicationChecklist: applicationChecklist,
    jobStatuses: jobStatuses, companies: companies, resources: resources, prompts: prompts,
    categories: ['DSA', 'C++', 'LLD', 'HLD', 'CS fundamentals', 'Books', 'Project', 'Behavioral', 'Mock', 'Job search', 'Other'],
    mockTypes: ['Coding', 'LLD', 'HLD', 'Behavioral', 'Full loop']
  };
})();
