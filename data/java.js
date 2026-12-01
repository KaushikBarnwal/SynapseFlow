// Auto-generated from subjects/java-prep.md - 100% Offline Zero-CORS safe
window.SYNAPSE_DATA = window.SYNAPSE_DATA || {};
window.SYNAPSE_DATA['java'] = `---
markmap:
  colorFreezeLevel: 2
  initialExpandLevel: 2
  maxWidth: 480
---

# ☕ Java Learning Roadmap & Interview Prep

## 1. Core Fundamentals
### JDK vs JRE vs JVM & Execution Flow
- **JDK (Java Development Kit)**: Compiler (\`javac\`), dev tools, and runtime components
- **JRE (Java Runtime Environment)**: Runtime libraries and JVM (modern JDKs bundle runtime directly)
- **JVM (Java Virtual Machine)**: Loads, verifies, interprets, and JIT-compiles \`.class\` bytecode into native machine code
- **Flow**: \`Hello.java\` $\\xrightarrow{\\text{javac}}$ \`Hello.class\` (bytecode) $\\rightarrow$ JVM ClassLoader $\\rightarrow$ Bytecode Verifier $\\rightarrow$ Interpreter / JIT
- **Is Java 100% OOP?**: No — primitive types (\`int\`, \`boolean\`, etc.) are not objects
### Syntax, Variables & Pass-by-Value
- **Primitive Data Types**: \`byte\` (1B), \`short\` (2B), \`int\` (4B), \`long\` (8B), \`float\` (4B), \`double\` (8B), \`char\` (2B UTF-16), \`boolean\`
- **Wrapper Classes**: \`Integer\`, \`Double\`, \`Boolean\` (Objects on Heap; \`Integer\` caches \`-128\` to \`127\`)
- **Pass-by-Value Only**:
  - Java **always** passes arguments by value — for objects, the *reference value* (memory address copy) is passed
  - Mutating object fields inside a method affects the caller's object; reassigning the parameter (\`obj = new Obj()\`) does **not**
- **\`final\` Keyword**:
  - Variable: Reference/value cannot be reassigned (a \`final List\` can still be mutated via \`.add()\`)
  - Method: Cannot be overridden in subclass
  - Class: Cannot be inherited (e.g., \`String\`, \`Integer\`)
- **\`static\` Keyword**:
  - Bound to Class, not object instance; shared memory in Metaspace; \`static\` methods are **hidden**, not overridden
### Reference vs Value Equality (\`==\` vs \`.equals()\`)
- **Syntax Example**:
  \`\`\`java
  String s1 = "java";
  String s2 = new String("java");

  // [KEY IDEA] == checks Heap memory address; .equals() checks logical character values:
  boolean refEqual = ([hl]s1 == s2[/hl]); // false
  boolean valEqual = [hl]s1.equals(s2)[/hl]; // true
  boolean safeEqual = [hl]Objects.equals(s1, s2)[/hl]; // true
  \`\`\`
- *Key Difference*: \`==\` checks whether both references point to the exact same memory address. \`.equals()\` evaluates logical contents.
### Control Flow & Exception Handling
- **Control Flow**: \`if-else\`, \`switch\` (pattern matching in Java 21), \`for\`, enhanced \`for-each\`, \`while\`
- **Exception Hierarchy**: \`Object\` $\\rightarrow$ \`Throwable\` $\\rightarrow$ \`Error\` (unchecked JVM failures, e.g. \`OutOfMemoryError\`) & \`Exception\`
  - **Checked Exceptions**: Must be caught or declared with \`throws\` (e.g. \`IOException\`, \`SQLException\`)
  - **Unchecked Exceptions** (\`RuntimeException\` subclasses): No compile-time catch requirement (e.g. \`NullPointerException\`, \`IllegalArgumentException\`)
- **\`throw\` vs \`throws\` & Custom Exceptions**:
  - \`throw\`: Explicitly throws an exception instance (\`throw new InvalidAgeException("Invalid");\`)
  - \`throws\`: Declares potential checked exceptions in the method signature
  - Custom Exceptions: Extend \`Exception\` (checked) or \`RuntimeException\` (unchecked)
- **Try-Catch-Finally**:
  - Catch order: Subclass exceptions must precede superclasses
  - \`finally\`: Executes even if \`return\` is called (skipped only on \`System.exit(0)\` or JVM crash)
  - **\`final\` vs \`finally\` vs \`finalize()\`**: \`final\` (immutability/non-override), \`finally\` (cleanup block), \`finalize()\` (deprecated GC hook — use \`AutoCloseable\` instead)
- **Try-with-Resources (Java 7+)**:
  \`\`\`java
  // [KEY IDEA] Automatically invokes close() on AutoCloseable even on exceptions:
  try ([hl]BufferedReader br = new BufferedReader[/hl](new FileReader("data.txt"))) {
    return br.readLine();
  } catch (IOException e) {
    e.printStackTrace();
  }
  \`\`\`
### Strings & Immutability
- **String Immutability**: Backed by \`byte[]\` array; thread-safe, secure, caches hashcode
- **String Constant Pool**: Located in Heap; reuses literals (\`"abc"\`)
- **\`StringBuilder\` vs \`StringBuffer\`**:
  | Feature | \`StringBuilder\` | \`StringBuffer\` |
  | :--- | :--- | :--- |
  | **Thread-Safety** | ❌ Not thread-safe (single thread) | ✅ Thread-safe (all synchronized methods) |
  | **Performance** | ⚡ High speed (no lock overhead) | 🐢 Slower (locking overhead) |
  | **Introduced** | Java 1.5 | Java 1.0 (legacy) |

## 2. Object-Oriented Programming (OOP) Deep Dive
### Encapsulation (Protecting Invariants)
- **Core Purpose**: Protecting **business invariants** and hiding internal implementation details
- **Why Public Fields are Dangerous**: If \`account.balance\` is public, external code can execute \`account.balance = -999999;\` bypassing all logic
- **Encapsulated Solution**: Private fields + controlled behavioral methods (\`deposit(amount)\` validates positive values)
- **Loose Coupling**: You can change internal representation (e.g. \`double\` to \`BigDecimal\`) without breaking any caller code
- **Access Modifiers**: \`private\` (class only), \`package-private\` (no modifier, package only), \`protected\` (package + subclasses), \`public\` (everywhere)
### Inheritance & Constructor Chaining
- **The 'Is-A' Relationship**: Use inheritance only when true taxonomy exists (\`Dog IS-AN Animal\`, \`ElectricCar IS-A Car\`)
- **Constructor Chaining (\`super()\`)**:
  - \`super()\` MUST be the first line in a subclass constructor
  - Why? Parent state in the Heap must be initialized before the child's specialized fields can be constructed
- **The Diamond Problem**:
  - If Class A has \`foo()\`, and Classes B and C both inherit and override \`foo()\`, which \`foo()\` does Class D inherit if \`D extends B, C\`?
  - Ambiguity! Java prevents this by allowing single class inheritance only
- **Favor Composition Over Inheritance ('Has-A')**:
  - Do NOT inherit just to borrow code; inherit only for polymorphic behavior
  - E.g. A \`Car HAS-AN Engine\` (composition), rather than \`Car EXTENDS Engine\`
### Polymorphism (Compile-Time vs Runtime)
- **Compile-Time Polymorphism (Method Overloading)**:
  \`\`\`java
  class Calculator {
    // Same name, distinct parameter signatures
    int add(int a, int b) {
      return a + b;
    }

    double add(double a, double b) {
      return a + b;
    }
  }
  \`\`\`
  - *Key Difference*: Resolved statically at compile-time based on variable reference types.
- **Runtime Polymorphism (Method Overriding)**:
  \`\`\`java
  class Animal {
    void makeSound() {
      System.out.println("Generic sound");
    }
  }

  class Dog extends Animal {
    @Override
    void makeSound() {
      System.out.println("Woof");
    }
  }

  Animal pet = new Dog();
  // [KEY IDEA] Resolved dynamically at runtime via JVM Virtual Method Table (vtable):
  pet.[hl]makeSound()[/hl]; // Prints "Woof" from Dog instance
  \`\`\`
  - *Key Difference*: Resolved dynamically at runtime by JVM consulting the object's Virtual Method Table (\`vtable\`).
### Abstraction (Abstract Class vs Interface)
- **Syntax Example**:
  \`\`\`java
  // Abstract Class = IDENTITY ('What an object IS')
  abstract class Vehicle {
    protected int speed;

    Vehicle(int speed) {
      this.speed = speed;
    }

    abstract void drive();
  }

  // Interface = CAPABILITY ('What an object CAN DO')
  interface Autonomous {
    int SENSOR_COUNT = 8;

    void navigate();

    default void selfPark() {
      System.out.println("Auto parking");
    }
  }
  \`\`\`
- **Abstract Class vs Interface**:
  | Dimension | \`Abstract Class\` | \`Interface\` |
  | :--- | :--- | :--- |
  | **Inheritance** | Single inheritance (\`extends 1\`) | Multiple implementation (\`implements N\`) |
  | **State / Fields** | Can hold instance fields & constructors | Only \`public static final\` constants |
  | **Mental Model** | Identity: What an object **IS** | Capability: What an object **CAN DO** |
  | **Method Types** | Abstract, concrete, final, static | Abstract, \`default\`, \`static\`, \`private\` (Java 9+) |

## 3. JVM Architecture & Memory Model
### JVM Runtime Memory Areas
- **Heap Memory (Shared)**:
  - Stores all object instances and arrays
  - Subdivided into Young Gen (Eden, S0, S1) and Old / Tenured Gen
- **Metaspace (Shared, Java 8+)**:
  - Stores class bytecode, constant pool, static variables in **native OS memory**
- **JVM Stack (Per-Thread)**:
  - Stack frames per method call (Local variables, Operand stack, Frame data)
- **PC Register**: Tracks current JVM instruction address per thread
- **Native Method Stack**: Manages C/C++ native method execution (JNI)
### Just-In-Time (JIT) Compiler
- Converts hot bytecode paths directly into native machine code (C1 client / C2 server compiler)
- Optimizations: Method inlining, loop unrolling, escape analysis, lock coarsening

## 4. Garbage Collection (GC)
### Generational Hypothesis & Phases
- Most objects die shortly after allocation (Young Gen)
- **Minor GC**: Collects Eden $\\rightarrow$ survivors copied between \`S0\` and \`S1\`
- **Promotion**: Objects surviving 15 rounds (\`-XX:MaxTenuringThreshold\`) move to Old Gen
- **Major / Full GC**: Cleans Old Gen and Metaspace; causes longer Stop-The-World (STW) pauses
### Modern GC Collectors
- **Parallel GC**: High-throughput batch processing
- **G1 GC (Garbage-First)**: Divides heap into equal-sized regions; prioritizes garbage-heavy regions to meet pause goals
- **ZGC & Shenandoah**: Ultra-low latency (<1ms pause times); runs reference marking and compaction **concurrently**

## 5. Concurrency & Multithreading
### Thread Creation & \`start()\` vs \`run()\`
- **\`Thread\` vs \`Runnable\` vs \`Callable\`**:
  - \`Thread\`: Subclassing wastes single-inheritance slot
  - \`Runnable\`: Functional interface (\`void run()\`), cannot return result or throw checked exception
  - \`Callable<V>\`: Returns a \`Future<V>\` result and can throw checked exceptions
- **Critical Trap (\`start()\` vs \`run()\`)**:
  - \`t.start()\` allocates a new call stack and schedules OS/JVM thread execution
  - \`t.run()\` executes synchronously on the **current** thread like an ordinary method call
### Thread Lifecycle States & \`sleep()\` vs \`wait()\`
- \`NEW\` $\\rightarrow$ \`RUNNABLE\` $\\rightarrow$ \`BLOCKED\` $\\rightarrow$ \`WAITING\` $\\rightarrow$ \`TIMED_WAITING\` $\\rightarrow$ \`TERMINATED\` (no separate \`RUNNING\` enum in \`Thread.State\`)
- **\`sleep()\` vs \`wait()\`**:
  | Dimension | \`Thread.sleep(ms)\` | \`Object.wait()\` |
  | :--- | :--- | :--- |
  | **Defined On** | \`Thread\` (static) | \`Object\` (instance) |
  | **Monitor Lock** | **Keeps** all held locks | **Releases** the object's monitor |
  | **Context** | Anywhere | Must be inside \`synchronized\` block (call in \`while\` loop for spurious wakeups) |
### \`synchronized\` & Lock Escalation
- Intrinsic monitor lock on object header (Mark Word)
- **Escalation Path**: Biased Lock $\\rightarrow$ Lightweight Lock (CAS spinlock) $\\rightarrow$ Heavyweight Lock (OS mutex)
### \`volatile\` vs Atomic
- **\`volatile\`**: Flushes reads/writes to main RAM (visibility + happens-before); does **NOT** make \`count++\` atomic
- **\`AtomicInteger\`**: Uses hardware-level CAS (Compare-And-Swap) for lock-free atomicity
- **Double-Checked Locking Singleton**:
  \`\`\`java
  public class SafeSingleton {
    // [KEY IDEA] volatile prevents CPU instruction reordering during object instantiation:
    private static [hl]volatile[/hl] SafeSingleton instance;

    private SafeSingleton() {}

    public static SafeSingleton getInstance() {
      if (instance == null) {
        synchronized (SafeSingleton.class) {
          if (instance == null) {
            instance = new SafeSingleton();
          }
        }
      }
      return instance;
    }
  }
  \`\`\`
### \`ExecutorService\` & \`CompletableFuture\`
- Prefer thread pools (\`Executors.newFixedThreadPool(n)\`) over raw \`new Thread()\` to bound thread creation and reuse workers
- Always call \`pool.shutdown()\` (or use \`try-with-resources\` in Java 19+) so non-daemon pool threads don't hang the JVM
- **\`CompletableFuture\`**: Composable async pipelines (\`supplyAsync\`, \`thenApply\`, \`thenCompose\`, \`allOf\`) without blocking \`.get()\`
### Java 21 Virtual Threads (Project Loom)
- Lightweight M:N user-mode threads managed by JVM
  \`\`\`java
  // [KEY IDEA] User-mode M:N threads: unmounts task without blocking OS kernel threads:
  try (var executor = [hl]Executors.newVirtualThreadPerTaskExecutor()[/hl]) {
    executor.submit(() -> fetchRemoteData());
  }
  \`\`\`
- Thousands of times lighter than 1:1 OS platform threads; ideal for high-throughput blocking I/O

## 6. Collections Framework (JCF)
### Hierarchy & Ordering Guarantees
- **Two Separate Roots**:
  - \`Iterable\` $\\rightarrow$ \`Collection\` $\\rightarrow$ \`List\` (\`ArrayList\`, \`LinkedList\`), \`Set\` (\`HashSet\`, \`LinkedHashSet\`, \`TreeSet\`), \`Queue\` / \`Deque\` (\`PriorityQueue\`, \`ArrayDeque\`)
  - \`Map\` (not a \`Collection\`) $\\rightarrow$ \`HashMap\`, \`LinkedHashMap\`, \`TreeMap\`, \`ConcurrentHashMap\`
- **Ordering Quick Map**:
  - \`HashSet\` / \`HashMap\`: $\\mathcal{O}(1)$ avg, no order, allows 1 \`null\` key (\`HashMap\`)
  - \`LinkedHashSet\` / \`LinkedHashMap\`: Maintains **insertion** (or access) order via doubly-linked buckets
  - \`TreeSet\` / \`TreeMap\`: Red-Black Tree, $\\mathcal{O}(\\log n)$, **sorted** keys (no \`null\` keys with natural ordering)
### \`ArrayList\` vs \`LinkedList\`
- **\`ArrayList\` vs \`LinkedList\`**:
  | Operation | \`ArrayList\` | \`LinkedList\` |
  | :--- | :--- | :--- |
  | **Underlying Data** | Dynamic resizing array | Doubly linked list nodes |
  | **Random Access \`get(i)\`** | $\\mathcal{O}(1)$ direct memory offset | $\\mathcal{O}(n)$ pointer traversal |
  | **Insert/Delete (Middle)** | $\\mathcal{O}(n)$ array copy/shift | $\\mathcal{O}(1)$ after node pointer reached ($\\mathcal{O}(n)$ to find) |
  | **Memory Overhead** | Low (contiguous array buffer) | High (node object + 2 pointer refs per entry) |
### Maps, Sets & Fail-Fast Iterators
- **\`HashMap\` Internals**:
  - Array of buckets (\`Node<K,V>[] table\`), default capacity 16, load factor 0.75
  - Index formula: \`(n - 1) & hash(key)\`
  - **Treeification**: Converts bucket linked list to **Red-Black Tree** when length $\\ge 8$ and capacity $\\ge 64$
- **\`ConcurrentHashMap\`**: Thread-safe with CAS + synchronized bucket-head locking; no global lock, disallows \`null\` keys/values
- **\`HashSet\`**: Backed internally by a \`HashMap\` (values stored as dummy Object)
- **Fail-Fast \`Iterator\`**: Modifying a collection directly during \`for-each\` throws \`ConcurrentModificationException\`; use \`Iterator.remove()\` or \`removeIf()\`
### \`Comparable\` vs \`Comparator\`
- **\`Comparable<T>\`**: Natural ordering inside the class (\`int compareTo(T o)\`)
- **\`Comparator<T>\`**: External/multiple sort strategies (\`Comparator.comparingInt(Student::marks).thenComparing(...)\`)
- **Overflow Trap**: Never write \`a.marks - b.marks\` — use \`Integer.compare(a.marks, b.marks)\`

## 7. Java 8+ & Modern Java Features
### Lambdas & Functional Interfaces
- **Functional Interface**: Annotated \`@FunctionalInterface\` with **exactly one abstract method** (may have \`default\`/\`static\` methods)
- **Core 4 (\`java.util.function\`)**:
  - \`Predicate<T>\` $\\rightarrow$ \`boolean test(T)\` (filtering)
  - \`Function<T, R>\` $\\rightarrow$ \`R apply(T)\` (mapping/transforming)
  - \`Consumer<T>\` $\\rightarrow$ \`void accept(T)\` (side effects, e.g. \`System.out::println\`)
  - \`Supplier<T>\` $\\rightarrow$ \`T get()\` (lazy factory/generation)
### Stream API & \`map()\` vs \`flatMap()\`
- **Lazy Pipeline**: Intermediate ops (\`filter\`, \`map\`, \`distinct\`, \`sorted\`) are **lazy**; nothing runs until a terminal op (\`collect\`, \`count\`, \`forEach\`, \`reduce\`) is invoked
  \`\`\`java
  List<Integer> res = nums.stream()
      .filter(n -> n % 2 == 0)
      .map(n -> n * n)
      // [KEY IDEA] Terminal operation triggers the lazy intermediate pipeline:
      .[hl]toList()[/hl]; // Java 16+ unmodifiable list
  \`\`\`
- **\`map()\` vs \`flatMap()\`**: \`map()\` transforms 1-to-1 (\`T\` $\\rightarrow$ \`R\`); \`flatMap()\` transforms 1-to-many (\`T\` $\\rightarrow$ \`Stream<R>\`) and flattens nested streams into one
### \`Optional<T>\` & \`java.time\`
- **\`Optional<T>\`**: Null-safe container (\`Optional.ofNullable(val)\`); avoid \`.get()\` without checking
- **\`orElse()\` vs \`orElseGet()\`**: \`orElse(computeDefault())\` evaluates eagerly **even when present**; \`orElseGet(() -> computeDefault())\` runs lazily only when empty
- **\`java.time\` (Immutable & Thread-Safe)**: Replace legacy \`Date\`/\`SimpleDateFormat\` with \`LocalDate\`, \`LocalTime\`, \`LocalDateTime\`, \`Instant\`, and \`DateTimeFormatter\`
### Modern Java (16–21) Essentials
- **\`record\` (Java 16+)**: Concise immutable data carrier (\`record User(String name, int age) {}\`) auto-generating constructor, getters, \`equals()\`, \`hashCode()\`, and \`toString()\`
- **\`sealed\` Classes (Java 17+)**: Restricts which subclasses can \`extend\`/\`implement\` a type (\`permits\`), enabling exhaustive \`switch\` pattern matching

## 8. ⚠️ Tricky MCQ Traps & Edge Cases
### 🚨 String Pool Trap
- **Trap**: \`String s1 = "abc"; String s2 = new String("abc"); (s1 == s2)\`
- **Correct**: Returns \`false\`! \`s1\` points to String Pool; \`s2\` points to new heap instance. Always use \`.equals()\`.
### 🚨 String Concatenation Order Trap
- **Trap**: \`System.out.println(10 + 20 + "Java");\` vs \`System.out.println("Java" + 10 + 20);\`
- **Correct**: Prints \`30Java\` first (left-to-right addition before String), and \`Java1020\` second (String concatenation cascades).
### 🚨 Pass-by-Value Reference Trap
- **Trap**: \`void swap(Dog a, Dog b)\` or \`void reset(List<Integer> list) { list = new ArrayList<>(); }\`
- **Correct**: Caller's variable is **unchanged**! Java copies the reference value; only mutating the object's state (\`list.add(1)\`) is visible outside.
### 🚨 \`static\` & \`private\` Method Overriding Trap
- **Trap**: Subclass defines a \`static\` method with the same signature as the parent (\`Animal a = new Dog(); a.staticMethod();\`)
- **Correct**: Calls \`Animal.staticMethod()\`! \`static\` methods are resolved at compile time via reference type (**method hiding**), and \`private\` methods are invisible to subclasses.
### 🚨 Autoboxing Null Pointer Trap
- **Trap**: \`Integer x = null; if (x == 0) ...\`
- **Correct**: Throws \`NullPointerException\`! Comparing with primitive invokes \`x.intValue()\`.
### 🚨 \`equals()\` and \`hashCode()\` Contract
- **Trap**: Overriding \`equals()\` without \`hashCode()\`
- **Correct**: Breaks \`HashMap\`/\`HashSet\` lookups! If \`a.equals(b)\` is true, \`a.hashCode() == b.hashCode()\` MUST be true.
### 🚨 Array Equality Trap
- **Trap**: \`int[] a = {1, 2}; int[] b = {1, 2}; a.equals(b)\`
- **Correct**: Returns \`false\`! Arrays do not override \`equals()\`; use \`Arrays.equals(a, b)\`.
### 🚨 \`Optional.orElse()\` Eager Trap
- **Trap**: \`opt.orElse(expensiveFallback())\` when \`opt\` is non-empty
- **Correct**: \`expensiveFallback()\` **still executes**! Use \`opt.orElseGet(() -> expensiveFallback())\` for lazy evaluation.

## 9. 🏆 Top 5 Must-Remember Rules
- **1. HashMap Treeification**: Linked list converts to Red-Black tree at depth 8 ($\\mathcal{O}(\\log n)$ worst-case)
- **2. volatile != atomic**: \`volatile\` guarantees visibility and instruction ordering, not atomicity
- **3. Overriding Rule**: Cannot reduce visibility (e.g., overriding \`public\` method with \`protected\` fails compilation)
- **4. Type Erasure**: Java generics are erased to \`Object\` or bounds at compile time; cannot do \`new T()\`
- **5. Virtual Threads**: Use Virtual Threads (\`Executors.newVirtualThreadPerTaskExecutor()\`) for I/O tasks in Java 21+
`;
