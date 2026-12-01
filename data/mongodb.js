// Auto-generated from subjects/mongodb-prep.md - 100% Offline Zero-CORS safe
window.SYNAPSE_DATA = window.SYNAPSE_DATA || {};
window.SYNAPSE_DATA['mongodb'] = `---
markmap:
  colorFreezeLevel: 2
  initialExpandLevel: 2
  maxWidth: 480
---

# 🍃 MongoDB & NoSQL Internals Interview Prep

## 1. NoSQL Landscape, CAP & BSON Model
### 4 NoSQL Database Families
- **Document (\`MongoDB\`)**: Flexible JSON/BSON documents; rich secondary indexes & aggregations
- **Key-Value (\`Redis\`, \`DynamoDB\`)**: Ultra-fast $\\mathcal{O}(1)$ lookups by key (caching, sessions)
- **Wide-Column (\`Cassandra\`, \`HBase\`)**: High write throughput partitioned by row/column family (time-series, IoT)
- **Graph (\`Neo4j\`)**: Nodes & edges for deep traversal (social networks, fraud rings)
### CAP & PACELC Theorems
- **CAP Theorem**: During a **Network Partition (\`P\`)**, a distributed DB must choose **Consistency (\`C\`)** (reject stale reads/writes, e.g. MongoDB Primary-only) OR **Availability (\`A\`)** (serve potentially stale data, e.g. Cassandra)
- **PACELC**: Extends CAP — **if Partition (\`P\`)**: \`A\` vs \`C\`; **Else (\`E\`)** normal operation: **Latency (\`L\`)** vs **Consistency (\`C\`)**
### JSON vs BSON & \`ObjectId\`
- **BSON (Binary JSON)**: Adds native types (\`ObjectId\`, \`Date\`, \`Decimal128\`, \`BinData\`) and length prefixes so MongoDB can skip fields without parsing the whole document
- **16 MB Document Limit**: Hard cap per BSON document — store larger binaries via **GridFS** (chunks into 255 KB docs)
- **\`ObjectId\` (12 Bytes)**: \`4B\` Unix timestamp + \`5B\` random process/machine value + \`3B\` incrementing counter (roughly time-sorted!)

## 2. CRUD, Query & Update Operators
### Create, Update & Replace
- **Insert**: \`insertOne(doc)\` / \`insertMany(docs, { ordered: false })\` (continues on duplicate-key error when \`ordered: false\`)
- **Update vs Replace**:
  - \`updateOne()\` / \`updateMany()\` mutate specified fields using atomic operators (\`$set\`, \`$inc\`, \`$unset\`)
  - **\`replaceOne()\`**: Overwrites the entire document body while preserving \`_id\`
- **Array Modifiers**: \`$push\` (append), **\`$addToSet\`** (append only if unique), \`$pull\` (remove matching elements)
  \`\`\`js
  // [KEY IDEA] Atomic operators mutate specific fields/arrays in place without replacing the document:
  db.users.updateOne(
    { _id: userId },
    { [hl]$inc[/hl]: { loginCount: 1 }, [hl]$addToSet[/hl]: { roles: "editor" } }
  );
  \`\`\`
### Query & Array Operators
- **Comparison**: \`$eq\`, \`$ne\`, \`$gt\`, \`$gte\`, \`$lt\`, \`$lte\`, \`$in\`, \`$nin\`
- **Logical**: Implicit top-level \`AND\`, \`$and\`, \`$or\`, \`$not\` (negates one operator), \`$nor\` (negates a list)
- **Element & Array**:
  - \`$exists\` (field presence, even if \`null\`), \`$type\` (BSON type check)
  - \`$all\` (array contains all listed values), \`$size\` (exact array length)
  - **\`$elemMatch\`**: Matches a **single** array element satisfying multiple conditions simultaneously
### Collection Schema Validation
- **\`$jsonSchema\`**: Enforces \`bsonType\`, \`required\` fields, and value constraints at write time (\`validationLevel: "strict"\`, \`validationAction: "error"\` or \`"warn"\`)

## 3. Schema Design Patterns
### Embedding vs Referencing
- **Embed (Denormalize)**: Best for **1-to-1** and **bounded 1-to-Few** data accessed together — gives **atomic single-document writes** and 1-read performance
- **Reference (Normalize)**: Best for **1-to-Many / Many-to-Many** or **unbounded arrays** (prevents hitting the 16 MB doc cap and costly array-growth document reallocations)
### Production Schema Patterns
- **Bucket Pattern**: Groups time-series/IoT readings into hourly/daily array buckets (cuts index size by 10–100x)
- **Subset Pattern**: Keeps only the hot subset (e.g., latest 10 reviews) inside the \`Product\` doc; stores older reviews in a separate collection (keeps working set in RAM)
- **Extended Reference Pattern**: Copies frequently read fields (e.g., \`customerName\`) into \`Orders\` to avoid \`$lookup\` joins
- **Computed Pattern**: Pre-computes totals/counts on write instead of aggregating millions of docs on every read

## 4. WiredTiger Storage Engine Internals
### Document-Level Concurrency & Compression
- **WiredTiger (Default since 3.2)**: Uses **document-level concurrency control** (optimistic MVCC-like snapshots; retries on write-write conflict), replacing legacy MMAPv1 collection-level locks
- **Compression**: **Snappy** (default, fast) or **zstd** (higher compression ratio) for data; prefix compression for B-Tree indexes
### Checkpoints, Journal & Cache
- **Write-Ahead Journal**: Flushes compressed write records sequentially every ~100ms (or immediately with \`j: true\`) for crash recovery between checkpoints
- **Checkpoints**: Every **60 seconds** (or 2 GB journal), WiredTiger flushes a consistent snapshot of dirty pages to \`.wt\` files
- **Dual Cache**: WiredTiger internal cache (\`max(50% RAM - 1 GB, 256 MB)\`) + **OS Filesystem Cache**

## 5. Indexing & The ESR Rule
### MongoDB Index Types
- **Compound Index**: Multiple fields (\`{ status: 1, createdAt: -1 }\`) — follows Leftmost Prefix Rule
- **Multikey Index**: Automatically created when indexing an **array field** (1 index entry per array element)
- **TTL Index**: Single-field \`Date\` index (\`{ expireAfterSeconds: 3600 }\`) — background thread purges expired docs ~every 60s
- **Partial Index**: \`partialFilterExpression\` indexes only matching docs (e.g., \`{ status: "ACTIVE" }\`) to shrink RAM footprint
- **Text / Wildcard / \`2dsphere\`**: Full-text search, dynamic schema keys (\`$**\`), and GeoJSON spatial queries
### The ESR Rule (Compound Index Ordering)
- Always order compound index keys as **\`E\`quality $\\rightarrow$ \`S\`ort $\\rightarrow$ \`R\`ange**:
  \`\`\`js
  // Query: db.orders.find({ status: "PAID", total: { $gt: 100 } }).sort({ createdAt: -1 })
  // [KEY IDEA] Equality first, Sort second, Range last eliminates in-memory SORT stage:
  db.orders.createIndex({ [hl]status: 1[/hl], [hl]createdAt: -1[/hl], [hl]total: 1[/hl] });
  \`\`\`
### \`explain("executionStats")\`
- **\`COLLSCAN\`** (bad on large collections) vs **\`IXSCAN\`** (index seek) vs **\`PROJECTION_COVERED\`** (Covered Query: \`totalDocsExamined: 0\`!)
- Check **\`totalDocsExamined / nReturned\`** ratio — close to \`1:1\` means selective index

## 6. Aggregation Pipeline Mastery
### Essential Stages & \`$group\` Accumulators
- **Pipeline Flow**:
  \`\`\`js
  db.orders.aggregate([
    // [KEY IDEA] Place $match and $sort first so MongoDB uses B-Tree indexes before scanning:
    { [hl]$match[/hl]: { status: "PAID" } },
    { [hl]$group[/hl]: { _id: "$userId", spent: { $sum: "$total" } } },
    { $sort: { spent: -1 } },
    { $limit: 10 }
  ]);
  \`\`\`
- **\`$group\` Accumulators**: \`$sum\` (count/sum), \`$avg\`, \`$min\`, \`$max\`, \`$push\` (all values), **\`$addToSet\`** (unique values)
- **\`$unwind\`**: Deconstructs an array field into 1 document per element (use before \`$group\` on array items)
- **\`$lookup\`**: Left outer join to another collection (avoid on huge unindexed collections; use \`pipeline\` syntax for selective joins)
- **\`$facet\`**: Runs multiple sub-pipelines in parallel in a single pass (e.g., paginated results + total count)
- **100 MB Memory Limit**: Each blocking stage (\`$sort\`, \`$group\`) caps at **100 MB RAM** — pass \`{ allowDiskUse: true }\` (or fix with an ESR index)

## 7. Replica Sets, Concerns & ACID Transactions
### Replica Set & Raft Elections
- **Topology**: **1 Primary** (all writes) + **Secondaries** (async pull from Primary's **Oplog**) + optional **Arbiter** (votes only, no data)
- **Oplog (\`local.oplog.rs\`)**: Capped **idempotent** collection recording every write operation
- **Quorum Rule**: Always deploy an **odd number of voting members** (e.g., 3 or 5) — majority = $\\lfloor N/2 \\rfloor + 1$
### Write Concern & Read Concern
- **Write Concern (\`w\`)**:
  - \`w: 1\`: Primary acks in RAM (fast, risks rollback if Primary crashes before replicating)
  - **\`w: "majority"\`**: Majority of voting nodes ack (durable against failover); pair with **\`j: true\`** for disk journal guarantee
- **Read Concern**: \`local\` (default, fast, can read uncommitted/rolled-back data) vs **\`majority\`** (only majority-committed data) vs \`linearizable\` (strictest real-time Primary read)
### Multi-Document ACID Transactions (4.0+)
- Supported across replica sets & sharded clusters via \`session.startTransaction()\` (uses WiredTiger snapshot isolation)
- **Best Practice**: Prefer **single-document atomicity** via embedding; use multi-doc transactions only when cross-document invariants are mandatory (e.g., bank transfers)

## 8. Sharding & Horizontal Scaling
### Sharded Cluster Architecture
- **\`mongos\`**: Stateless query router (routes targeted queries to 1 shard, or **Scatter-Gather** to all shards if shard key is missing)
- **Config Servers (CSRS)**: Replica set storing cluster chunk metadata (\`[minKey, maxKey)\` $\\rightarrow$ Shard mapping)
- **Shards**: Individual **Replica Sets** holding subsets of data chunks (default chunk size **128 MB** in MongoDB 6.0+)
### Range vs Hashed Sharding
- **Comparison**:
  | Strategy | Pros | Cons |
  | :--- | :--- | :--- |
  | **Range Sharding** (\`{ createdAt: 1 }\`) | Fast range queries routed to 1–2 shards | **Hot Shard** if key is monotonic (all new inserts hit last chunk!) |
  | **Hashed Sharding** (\`{ userId: "hashed" }\`) | Even write distribution across all shards | Range queries trigger **Scatter-Gather** across all shards |
- **Good Shard Key**: High **cardinality**, low **frequency** (prevents un-splittable **Jumbo Chunks**), and included in frequent queries

## 9. ⚠️ Tricky MongoDB Traps & Edge Cases
### 🚨 Missing Field vs Explicit \`null\` Trap
- **Trap**: \`db.users.find({ phone: null })\`
- **Correct**: Matches **BOTH** docs where \`phone: null\` AND docs where \`phone\` does not exist! Use \`{ phone: { $type: "null" } }\` (or \`$and: [{ phone: null }, { phone: { $exists: true } }]\`) for explicit \`null\` only.
### 🚨 \`$elemMatch\` Array Matching Trap
- **Trap**: \`db.students.find({ scores: { $gte: 70, $lt: 80 } })\` on \`scores: [60, 90]\`
- **Correct**: **Matches!** Without \`$elemMatch\`, \`60 < 80\` and \`90 >= 70\` satisfy the conditions across *different* elements. Wrap in \`{ scores: { $elemMatch: { $gte: 70, $lt: 80 } } }\` to enforce on one element.
### 🚨 Parallel Arrays Multikey Trap
- **Trap**: \`db.users.createIndex({ tags: 1, roles: 1 })\` when both \`tags\` and \`roles\` are arrays
- **Correct**: **Fails!** MongoDB forbids compound multikey indexes on **two array fields** (\`cannot index parallel arrays\`) to avoid Cartesian index explosion.
### 🚨 2-Node Replica Set Quorum Trap
- **Trap**: Running a 2-node Replica Set (1 Primary + 1 Secondary) for High Availability
- **Correct**: **Zero HA!** Majority of 2 is \`2\`. If either node goes down, the remaining node cannot win an election and stays read-only Secondary! Always use 3+ voting nodes (or add an Arbiter).
### 🚨 Deep \`$skip\` Pagination Trap
- **Trap**: \`db.posts.find().sort({ _id: -1 }).skip(500000).limit(20)\`
- **Correct**: Scans and discards \`500,020\` index/doc entries! Use **Range/Seek pagination** (\`find({ _id: { $lt: lastId } }).sort({ _id: -1 }).limit(20)\`).

## 10. 🏆 Top 5 Must-Remember Rules
- **1. Embed Bounded, Reference Unbounded**: Never let arrays grow without bound toward the **16 MB** BSON limit
- **2. Follow ESR for Compound Indexes**: **E**quality $\\rightarrow$ **S**ort $\\rightarrow$ **R**ange keeps queries fast and under the 100 MB sort cap
- **3. Use \`w: "majority"\` + \`readConcern: "majority"\`**: Prevents dirty reads and write rollbacks during Replica Set failovers
- **4. Pick Shard Keys Carefully**: High cardinality + non-monotonic (or hashed) + present in queries to avoid **Scatter-Gather**
- **5. Odd Voting Nodes in Replica Sets**: 3, 5, or 7 voting members guarantee quorum survival on node failure
`;
