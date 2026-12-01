// Auto-generated from subjects/postgres-prep.md - 100% Offline Zero-CORS safe
window.SYNAPSE_DATA = window.SYNAPSE_DATA || {};
window.SYNAPSE_DATA['postgres'] = `---
markmap:
  colorFreezeLevel: 2
  initialExpandLevel: 2
  maxWidth: 480
---

# 🐘 PostgreSQL Engine Internals Interview Prep

## 1. Process & Storage Architecture
### Process-Per-Connection Model
- **\`Postmaster\` Daemon**: Listens on port \`5432\` and **forks** a dedicated OS backend process per client connection (unlike MySQL's thread-per-connection)
- **Memory Cost**: Each connection consumes ~5–10 MB RAM + process context-switch overhead $\\rightarrow$ always put **PgBouncer** in front of high-concurrency apps (Transaction Pooling mode)
### Heap Tables, \`ctid\` & TOAST
- **Unsorted Heap (8 KB Pages)**: Rows are appended wherever free space exists; PostgreSQL does **not** enforce a Clustered Primary Key
- **\`ctid\` Tuple Pointer**: Physical address \`(page_number, item_index)\` — all indexes point directly to \`ctid\` (single B-Tree lookup, no secondary PK hop!)
- **TOAST (The Oversized-Attribute Storage Technique)**: Values exceeding **2 KB** are automatically compressed and/or stored out-of-line in a companion TOAST table

## 2. MVCC (\`xmin\` / \`xmax\`) & HOT Updates
### Append-Only Versioning (No Undo Log!)
- Every row tuple carries hidden system columns:
  - **\`xmin\`**: Transaction ID (\`XID\`) that **inserted** this row version
  - **\`xmax\`**: Transaction ID that **deleted/updated** this row version (\`0\` if live)
- **How \`UPDATE\` Works**: Marks old tuple's \`xmax = current_xid\` and writes a **brand-new tuple** with \`xmin = current_xid\` into the Heap (no separate Undo Log!)
- **Trade-off**: Instant \`ROLLBACK\` (just mark XID aborted), *but* creates **dead tuples** that require \`VACUUM\`
### HOT (Heap-Only Tuple) Updates
- Normally, an \`UPDATE\` creating a new \`ctid\` must update **every index** on the table (write amplification)
- **HOT Optimization**: If **no indexed column** changed AND the **same 8 KB page** has free space (\`fillfactor < 100\`), Postgres chains the old tuple to the new one inside the page without touching any indexes!
### Visibility Map & Hint Bits
- **Hint Bits**: First reader to check \`xmin\`/\`xmax\` commit status stamps a flag on the tuple header so subsequent readers skip \`pg_xact\` status lookups
- **Visibility Map (VM)**: 2-bit-per-page bitmap tracking if all tuples on a page are visible to all transactions — required for **Index-Only Scans** to skip Heap fetches

## 3. \`VACUUM\`, Autovacuum & XID Wraparound
### Dead Tuples & Bloat
- Deleted/old-version tuples stay in Heap pages until no active transaction snapshot can see them
- **Autovacuum**: Background workers continuously clean dead tuples, update the Free Space Map (FSM) & Visibility Map, and run \`ANALYZE\` for planner stats
### \`VACUUM\` vs \`VACUUM FULL\`
- **Comparison**:
  | Operation | Locks Table? | Shrinks OS Disk File? | Production Safe? |
  | :--- | :--- | :--- | :--- |
  | **\`VACUUM\`** | ❌ Concurrent (non-blocking) | ❌ Marks space reusable inside Postgres only | ✅ Yes |
  | **\`VACUUM FULL\`** | ⚠️ \`ACCESS EXCLUSIVE\` (blocks all R/W) | ✅ Rewrites compacted table to disk | ❌ Use **\`pg_repack\`** instead |
### Transaction ID (XID) Wraparound
- Postgres uses a **32-bit circular XID** (~4.2B total, ~2.1B future / ~2.1B past)
- If an old tuple's \`xmin\` isn't marked **Frozen** (\`FrozenTransactionId\`) before 2B transactions pass, it would suddenly look like it's in the *future* (invisible!)
- **Safety Stop**: Postgres refuses writes ~1M XIDs before wraparound, forcing single-user/manual \`VACUUM FREEZE\`

## 4. WAL, Shared Buffers & Crash Recovery
### Write-Ahead Log (\`pg_wal\`)
- Every data change is written sequentially to **WAL** (\`16 MB\` segments) and \`fsync\`ed *before* dirty **8 KB Shared Buffers** are flushed to Heap files
- Powers **Crash Recovery**, **Streaming Replication**, and **Point-in-Time Recovery (PITR)**
### Full-Page Writes & Double Buffering
- **\`full_page_writes = on\`**: After a Checkpoint, the first modification to any 8 KB page writes the **entire 8 KB page** into WAL to guard against **torn 4 KB OS writes** on crash
- **Double Buffering**: Postgres uses **\`shared_buffers\` (~25% RAM)** + relies heavily on the **OS Page Cache** (\`effective_cache_size\` tells the planner how much total RAM is caching data)

## 5. PostgreSQL Specialized Index Types
### Choosing the Right Index
- **Index Matrix**:
  | Index Type | Best For | Key Detail |
  | :--- | :--- | :--- |
  | **B-Tree** | \`=\`, \`<\`, \`>\`, \`BETWEEN\`, \`ORDER BY\`, \`LIKE 'abc%'\` | Default balanced tree; supports \`INCLUDE\` covering columns |
  | **GIN** | \`JSONB\` (\`@>\`), Arrays (\`&&\`), Full-Text (\`tsvector\`) | Inverted index mapping each key/element to posting lists (slower writes; uses \`fastupdate\` pending list) |
  | **GiST** | Geospatial (\`PostGIS\`), Ranges (\`tstzrange\`), k-NN | Lossy balanced search tree; supports exclusion constraints (\`EXCLUDE USING gist\`) |
  | **BRIN** | Huge append-only Time-Series / Log tables | Stores only \`min\`/\`max\` per 128-page block range (~1000x smaller than B-Tree!) |
### Partial & Expression Indexes
- **Partial Index**: Indexes only matching rows — tiny, fast, zero bloat for inactive rows:
  \`\`\`sql
  -- [KEY IDEA] Partial index skips completed rows, keeping index small and hot in RAM:
  CREATE INDEX idx_pending_jobs
  ON jobs(created_at)
  WHERE [hl]status = 'PENDING'[/hl];
  \`\`\`
- **Expression Index**: Indexes a computed expression (must match query syntax exactly):
  \`\`\`sql
  CREATE INDEX idx_users_lower_email ON users([hl]LOWER(email)[/hl]);
  \`\`\`

## 6. Isolation Levels & Concurrency
### Snapshot Isolation & SSI (No Gap Locks!)
- **Read Committed** (Default): Fresh snapshot per statement
- **Repeatable Read**: Transaction-level Snapshot Isolation — **prevents Phantom Reads** without Gap Locks (throws serialization error \`40001\` on concurrent write-write conflict)
- **Serializable (SSI)**: **Serializable Snapshot Isolation** tracks read-write dependencies via lightweight **\`SIREAD\` predicate locks** and aborts conflicting transactions (\`40001\` — application **must retry**)
### Non-Blocking DDL & Advisory Locks
- **\`CREATE INDEX CONCURRENTLY\`**: Builds index in 2 table scans without blocking \`INSERT\`/\`UPDATE\`/\`DELETE\` (cannot run inside a \`BEGIN...COMMIT\` block)
- **Advisory Locks**: Application-level cooperative locks (\`pg_advisory_lock(key)\`) for distributed cron/leader election without locking table rows

## 7. Postgres Power Features & \`EXPLAIN (ANALYZE, BUFFERS)\`
### \`JSONB\`, \`UPSERT\` & \`LATERAL\`
- **\`JSONB\` vs \`JSON\`**: \`JSON\` stores raw text (slow re-parse); **\`JSONB\`** stores decomposed binary, strips duplicate keys/whitespace, and supports **GIN** indexing (\`data @> '{"role":"admin"}'\`)
- **\`UPSERT\` + \`RETURNING\`**:
  \`\`\`sql
  -- [KEY IDEA] ON CONFLICT performs atomic upsert and RETURNING avoids a second SELECT round-trip:
  INSERT INTO metrics(day, hits)
  VALUES ('2026-12-01', 1)
  [hl]ON CONFLICT (day) DO UPDATE[/hl]
  SET hits = metrics.hits + 1
  [hl]RETURNING hits[/hl];
  \`\`\`
- **\`LATERAL\` Join**: Allows a subquery in \`FROM\` to reference columns from preceding tables (ideal for Top-N per row)
### \`EXPLAIN (ANALYZE, BUFFERS)\` Scan Types
- **\`Seq Scan\`**: Full Heap scan (fine for tiny tables or reading >15–20% of rows)
- **\`Index Scan\`** vs **\`Index Only Scan\`**: \`Index Only Scan\` skips Heap **only if** the Visibility Map marks pages all-visible (\`Heap Fetches: 0\`)
- **\`Bitmap Index Scan\` + \`Bitmap Heap Scan\`**: Builds an in-memory bitmap of matching pages, then reads Heap pages **sequentially** (great for combining multiple indexes with \`AND\`/\`OR\`)

## 8. ⚠️ Tricky PostgreSQL Traps & Edge Cases
### 🚨 \`idle in transaction\` Bloat Trap
- **Trap**: Leaving a client transaction open (\`BEGIN;\` without \`COMMIT\`) while the app is idle
- **Correct**: \`VACUUM\` **cannot remove any dead tuples** created after that transaction's snapshot started, causing massive table/index bloat across the entire database! Set \`idle_in_transaction_session_timeout\`.
### 🚨 PgBouncer Transaction Pooling Trap
- **Trap**: Using session-level features (\`SET search_path\`, temp tables, \`LISTEN\`/\`NOTIFY\`, session-scoped \`PREPARE\`) behind **PgBouncer** in \`transaction\` pooling mode
- **Correct**: Different statements in the same client session may route to different backend Postgres processes, causing state leaks or errors.
### 🚨 Lossy \`Bitmap Heap Scan\` Trap
- **Trap**: \`Bitmap Heap Scan\` shows \`Rows Removed by Index Recheck\` and slows down unexpectedly
- **Correct**: When **\`work_mem\`** is too small to store exact \`ctid\`s in the bitmap, Postgres degrades to **page-level (lossy) bitmaps** and must re-check every tuple on each flagged 8 KB page.

## 9. 🏆 Top 5 Must-Remember Rules
- **1. MVCC = No Undo Log**: Postgres appends new tuple versions (\`xmin\`/\`xmax\`) in the Heap and relies on **Autovacuum** to clean dead tuples
- **2. Never Run \`VACUUM FULL\` in Prod**: It takes an \`ACCESS EXCLUSIVE\` lock; use \`VACUUM\` + \`pg_repack\`
- **3. Use PgBouncer for Scale**: Process-per-connection eats RAM; pool connections in front of Postgres
- **4. Pick the Right Index**: \`B-Tree\` (general), \`GIN\` (\`JSONB\`/FTS), \`GiST\` (Geo/Ranges), \`BRIN\` (huge append-only time-series)
- **5. Always Pass \`BUFFERS\` to \`EXPLAIN\`**: \`EXPLAIN (ANALYZE, BUFFERS)\` exposes cache hits vs disk reads and \`Heap Fetches\` on Index-Only Scans
`;
