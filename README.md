# JavaScript coding challenges

25 original interview-style solutions covering practical data manipulation, algorithms, graph traversal, caching and asynchronous control flow. Portfolio practice with runnable tests; AI-assisted starter for further study.

## Run locally

Node.js 20+; no dependencies. Run `npm test`.

## Exercises
| Challenge | Key idea | Time |
| --- | --- | --- |
| Reverse text | Unicode code points | O(n) |
| Palindrome | Normalize and compare | O(n) |
| Frequencies / first unique | Map | O(n) |
| Chunk / unique / rotate | Array slicing and sets | O(n) |
| Binary search | Divide and conquer | O(log n) |
| Two sum | Complement lookup | O(n) |
| Merge sorted lists | Two pointers | O(n+m) |
| Balanced brackets | Stack | O(n) |
| Factorial / Fibonacci | BigInt iterative computation | O(n) iterations |
| Maximum subarray | Kadane | O(n) |
| Flatten | Explicit stack | O(n) |
| Group by / intersection | Hash-based grouping | O(n+m) |
| Longest distinct substring | Sliding window | O(n) |
| GCD | Euclid | O(log min(a,b)) |
| Merge intervals | Sort and scan | O(n log n) |
| BFS / topological sort | Queue and indegrees | O(V+E) |
| LRU | Ordered Map | O(1) expected |
| Concurrent map | Worker pool | O(n) |
| Debounce | Latest scheduled callback | O(1) per call |

See `src/solutions.js` and `test/solutions.test.js`. Complexity assumes standard hash-map behavior and ignores BigInt digit growth. Unicode processing is by code point, not grapheme. Concurrent map preserves order and rejects on errors but cannot cancel already-running work.

## Continuous integration

[![CI](https://github.com/may786/javascript-coding-challenges/actions/workflows/ci.yml/badge.svg)](https://github.com/may786/javascript-coding-challenges/actions/workflows/ci.yml)

The GitHub Actions workflow is configured for pushes, pull requests and manual runs. To reproduce the automated verification locally after satisfying the setup prerequisites:

```sh
npm test
```

A configured workflow is not evidence that a run succeeded; check the Actions tab for the latest result. This repository is a portfolio demonstration, not a production deployment.
