# LockedIN — Engineering Retrospectives

---

### The Daily Backup That Could Overwrite Good Data With Nothing

- **Category:** Android & Mobile
- **Date:** Oct 2026
- **Key Metrics / Impact:** New Regression Tests: 16 | Overwrite Path: Closed | Write Strategy: Atomic move
- **Tech Stack:** Kotlin, DataStore, Backup, WorkManager, Failure Testing

#### Summary
An audit probe showed the daily backup read the recovery flag before loading the data. Loading is what discovers corruption, so the flag flipped after the check and an empty replacement was written over a good same-day copy. The fix rechecks after loading, writes atomically, and reports failures honestly.

#### The Mistake
I assumed a flag read at the start of an operation still described the data by the time it was written.

#### Check, Then Corrupt
A corruption handler flagged recovery and handed back an empty document during the snapshot. The service had already decided the data was healthy, wrote it, and could then prune older copies.

#### Proving It First
An isolated probe with a repository that flags corruption on its first read returned success and wrote the empty file. Related probes showed failed internal writes reported as success and an import rollback that could claim nothing had changed.

> A backup system that lies is worse than no backup.

#### The Fix
Recheck recovery after both stores load, write to a synced temporary file with an atomic move and no truncating fallback, retry transient worker failures twice, and restore both stores under non-cancellable cleanup when an import fails. Process death between two legacy writes is still open until storage moves to one transaction.

#### The Core Engineering Lesson
Check validity after the read that can invalidate it, and never prune or overwrite a good copy until the replacement is durable.

---
