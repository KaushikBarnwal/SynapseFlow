// Auto-generated from subjects/os-prep.md - 100% Offline Zero-CORS safe
window.SYNAPSE_DATA = window.SYNAPSE_DATA || {};
window.SYNAPSE_DATA['os'] = `---
markmap:
  colorFreezeLevel: 2
  initialExpandLevel: 2
  maxWidth: 340
---

# 🖥️ Operating Systems Learning Roadmap & Interview Prep

## 1. Process & Thread Management
### Process vs Thread & Concurrency vs Parallelism
- **Process vs Thread Comparison**:
  | Dimension | Process | Thread |
  | :--- | :--- | :--- |
  | **Memory Space** | Isolated private address space (separate Heap/Data) | Shares parent process address space (Shared Heap) |
  | **Context Switch** | Heavyweight (switches page tables, flushes TLB) | Lightweight (switches only registers & stack) |
  | **Creation Cost** | High (\`fork()\` syscall + address map allocation) | Low (allocates tiny stack within existing process) |
  | **Blast Radius** | Isolated: 1 process crash does not kill others | Shared: Uncaught crash in 1 thread terminates entire process |
  | **Communication** | IPC required (Pipes, Sockets, Shared Memory) | Direct memory read/write (requires synchronization) |
- **User-Level vs Kernel-Level Threads**:
  - **User-Level (M:1)**: Managed by user-space runtime; fast switching, but 1 blocking syscall blocks the whole process
  - **Kernel-Level (1:1 / M:N)**: Managed by OS scheduler; true multi-core execution without blocking peers
- **Concurrency vs Parallelism**:
  - **Concurrency**: Multiple tasks make overlapping progress (e.g., time-slicing on 1 CPU core)
  - **Parallelism**: Multiple tasks execute simultaneously on multiple CPU cores
### Process States, PCB & Life Cycle
- **New**: Program being created and loaded into memory
- **Ready**: In RAM queue, waiting for CPU assignment by scheduler
- **Running**: Instructions executing on CPU
- **Waiting / Blocked**: Paused waiting for I/O completion or lock acquisition (does **not** use CPU)
- **Terminated**: Finished execution; resources reclaimed
- **Process Control Block (PCB)**: Kernel struct per process storing PID, State, Program Counter, CPU Registers, Scheduling Priority, Memory Tables, and Open File Descriptors — saved/restored during every context switch
- **Zombie Process**: Terminated process still in process table because parent hasn't called \`wait()\`
- **Orphan Process**: Parent process died; reparented to \`init\` / \`systemd\` (PID 1) to be reaped
- **Process Creation & Zombie Prevention**:
  \`\`\`c
  pid_t pid = fork();
  if (pid == 0) {
    // [KEY IDEA] Child process receives PID 0 from fork() and executes new binary image:
    [hl]execlp("/bin/ls", "ls", "-la", NULL)[/hl];
  } else if (pid > 0) {
    int status;
    // [KEY IDEA] Parent reaps child exit status via waitpid to prevent zombie process leaks:
    [hl]waitpid(pid, &status, 0)[/hl];
  }
  \`\`\`
### Inter-Process Communication (IPC)
- **Shared Memory**: Fastest IPC method; direct RAM access without kernel copying (requires mutex/semaphores)
- **Message Passing / Queues**: Safe across systems; OS-managed buffer
- **Pipes**: Unidirectional byte streams (anonymous pipes for parent-child; named pipes/FIFOs for unrelated processes)
- **Sockets**: Local (Unix domain sockets) and networked IPC

## 2. CPU Scheduling Algorithms
### Key Metrics & Formulas
- **Arrival Time (AT)**: Time process enters ready queue; **Burst Time (BT)**: CPU time required; **Completion Time (CT)**: Finish time
- **Turnaround Time**: $TAT = CT - AT$
- **Waiting Time**: $WT = TAT - BT$
- **Response Time**: $RT = \\text{First CPU Start Time} - AT$
### Preemptive vs Non-Preemptive
- **Preemptive vs Non-Preemptive Scheduling**:
  | Feature | Preemptive | Non-Preemptive |
  | :--- | :--- | :--- |
  | **CPU Control** | OS can forcibly interrupt running process | Process holds CPU until it yields or terminates |
  | **Algorithms** | Round Robin, SRTF, Preemptive Priority | FCFS, Non-preemptive SJF |
  | **Context Switches** | Frequent (incurs scheduler overhead) | Minimal (only on process completion/IO wait) |
  | **Starvation Risk** | Low (bounded wait via time slices) | High (long jobs can starve short jobs) |
### Classic Algorithms
- **First-Come, First-Served (FCFS)**: Simple queue; suffers from **Convoy Effect** (short jobs wait behind CPU hogs)
- **Shortest Job First (SJF / SRTF)**: Optimal average wait time, but impossible to know exact burst time; risks starvation (**SRTF** is the preemptive version)
- **Round Robin (RR)**: Time-sharing with fixed **Time Quantum**
  - Quantum too large $\\rightarrow$ degrades to FCFS
  - Quantum too small $\\rightarrow$ excessive context-switching overhead
- **Priority Scheduling**: Processes executed by priority; solve starvation via **Aging** (gradually boosting waiting process priority)

## 3. Memory Management & Virtual Memory
### Virtual Memory, Paging & Segmentation
- **Virtual Address Space**: Illusion provided to each process of contiguous private memory (Logical $\\xrightarrow{\\text{MMU}}$ Physical)
- **Paging**: Physical RAM divided into fixed-size **Frames**; virtual memory divided into equal **Pages** (typically 4KB)
- **Page Table**: Maps Virtual Page Numbers (VPN) to Physical Frame Numbers (PFN)
- **Paging vs Segmentation**:
  | Dimension | Paging | Segmentation |
  | :--- | :--- | :--- |
  | **Block Size** | Fixed-size pages & frames | Variable-size logical segments (Code, Data, Stack) |
  | **Fragmentation** | Internal fragmentation (last page) | External fragmentation (variable holes) |
  | **Address Format** | \`(Page Number, Offset)\` | \`(Segment Number, Offset)\` |
- **Page Address Translation Math**:
  \`\`\`c
  // Given 32-bit address space with 4KB pages (2^12 bytes offset):
  uint32_t virtual_addr = 0x00403ABC;
  // [KEY IDEA] Right shift by 12 bits extracts VPN; bitwise AND with 0xFFF extracts page offset:
  [hl]uint32_t vpn = virtual_addr >> 12;[/hl]       // Virtual Page Number
  [hl]uint32_t offset = virtual_addr & 0xFFF;[/hl]  // Byte offset within frame
  [hl]uint32_t physical_addr = (page_table[vpn] << 12) | offset;[/hl]
  \`\`\`
### Translation Lookaside Buffer (TLB)
- Hardware associative cache inside the CPU (MMU) storing recent page translations
- **TLB Hit**: Address translated in 1 CPU cycle
- **TLB Miss**: CPU must walk multi-level page tables in RAM (note: a TLB miss does **not** automatically mean a page fault)
### Demand Paging, Page Faults & Thrashing
- **Demand Paging**: Load pages into RAM lazily only when accessed instead of preloading the whole binary
- **Page Fault**: Trap interrupt when process accesses valid virtual page not currently in physical RAM (normal in demand paging; invalid address causes Segfault)
- **Thrashing**: Memory oversubscribed; system spends 99% of time swapping pages between RAM and disk instead of executing instructions
  - Fix: Decrease multiprogramming degree, use Working Set Model, add RAM
### Page Replacement Algorithms
- **FIFO**: First-in, first-out; suffers from **Belady's Anomaly** (adding frames can increase page faults)
- **LRU (Least Recently Used)**: Replaces page unused for longest time; optimal practical approach (Clock / Second Chance algorithm)
- **Optimal (OPT / MIN)**: Evicts page that won't be used for longest future duration (theoretical benchmark)

## 4. Concurrency, Synchronization & Deadlocks
### Critical Section, Race Conditions & Classical Problems
- **Race Condition**: Multiple threads access shared data concurrently; outcome depends on execution timing
- **Critical Section**: Code block accessing shared resources
- **Requirements for Solution**: Mutual Exclusion, Progress, Bounded Waiting
- **Classical Sync Problems**:
  - **Producer-Consumer (Bounded Buffer)**: Coordinates full/empty slots + buffer mutex
  - **Readers-Writers**: Allows concurrent reads while guaranteeing exclusive write access
  - **Dining Philosophers**: Classic circular-wait deadlock model (fix by ordering forks or limiting concurrent eaters)
### Mutex vs Semaphore vs Spinlock
- **Synchronization Primitives**:
  | Primitive | Locking Mechanism | Ownership & Release | Primary Use Case |
  | :--- | :--- | :--- | :--- |
  | **Mutex** | Sleep Lock (puts thread to sleep in OS wait queue) | Ownership enforced: only locking thread can unlock | Mutual exclusion on shared data structures |
  | **Binary Semaphore** | Signaling Flag (Integer value $0$ or $1$) | No ownership: Thread A can wait, Thread B can signal | Inter-thread coordination and signaling |
  | **Counting Semaphore** | Pool Counter (Integer value up to $N$) | Decremented on \`acquire\`, incremented on \`release\` | Managing access to a pool of $N$ identical resources |
  | **Spinlock** | Busy-Wait Loop (polls CPU in active spin cycle) | No sleep; avoids OS thread context switch | Microsecond locks in multicore kernels & drivers |
- **Mutex vs Semaphore Synchronization in C**:
  \`\`\`c
  // 1. POSIX Mutex: Mutual exclusion on critical section
  pthread_mutex_t lock = PTHREAD_MUTEX_INITIALIZER;
  // [KEY IDEA] Mutex lock enforces thread ownership and sleeps waiting threads:
  [hl]pthread_mutex_lock(&lock)[/hl];
  counter++; // Thread-safe critical section
  [hl]pthread_mutex_unlock(&lock)[/hl];

  // 2. Counting Semaphore: Producer-Consumer coordination
  sem_t empty_slots; // Initialized to buffer capacity N
  // [KEY IDEA] Semaphores signal cross-thread availability without requiring ownership:
  [hl]sem_wait(&empty_slots)[/hl]; // Decrement available slots or block if 0
  enqueue_item(data);
  [hl]sem_post(&full_slots)[/hl];  // Signal waiting consumers
  \`\`\`
### Deadlocks, Coffman Conditions & Safe States
- **4 Necessary Conditions**:
  - 1. **Mutual Exclusion**: Non-shareable resource
  - 2. **Hold and Wait**: Process holding resources requests additional ones
  - 3. **No Preemption**: Resources cannot be forcibly revoked
  - 4. **Circular Wait**: Cyclic dependency of waiting processes ($P_0 \\rightarrow P_1 \\rightarrow \\dots \\rightarrow P_0$)
- **Deadlock Handling**:
  - **Prevention**: Invalidate 1 of 4 conditions (e.g., enforce strict global resource ordering)
  - **Avoidance**: **Banker's Algorithm** (safely grant requests only if system stays in a **Safe State**)
  - **Safe vs Unsafe State**: Safe state guarantees a completion sequence; **Unsafe state** means deadlock is *possible*, not guaranteed
  - **Detection & Recovery**: Kill/preempt processes using Resource Allocation Graphs (cycle check)
- **Deadlock vs Starvation vs Livelock**:
  | Term | Behavior |
  | :--- | :--- |
  | **Deadlock** | Processes block forever waiting on each other's resources |
  | **Starvation** | Process is runnable but perpetually denied CPU/resource (fix: Aging) |
  | **Livelock** | Processes keep changing state in response to each other without making progress |

## 5. Hardware, I/O & Kernel Architecture
### User Mode vs Kernel Mode
- **User Mode (Ring 3)**: Applications run with restricted instructions; cannot directly touch hardware
- **Kernel Mode (Ring 0)**: Unrestricted CPU hardware access and privileged instructions
- **System Call**: Controlled gateway from user mode to kernel mode via software trap (\`open\`, \`read\`, \`fork\`, \`exec\`, \`wait\`)
### Interrupts, Polling & DMA
- **Hardware Interrupt**: Asynchronous signal from hardware device (keyboard, NIC, disk) — avoids CPU busy-waiting
- **Polling**: CPU repeatedly checks device status register (useful only for ultra-low-latency predictable bursts)
- **Trap / Software Interrupt**: Synchronous event triggered by CPU instruction (divide-by-zero, page fault, syscall)
- **DMA (Direct Memory Access)**: DMA controller transfers bulk data between device and RAM directly; CPU only sets up the transfer and handles completion interrupt
- **Buffering vs Caching vs Spooling**:
  - **Buffering**: Smooths speed mismatch between producer/consumer (e.g., video stream)
  - **Caching**: Keeps copies of hot data in faster memory (e.g., OS page/disk cache)
  - **Spooling**: Queues jobs for exclusive devices (e.g., print spooler)
### Kernel Types, Booting & OS Basics
- **Types of OS**: **Batch** (no user interaction, queued jobs), **Time-Sharing / Multitasking** (CPU time slices across users), **Real-Time (RTOS)** (strict deterministic deadlines: Hard vs Soft RTOS)
- **Kernel vs Shell**: **Kernel** is the privileged OS core managing hardware/memory/CPU; **Shell** (\`bash\`, \`zsh\`, \`pwsh\`) is the user-space command interpreter wrapping syscalls
- **32-bit vs 64-bit OS**: 32-bit addresses max $2^{32} = 4\\text{ GiB}$ virtual/RAM space; 64-bit unlocks massive address spaces and wider registers
- **Monolithic vs Microkernel**:
  - **Monolithic (Linux)**: FS, drivers, and IPC run in kernel space (fast, but driver crash can panic kernel)
  - **Microkernel (Mach/QNX)**: Minimal kernel (IPC + scheduling); drivers in user space (fault-isolated, higher IPC overhead)
- **Booting Sequence**: BIOS/UEFI $\\rightarrow$ Bootloader (\`GRUB\`) $\\rightarrow$ Kernel + \`initramfs\` $\\rightarrow$ \`init\` / \`systemd\` (PID 1) $\\rightarrow$ User Services
- **Virtual Machines vs Containers**:
  | Dimension | Virtual Machine (VM) | Container |
  | :--- | :--- | :--- |
  | **Architecture** | Hypervisor + full Guest OS kernel | Shares Host OS kernel (\`namespaces\` + \`cgroups\`) |
  | **Overhead** | Heavy (GBs RAM, slower boot) | Lightweight (MBs RAM, ms startup) |
  | **Isolation** | Hardware-level VM boundary | Process-level kernel isolation |

## 6. File Systems, Disk & RAID
### File Allocation Methods
- **Contiguous**: Consecutive disk blocks; fastest sequential read, suffers external fragmentation & growth limits
- **Linked**: Each block points to next; easy growth, poor random access ($\\mathcal{O}(n)$ seek)
- **Indexed (e.g., Unix inodes)**: Index block maps all file block pointers; supports fast direct access
### Disk Scheduling Algorithms
- **FCFS**: Arrival order; fair, poor seek time
- **SSTF (Shortest Seek Time First)**: Picks closest track; minimizes average seek but can **starve** distant tracks
- **SCAN / C-SCAN (Elevator)**: Sweeps disk end-to-end (\`C-SCAN\` services in one direction only for uniform wait)
- **LOOK / C-LOOK**: Like SCAN/C-SCAN, but reverses at the last pending request instead of hitting disk edge
### RAID Levels
- **RAID 0 (Striping)**: Splits data across disks; max speed, **0 redundancy** (1 disk failure loses all)
- **RAID 1 (Mirroring)**: Exact duplicate copies; 50% capacity, survives 1 disk failure
- **RAID 5 (Distributed Parity)**: Tolerates **1** drive failure; good read speed, parity write overhead
- **RAID 6 (Dual Parity)**: Tolerates **2** drive failures
- **RAID 10 (1+0)**: Striping across mirrored pairs; high speed + redundancy (*Note: RAID is availability, not a backup*)

## 7. ⚠️ Tricky MCQ Traps & Edge Cases
### 🚨 Belady's Anomaly Trap
- **Trap**: "Does adding more RAM frames always decrease page faults?"
- **Correct**: **NO!** In FIFO page replacement, increasing frames can cause MORE page faults. LRU does not suffer from this.
### 🚨 TLB Miss vs Page Fault Trap
- **Trap**: "Does every TLB miss cause a page fault?"
- **Correct**: **NO!** A TLB miss just means the translation isn't cached in the MMU; if the page is in RAM, a page-table walk resolves it without any disk I/O.
### 🚨 Page Fault Is Not Always an Error
- **Trap**: "Is a page fault a program crash?"
- **Correct**: **NO!** Under demand paging, accessing a valid non-resident page triggers a normal minor/major page fault; only an invalid address causes a Segmentation Fault.
### 🚨 Unsafe State & Single-Process Deadlock Trap
- **Trap**: "Does an unsafe state always deadlock, and does deadlock require 2+ processes?"
- **Correct**: **NO!** An unsafe state only means deadlock *cannot be ruled out*; and a single thread/process can deadlock itself (e.g., locking a non-reentrant mutex twice).
### 🚨 Zombie vs Orphan Trap
- **Trap**: "What is a process whose parent dies before it called?"
- **Correct**: **Orphan Process** (adopted by PID 1 \`init\`). A **Zombie** is a completed process whose parent hasn't reaped it via \`wait()\`.
### 🚨 Spinlock on Single-Core Trap
- **Trap**: "Can spinlocks be used on a single-core CPU?"
- **Correct**: **NO!** The spinning thread monopolizes the only CPU core, preventing the lock holder from ever making progress.

## 8. 🏆 Top 5 Must-Remember Rules
- **1. Remember Coffman Conditions**: Break any 1 of the 4 conditions to prevent deadlocks entirely
- **2. Explain Page Fault Steps**: Trap $\\rightarrow$ Save registers $\\rightarrow$ Fetch page from disk $\\rightarrow$ Update page table $\\rightarrow$ Restart instruction
- **3. Mutex vs Semaphore**: Mutex = Lock with ownership; Semaphore = Signaling between threads
- **4. Internal vs External Fragmentation**: Paging has internal fragmentation; Segmentation has external
- **5. Context Switch Overhead**: Pure overhead; saving CPU registers, swapping page tables, and flushing TLB
`;
