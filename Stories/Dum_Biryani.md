# Dum — Engineering Retrospectives

---

### Two CSS Variables Were Eating 85% of Every Frame

- **Category:** Web Dev & Web3
- **Date:** Nov 2026
- **Key Metrics / Impact:** Before: 108 ms | After: 16.6 ms | Elements: ~17,000
- **Tech Stack:** CSS @property, SVG, Performance, Chrome DevTools, Animation

#### Summary
The rice-layering scene ran at 108 ms a frame. Profiling showed style recalculation taking about 85% of it: changing inherited custom properties on the scene root every frame invalidated every descendant. Registering them as non-inherited and setting them only on the moving planes, plus ending an endless pulse animation, brought the scene to 16.6 ms.

#### The Mistake
I drove parallax through inherited custom properties on the root and let a hint ring pulse forever over dense art.

#### Slow Without Heavy Maths
Script time was not the problem. Every frame recalculated style for the whole scene.

#### Scope the Invalidation
--cx and --cy are now registered with @property as non-inherited and written on the parallax planes. The hint ring pulses once and holds.

> The cheapest element to restyle is the one you never invalidate.

#### The Core Engineering Lesson
In large SVG scenes, ask what each per-frame write invalidates. Measure, then change one suspect at a time.

---
