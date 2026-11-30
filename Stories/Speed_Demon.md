# Speed Demon 2026 — Engineering Retrospectives

---

### Code Golf Lost to rustfmt

- **Category:** Cybersecurity & Systems
- **Date:** Nov 2026
- **Key Metrics / Impact:** Ingest Runtime: 24 ms | Python Reference: 32.0 s | Track Rank: 30 / 134
- **Tech Stack:** Rust, rustfmt, Benchmarking, AVX2, mmap

#### Summary
Speed Demon 2026 scores runtime, memory, source size and dependencies. I compacted the ingestion solver by stacking statements, then the board reformatted it with canonical rustfmt and scored 630 lines, with slower runtime and more memory. Only removing real structure lowered the count.

#### The Mistake
I optimised the number my terminal showed instead of the number the scorer computed.

#### The Proxy Metric
The scorer formats every file with default rustfmt, strips comments and blank lines, then counts. The compaction attempt was a net regression: S 630, 33.3 ms and 22 MB.

#### Delete Structure, Not Newlines
A later rewrite reached a board-verified 342 lines by removing logic and helpers. It also got slower, because inlining the hot loop into a large closure starved the register allocator.

> Fewer lines is one axis. Runtime has the larger exponent.

#### Where It Landed
On the board at code freeze the best ingestion run took 24 ms against a 32.0 s Python reference, placing 30th of 134 teams on that track. A projected first place was a target in my notes, never a result.

#### The Core Engineering Lesson
Read the scoring harness before optimising for it. Measure with the judge's tool, not a proxy.

---
