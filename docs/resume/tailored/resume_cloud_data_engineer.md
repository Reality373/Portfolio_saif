# Saif Shikalgar
Cloud Data Engineer Trainee  
Pune, India | +91 9130900338 | [15974saif@gmail.com](mailto:15974saif@gmail.com) | [saifx.space](https://saifx.space) | [linkedin.com/in/reality373](https://www.linkedin.com/in/reality373) | [github.com/Reality373](https://github.com/Reality373)

## SUMMARY

B.Tech CSE (Cybersecurity) candidate with **production data pipelines shipped on Google Cloud**: a **Cloud Pub/Sub** streaming subscriber serving a published app with **2.29K active devices**, and an **incremental ETL pipeline** with checkpointing.

## EDUCATION & HONORS

**G. H. Raisoni College of Engineering and Management, Pune** | Sep 2023 – May 2027  
*B.Tech, Computer Science & Engineering (Cybersecurity Specialization)* | CGPA: 8.10/10.0

**Coursework:** DBMS, Data Structures & Algorithms, Operating Systems, Computer Networks, Data Analytics.

**Honors:** 3x 1st Place (Autonomous Emergency Braking, Manufacturing Excellence, Adaptive Cruise Control) + 1st Runner-Up, National aBAJA 2025–26. **Google Play:** 6.29K installs, 4.6/5. **IEEE ICTBIG 2026** co-author.

## TECHNICAL SKILLS

- **Cloud (GCP):** Cloud Functions, Cloud Pub/Sub, Firestore, IAM & Service Accounts, Cloud Logging & Monitoring, Docker.
- **Data Engineering:** ETL/ELT, batch & streaming ingestion, incremental loading, data quality, metadata, lineage, governance, data catalog.
- **SQL & Modeling:** SQL (joins, aggregations, subqueries, CASE, JSON), indexing & query optimization, partitioning, DDL; SQLAlchemy, SQLite, PostgreSQL, NoSQL; ER & dimensional modeling, normalization, keys, referential integrity.
- **Python:** OOP, iterators, generators, decorators, exception handling, logging, unit testing, virtual environments; NumPy, Matplotlib, Seaborn, Requests, JSON, Datetime, OS module, regular expressions; Pydantic, FastAPI.
- **GenAI & Vector Data:** LLM APIs from Python, prompt engineering, query generation, RAG, FAISS, CLIP, GitHub Copilot.
- **Foundations (coursework / in progress)** Data warehousing & EDW, star/snowflake schema, SCD Types 1–3, OLTP vs OLAP, Data Lake & Lakehouse; PySpark (RDDs, DataFrames, Spark SQL), Parquet; BigQuery, Cloud Storage, Dataflow (Apache Beam), Dataproc, Cloud Composer; Pandas, CTEs & window functions, stored procedures, NLP basics.

## EXPERIENCE

**AuraByte Studios (Independent Venture)** | Dec 2025 – Present  
*Founder & Lead Engineer — Cloud Backend* | Pune, India

- Deployed **serverless Cloud Functions**, including a **Cloud Pub/Sub** streaming subscriber that decodes base64/JSON payloads, reconciles them against an external REST API, and updates subscription state for a published app.
- Designed the **Firestore** data model across **5 collections** with subcollections and **collection-group queries**, resolving a record to its owning user in a single indexed lookup.
- Built a paged **batch-write** job capped at **400 writes** under Firestore's **500-write** limit, enforcing **governance and PII** controls: **SHA-256** audit hashing and **IAM** scoping.

**Team Abhyuday Racing (Automotive R&D)** | Jan 2025 – Present  
*Technical Lead & Department Head — Drive-by-Wire Systems* | Pune, India

- Led throttle-, brake-, and steer-by-wire development over **CAN**, winning **1st Place nationally** at aBAJA 2026 for autonomous emergency braking and an overall **Top 5** finish.
- Programmed AEB control logic and a **40 bar** brake-by-wire actuator halting the vehicle in **6.2 m from 30 km/h**, with **FreeRTOS** firmware on ESP32.

## PROJECTS

**CYO — Multimodal Data Pipeline & Vector Search** | *Python, FastAPI, SQLAlchemy, SQLite, FAISS, Docker*

- Built a **batch ETL pipeline** — source discovery, filtering, CLIP/YOLOv8/EasyOCR enrichment, relational load — with **incremental processing** for idempotent re-runs and **persisted pause/resume jobs**.
- Modeled it in **SQLAlchemy** (fact table, dimension, bridge table, **cascading foreign keys**, indexed predicates) ; benchmark-driven fixes raised tag recall **0.60 to 0.72**, plus a **RAG** layer doing **prompt-engineered** expansion over **FAISS**.

**Two-Gate Inline CAN Firewall** | *STM32, C, STM32 HAL, Python, Flask*

- Built a real-time **streaming validation** gateway whose rule engine blocked **97.6–100%** of injected records in hardware replays while passing **99.95%+** of legitimate ones.

**Suraksha360 — SMB Security Monitoring Platform** | *React Native, Supabase (PostgreSQL), PowerShell*

- Built a mobile client and a PowerShell agent feeding host metadata into a **PostgreSQL** risk model.
