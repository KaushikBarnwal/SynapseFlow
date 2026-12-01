// Auto-generated from subjects/mysql-prep.md - 100% Offline Zero-CORS safe
window.SYNAPSE_DATA = window.SYNAPSE_DATA || {};
window.SYNAPSE_DATA['mysql'] = `---
markmap:
  colorFreezeLevel: 2
  initialExpandLevel: 2
  maxWidth: 480
---

# 🐬 MySQL & InnoDB Internals Interview Prep

## 1. MySQL Architecture & Storage Engines
### 2-Layer Pluggable Architecture
- **Server Layer**: Connection Pool, SQL Parser, Preprocessor, Cost-Based Optimizer, Execution Engine (Note: Query Cache was **removed in MySQL 8.0** due to invalidation lock contention)
- **Storage Engine Layer**: Pluggable per-table engines (\`InnoDB\`, \`MyISAM\`, \`Memory\`) communicating via uniform Handler API
### \`InnoDB\` vs \`MyISAM\` vs \`Memory\`
- **Engine Comparison**:
  | Feature | \`InnoDB\` (Default 5.5+) | \`MyISAM\` (Legacy) | \`Memory\` |
  | :--- | :--- | :--- | :--- |
  | **Transactions (ACID)** | ✅ Full ACID + Crash Recovery | ❌ Non-transactional | ❌ Non-transactional |
  | **Locking Granularity** | Row-level (+ Next-Key locks) | Table-level lock | Table-level lock |
  | **Foreign Keys** | ✅ Supported | ❌ Not supported | ❌ Not supported |
  | **Storage Structure** | Clustered B+ Tree on PK | Heap data (\`.MYD\`) + Index (\`.MYI\`) | RAM only (lost on restart) |
  | **\`COUNT(*)\` Speed** | $\\mathcal{O}(N)$ MVCC scan (without \`WHERE\`) | $\\mathcal{O}(1)$ cached row counter | $\\mathcal{O}(1)$ |

## 2. InnoDB Memory & Disk Internals
### 16 KB Pages & Buffer Pool
- **Page Size**: InnoDB reads/writes disk in **16 KB** pages (4 contiguous pages = 64 KB; 1 Extent = 64 pages = 1 MB)
- **Buffer Pool**: RAM cache for data & index pages (\`innodb_buffer_pool_size\`, typically 70–80% of dedicated DB RAM)
- **Midpoint Insertion LRU**: Splits LRU list into **New (Young, 5/8)** and **Old (3/8)** sublists — new pages enter at the midpoint so a full table scan does **not** evict hot pages
### Write & Performance Buffers
- **Change Buffer**: Caches writes to **non-unique secondary indexes** when target pages aren't in the Buffer Pool, merging them lazily on read (avoids random disk I/O)
- **Doublewrite Buffer**: Writes dirty 16 KB pages sequentially to a contiguous buffer before overwriting actual \`.ibd\` files — prevents **torn/partial page writes** (16 KB page vs 4 KB OS block) on power loss
- **Adaptive Hash Index (AHI)**: Automatically builds an in-memory hash index over hot B+ Tree prefix lookups ($\\mathcal{O}(1)$ point access)

## 3. InnoDB Indexing Deep Dive
### Clustered Primary Key Architecture
- In InnoDB, **the table data IS the Primary Key B+ Tree** (leaf nodes store complete row data)
- **Clustered Key Selection Order**:
  - 1. Explicit \`PRIMARY KEY\`
  - 2. First \`UNIQUE\` index where all columns are \`NOT NULL\`
  - 3. Hidden 6-byte synthetic \`DB_ROW_ID\` (shared global sequence — causes contention!)
### Secondary Index = Double Lookup
- Secondary index leaf nodes store **\`(Indexed Column(s), Primary Key)\`** — **NOT** a physical row address/TID!
- **Why?** When a row moves during a B+ Tree page split, secondary indexes don't need updating
- **Cost**: Non-covering secondary index lookup requires **2 B+ Tree traversals** (Secondary $\\rightarrow$ PK $\\rightarrow$ Clustered B+ Tree)
### \`AUTO_INCREMENT\` vs Random \`UUIDv4\` PK Trap
- **Sequential PK (\`BIGINT AUTO_INCREMENT\` / \`UUIDv7\`)**: Appends cleanly to the rightmost leaf page ($\\approx 15/16$ fill factor)
- **Random \`UUIDv4\` PK**: Inserts into random pages $\\rightarrow$ triggers frequent **page splits**, fragmentation, Buffer Pool thrashing, and **bloats every secondary index** (36-char string or 16-byte binary stored in every secondary leaf)
### Index Condition Pushdown (ICP) & Prefix Indexes
- **ICP**: Pushes \`WHERE\` filter conditions down to the Storage Engine layer so InnoDB filters secondary index entries *before* fetching full rows from the Clustered Index
- **Prefix Index**: \`CREATE INDEX idx_email ON users(email(12));\` saves space on long \`VARCHAR\`s (trade-off: cannot be used for \`ORDER BY\` or Covering Index)

## 4. MVCC & The 3-Log Engine
### MVCC & \`ReadView\` Visibility
- Every InnoDB row has hidden columns: **\`DB_TRX_ID\`** (last modifying transaction ID) and **\`DB_ROLL_PTR\`** (pointer to Undo Log version chain)
- **Consistent Non-Locking Read**: Plain \`SELECT\` creates a \`ReadView\` (\`m_ids\` active trx list, \`min_trx_id\`, \`max_trx_id\`); if a row's \`DB_TRX_ID\` is uncommitted or newer, InnoDB walks \`DB_ROLL_PTR\` in the **Undo Log** until finding a visible version
  - \`READ COMMITTED\`: Generates a **fresh \`ReadView\` per statement**
  - \`REPEATABLE READ\`: Reuses the **first \`ReadView\` for the entire transaction**
### Undo Log vs Redo Log vs Binary Log
- **3-Log Comparison**:
  | Log | Layer | Purpose | Persistence / Format |
  | :--- | :--- | :--- | :--- |
  | **Undo Log** | InnoDB | \`ROLLBACK\` + MVCC historical row snapshots | Logical (stored in undo tablespaces) |
  | **Redo Log** | InnoDB | **Crash Recovery** (WAL: ensures Durability) | Physical page-level changes (circular buffer) |
  | **Binary Log (\`binlog\`)** | MySQL Server | **Replication** & Point-in-Time Recovery (PITR) | Logical (\`ROW\`, \`STATEMENT\`, \`MIXED\`) |
### Redo Flushing & Two-Phase Commit (2PC)
- **\`innodb_flush_log_at_trx_commit\`**:
  - \`1\` (Default/ACID): Flushes + \`fsync()\` Redo Log on every \`COMMIT\` (zero data loss)
  - \`2\`: Writes to OS page cache on \`COMMIT\`, \`fsync()\` once/sec (survives MySQL crash, loses $\\le 1\\text{s}$ on OS crash)
  - \`0\`: Flushes once/sec (fastest, risks losing $\\le 1\\text{s}$ on MySQL crash)
- **Two-Phase Commit (2PC)**: Keeps \`Redo Log\` and \`Binlog\` in sync on crash:
  - 1. **Prepare**: Write Redo Log (\`TRX_PREPARE\`), flush to disk
  - 2. **Binlog**: Write & \`fsync()\` Binlog (\`sync_binlog = 1\`)
  - 3. **Commit**: Mark Redo Log as \`COMMIT\`

## 5. InnoDB Locking & Isolation Internals
### Row Locks, Gap Locks & Next-Key Locks
- **Shared (\`S\`) vs Exclusive (\`X\`)**: \`S\` allows concurrent reads; \`X\` blocks all other \`S\`/\`X\` locks
- **Intention Locks (\`IS\`, \`IX\`)**: Table-level signals so DDL/table locks (\`LOCK TABLES\`) don't need to scan every row lock
- **3 Row-Level Lock Types**:
  - **Record Lock**: Locks a single existing index record
  - **Gap Lock**: Locks the **open interval** between index records (prevents \`INSERT\`s into the gap, used in \`REPEATABLE READ\`)
  - **Next-Key Lock**: **Record Lock + Gap Lock** \`(prev, key]\` — default in \`REPEATABLE READ\` to **prevent Phantom Reads**!
### Locking Reads & Job Queue Pattern
- **\`SELECT ... FOR UPDATE\`**: Acquires \`X\` lock (blocks other locking reads & writes)
- **\`SELECT ... FOR SHARE\`**: Acquires \`S\` lock (blocks writes, allows other \`FOR SHARE\`)
- **\`SKIP LOCKED\` & \`NOWAIT\` (MySQL 8.0+)**:
  \`\`\`sql
  -- [KEY IDEA] SKIP LOCKED lets multiple workers claim distinct queue rows concurrently without blocking:
  SELECT id, payload
  FROM job_queue
  WHERE status = 'PENDING'
  ORDER BY created_at
  LIMIT 1
  [hl]FOR UPDATE SKIP LOCKED[/hl];
  \`\`\`
### Deadlock Detection
- InnoDB builds a **Wait-For Graph**; if a cycle is detected, it immediately rolls back the transaction with **fewer undo log records** (smaller write footprint)
- Inspect latest deadlock via \`SHOW ENGINE INNODB STATUS;\`

## 6. Query Tuning & \`EXPLAIN\` Mastery
### \`EXPLAIN\` \`type\` Hierarchy (Best $\\rightarrow$ Worst)
- \`system\` / \`const\`: At most 1 matching row via PK or \`UNIQUE\` constant lookup
- \`eq_ref\`: 1 row joined per outer row via PK/\`UNIQUE\` (ideal join type)
- \`ref\`: Non-unique index lookup returning multiple matching rows
- \`range\`: Bounded B+ Tree scan (\`BETWEEN\`, \`>\`, \`IN (...)\`)
- \`index\`: Full index scan (reads entire B+ Tree, still faster than \`ALL\` if smaller than table)
- \`ALL\`: Full Table Scan (red flag on large tables!)
### \`Extra\` Column Signals
- **\`Using index\`** (Green): Covering index — zero Clustered Table lookup needed!
- **\`Using index condition\`** (Green): Index Condition Pushdown (ICP) active
- **\`Using temporary\`** / **\`Using filesort\`** (Yellow/Red): Creating temp table or external sort (\`GROUP BY\` / \`ORDER BY\` not aligned with index)
### Deep Pagination Fix (Keyset vs \`OFFSET\`)
- **Trap**: \`LIMIT 20 OFFSET 1000000\` still scans and discards \`1,000,020\` rows!
- **Fix (Keyset / Seek Pagination)**:
  \`\`\`sql
  -- [KEY IDEA] Seek pagination uses B+ Tree index directly in O(log N) regardless of page depth:
  SELECT id, title, created_at
  FROM posts
  WHERE [hl]id < :last_seen_id[/hl]
  ORDER BY id DESC
  LIMIT 20;
  \`\`\`

## 7. Replication, HA & MySQL Quirks
### Replication & GTIDs
- **Async Replication** (Default): Primary commits immediately without waiting for Replicas (fast, risks lag/data loss on failover)
- **Semi-Sync Replication**: Primary waits until at least 1 Replica writes event to its **Relay Log** before acking client
- **GTID (Global Transaction ID)**: Unique ID (\`source_id:trx_id\`) per transaction across cluster — simplifies failover & replica promotion without tracking raw binlog file/offsets
- **Replication Lag Mitigations**: Read-your-own-writes from Primary, sticky session window after write, or \`WAIT_FOR_EXECUTED_GTID_SET()\`
### MySQL-Specific Gotchas
- **\`utf8\` vs \`utf8mb4\`**: Legacy \`utf8\` (\`utf8mb3\`) supports max **3 bytes** (crashes on emojis/4-byte Unicode); always use **\`utf8mb4\`**
- **\`AUTO_INCREMENT\` Gaps**: Failed inserts, \`ROLLBACK\`s, and \`INSERT IGNORE\` still consume and do **not** roll back \`AUTO_INCREMENT\` counters
- **\`ONLY_FULL_GROUP_BY\`**: Enabled by default in MySQL 5.7+/8.0; non-aggregated \`SELECT\` columns must appear in \`GROUP BY\`

## 8. ⚠️ Tricky MySQL / InnoDB Traps & Edge Cases
### 🚨 Non-Indexed \`UPDATE\` Table-Lock Trap
- **Trap**: Running \`UPDATE orders SET status = 'X' WHERE customer_note = 'vip';\` when \`customer_note\` has **no index** under \`REPEATABLE READ\`
- **Correct**: InnoDB must scan the entire Clustered Index and places **Next-Key Locks on every row & gap**, effectively locking the entire table against concurrent inserts/updates!
### 🚨 \`COUNT(*)\` Slowness in InnoDB
- **Trap**: "Why is \`SELECT COUNT(*) FROM big_table\` slow in MySQL?"
- **Correct**: Because of **MVCC**, different concurrent transactions see different row counts, so InnoDB cannot store a single global row counter like \`MyISAM\` and must scan the smallest secondary index.
### 🚨 \`REPEATABLE READ\` + Locking Read Trap
- **Trap**: "Does \`REPEATABLE READ\` prevent seeing newly committed rows in \`SELECT ... FOR UPDATE\`?"
- **Correct**: **NO!** Plain \`SELECT\` uses the transaction's snapshot (\`ReadView\`), but \`SELECT ... FOR UPDATE\` / \`UPDATE\` performs a **Current Read** (reads the latest committed row and locks it).

## 9. 🏆 Top 5 Must-Remember Rules
- **1. Secondary Indexes Store PK**: Keep Primary Keys small & sequential (\`BIGINT AUTO_INCREMENT\` or \`UUIDv7\`), never random \`UUIDv4\`
- **2. Next-Key Locks Prevent Phantoms**: \`REPEATABLE READ\` in InnoDB uses Record + Gap locks to stop phantom inserts on locking reads
- **3. Know the 3 Logs**: \`Undo\` = MVCC/Rollback, \`Redo\` = Crash Recovery, \`Binlog\` = Replication/PITR (synced via 2PC)
- **4. Avoid Deep \`OFFSET\`**: Replace \`OFFSET N\` with Keyset pagination (\`WHERE id > last_id LIMIT K\`)
- **5. Always Index \`WHERE\` on Writes**: An unindexed \`UPDATE\`/\`DELETE\` in \`REPEATABLE READ\` locks the entire table
`;
