// Auto-generated from subjects/python-prep.md - 100% Offline Zero-CORS safe
window.SYNAPSE_DATA = window.SYNAPSE_DATA || {};
window.SYNAPSE_DATA['python'] = `---
markmap:
  colorFreezeLevel: 2
  initialExpandLevel: 2
  maxWidth: 480
---

# 🐍 Python Learning Roadmap & Interview Prep

## 1. Python Architecture & Internals
### CPython & Bytecode
- **Characteristics**: High-level, **dynamically typed** (types checked at runtime), **strongly typed** (no silent incompatible coercion)
- **Compilation**: Source \`.py\` compiles to bytecode \`.pyc\` (stored in \`__pycache__\`)
- **PVM (Python Virtual Machine)**: Stack-based engine that evaluates bytecode instructions sequentially
- **Dynamic Typing**: Variable names are labels referencing objects on the heap
### Global Interpreter Lock (GIL)
- **What it is**: Mutex in CPython ensuring only **one thread executes Python bytecode at a time**
- **Why it exists**: Protects CPython's reference counting memory manager from race conditions
- **I/O vs CPU**:
  - Speeds up I/O-bound tasks (GIL released during network/disk wait)
  - Does **NOT** speed up CPU-bound tasks
- **Bypassing the GIL**: Use \`multiprocessing\`, C/C++/Rust extensions (NumPy), or Python 3.13+ free-threaded mode
### Memory Management & Garbage Collection
- **Reference Counting (Primary)**:
  - Every object tracks reference count (\`sys.getrefcount(obj)\`)
  - Deallocated immediately when count reaches \`0\`
- **Generational Cyclic GC (Secondary)**:
  - Detects unreachable reference cycles (e.g., \`A\` references \`B\` and \`B\` references \`A\`)
  - 3 generations (Gen 0, 1, 2) based on survival frequency
- **Small Integer & String Interning**:
  - Pre-allocates numbers \`-5\` to \`256\` as singletons
  - Automatically interns identifier-like strings for $\\mathcal{O}(1)$ pointer dict lookups

## 2. Core Syntax, Operators & Control Flow
### Core Types & \`bool\` as \`int\` Subclass
- **Primitive/Immutable**: \`int\`, \`float\`, \`complex\`, \`bool\`, \`str\`, \`tuple\`, \`NoneType\`
- **Interview Trap**: \`bool\` subclasses \`int\` (\`True == 1\`, \`False == 0\`)
  \`\`\`python
  # [KEY IDEA] bool is a subclass of int; arithmetic evaluates directly:
  isinstance(True, int)  # [hl]True[/hl]
  True + True            # [hl]2[/hl]
  False + 10             # [hl]10[/hl]
  \`\`\`
- **Input & Conversion**: \`input()\` always returns \`str\`; parse multiple ints via \`a, b = map(int, input().split())\`; \`int("3.5")\` raises \`ValueError\` (use \`float("3.5")\`)
### Operator Quirks (\`/\` vs \`//\`, \`**\`)
- **Division**: \`/\` always returns \`float\` (\`7 / 2 == 3.5\`); \`//\` is floor division rounding toward $-\\infty$, **not** zero (\`7 // 2 == 3\`, **\`-7 // 2 == -4\`**)
- **Exponentiation Associativity**: \`**\` binds **right-to-left** (\`2 ** 3 ** 2 == 2 ** 9 == 512\`, not \`64\`)
### Control Flow & \`loop-else\`
- **\`break\` / \`continue\` / \`pass\`**: \`break\` exits nearest loop; \`continue\` skips to next iteration; \`pass\` is a no-op placeholder
- **\`for\`/\`while\` with \`else\`**: \`else\` executes **only** if the loop finishes normally without hitting \`break\` (including 0 iterations)
  \`\`\`python
  for ch in s:
    if freq[ch] == 1:
      print(ch)
      [hl]break[/hl]
  [hl]else[/hl]:  # [KEY IDEA] Runs ONLY when loop completes without break
    print("Not found")
  \`\`\`

## 3. Strings & Slicing
### Indexing & Slicing (\`[start:stop:step]\`)
- Strings are **immutable** Unicode sequences (\`s[0] = "H"\` raises \`TypeError\`; build via \`"H" + s[1:]\`)
- \`stop\` is always excluded; negative \`step\` reverses direction:
  \`\`\`python
  s = "PYTHON"
  s[-1]     # 'N'
  s[1:4]    # 'YTH'
  s[::2]    # 'PTO'
  s[::-1]   # [hl]'NOHTYP'[/hl] (full reversal)
  \`\`\`
### Essential String Methods
- **Splitting & Joining**: \`s.strip()\`, \`"a,b".split(",")\`, \`"-".join(["a", "b"])\` (always prefer \`"".join()\` over \`+\` in loops to avoid $\\mathcal{O}(n^2)$ copying)
- **Search & Count**: \`find(x)\` returns \`-1\` if missing (\`index(x)\` raises \`ValueError\`); \`count(x)\` counts **non-overlapping** matches (\`"banana".count("ana") == 1\`)
- **Validation**: \`isdigit()\`, \`isalnum()\`, \`startswith()\`, \`endswith()\`

## 4. Core Collections & Mutability
### List vs Tuple vs Set vs Dict
- **Collection Comparison**:
  | Type | Ordered | Mutable | Duplicates | Indexing / Lookup | Primary Use Case |
  | :--- | :--- | :--- | :--- | :--- | :--- |
  | **\`list\`** | Yes | Yes | Allowed | Integer index $\\mathcal{O}(1)$ | Dynamic sequence |
  | **\`tuple\`** | Yes | No | Allowed | Integer index $\\mathcal{O}(1)$ | Fixed record, hashable key |
  | **\`set\`** | No | Yes | Unique only | Hash membership $\\mathcal{O}(1)$ | Deduplication, set math |
  | **\`dict\`** | Insertion (3.7+) | Yes | Unique keys | Key hash lookup $\\mathcal{O}(1)$ | Key-value mapping |
### List Operations & Traps
- **\`append(x)\` vs \`extend(iter)\`**: \`append([3, 4])\` adds 1 nested list; \`extend([3, 4])\` unpacks and appends elements individually
- **\`sort()\` vs \`sorted()\`**: \`arr.sort()\` mutates **in-place** and returns \`None\`; \`sorted(arr)\` returns a **new** sorted list (works on any iterable)
- **\`del\` vs \`remove(val)\` vs \`pop(idx)\`**: \`del a[i]\` deletes by index/slice; \`remove(x)\` deletes first matching value (\`ValueError\` if absent); \`pop(i)\` removes and returns element
### Tuples, Sets & Dictionaries Under the Hood
- **Tuple Traps**: Single-element tuple needs trailing comma: \`(5,)\` is \`tuple\`, \`(5)\` is \`int\`; a tuple containing a mutable list (\`t = ([1, 2], 3)\`) still allows \`t[0].append(4)\`
- **Set Math**: Union \`a | b\`, Intersection \`a & b\`, Difference \`a - b\`, Symmetric Difference \`a ^ b\`
- **Order-Preserving Deduplication**: \`list(dict.fromkeys(arr))\` deduplicates in $\\mathcal{O}(n)$ while keeping original order
- **Dictionaries**: Implemented as a **sparse hash table** with open addressing and pseudo-random probing; keys must be hashable (\`__hash__\` + \`__eq__\`); use \`d.get(k, default)\` or \`setdefault()\` to avoid \`KeyError\`
### Value Equality vs Memory Identity (\`==\` vs \`is\`)
- **Syntax Example**:
  \`\`\`python
  a = [1, 2, 3]
  b = [1, 2, 3]

  # [KEY IDEA] == checks content equivalence (__eq__); is checks memory pointer identity:
  val_eq = ([hl]a == b[/hl])  # True: identical elements
  id_eq = ([hl]a is b[/hl])   # False: distinct heap objects
  \`\`\`
- **\`==\` vs \`is\` Comparison**:
  | Operator | Evaluates | Mechanism | Typical Use Case |
  | :--- | :--- | :--- | :--- |
  | **\`==\` (Equality)** | Value equivalence | Invokes \`__eq__()\` magic method | Comparing content (\`[1, 2] == [1, 2]\` $\\rightarrow$ \`True\`) |
  | **\`is\` (Identity)** | Physical memory address | Checks \`id(a) == id(b)\` | Checking singletons (\`x is None\`, \`flag is True\`) |
### Mutable vs Immutable & Copy Semantics
- **Mutable vs Immutable Types**:
  | Category | Types | In-Place Mutation | Hashable as Dict Key? |
  | :--- | :--- | :--- | :--- |
  | **Immutable** | \`int\`, \`float\`, \`str\`, \`tuple\`, \`frozenset\`, \`bytes\` | ❌ Disallowed (creates new object) | ✅ Yes (\`__hash__\` implemented) |
  | **Mutable** | \`list\`, \`dict\`, \`set\`, \`bytearray\` | ✅ Allowed in-place | ❌ No (raises \`TypeError: unhashable\`) |
- **Copy Semantics (\`copy\` vs \`deepcopy\`)**:
  \`\`\`python
  import copy

  orig = [[1, 2], [3, 4]]

  # [KEY IDEA] Shallow copy shares nested references; deepcopy clones all levels recursively:
  shallow = [hl]copy.copy(orig)[/hl]      # Outer list cloned, inner lists shared
  deep = [hl]copy.deepcopy(orig)[/hl]    # Complete independent recursive clone
  \`\`\`
- **Assignment (\`b = a\`)**: Merely creates a new alias to the same heap object
### Built-in Time Complexities (Big-O)
- **Complexity Cheat Sheet**:
  | Operation | Typical Complexity | Notes |
  | :--- | :--- | :--- |
  | \`list[i]\` / \`list.append(x)\` | $\\mathcal{O}(1)$ | \`append\` is amortized $\\mathcal{O}(1)$ |
  | \`x in list\` / \`list.insert(0, x)\` | $\\mathcal{O}(n)$ | Linear scan / element shifting |
  | \`dict[k]\` / \`x in set\` | Average $\\mathcal{O}(1)$ | Worst-case $\\mathcal{O}(n)$ on hash collisions |
  | \`sorted(arr)\` / \`arr.sort()\` | $\\mathcal{O}(n \\log n)$ | Uses Timsort (stable, adaptive) |

## 5. Functions, Scope & Functional Tools
### Arguments, \`*args\` & \`**kwargs\`
- **Argument Order**: Positional $\\rightarrow$ \`*args\` (tuple) $\\rightarrow$ Keyword / Default $\\rightarrow$ \`**kwargs\` (dict)
- **Implicit Return**: Functions without an explicit \`return\` statement return \`None\`
- **No Traditional Overloading**: Redefining a function name overwrites the previous one; simulate overloading via default args, \`*args\`, or \`@functools.singledispatch\`
### Scope (\`global\` vs \`nonlocal\` & LEGB)
- **LEGB Lookup Order**: **L**ocal $\\rightarrow$ **E**nclosing $\\rightarrow$ **G**lobal $\\rightarrow$ **B**uilt-in
- **\`global\` vs \`nonlocal\`**: \`global x\` rebinds module-level \`x\`; \`nonlocal y\` rebinds \`y\` from an enclosing outer function
### \`lambda\`, \`map()\`, \`filter()\` & \`zip()\`
- **Syntax Example**:
  \`\`\`python
  pairs = [(1, 5), (3, 2), (2, 8)]
  pairs.sort(key=lambda x: x[1])  # Sort by 2nd element

  # [KEY IDEA] In Python 3, map/filter/zip return lazy iterators, not lists:
  evens = [hl]list[/hl](filter(lambda x: x % 2 == 0, [1, 2, 3, 4]))
  \`\`\`

## 6. Advanced Language Features
### Comprehensions vs Generator Expressions
- **Syntax Example**:
  \`\`\`python
  # [KEY IDEA] Comprehensions allocate full collection in RAM; generators stream 1 item on-demand (O(1) memory):
  squares_list = [[hl]x**2 for x in range(1_000_000)[/hl] if x % 2 == 0]
  squares_dict = {x: x**2 for x in range(5)}
  squares_set  = {x**2 for x in [1, 2, 2, 3]}
  squares_gen  = ([hl]x**2 for x in range(1_000_000)[/hl] if x % 2 == 0)
  \`\`\`
- **List Comprehension vs Generator**:
  | Dimension | List Comprehension \`[...]\` | Generator Expression \`(...)\` |
  | :--- | :--- | :--- |
  | **Evaluation** | Eager (computes and builds entire list in RAM) | Lazy (yields 1 element on-demand via \`next()\`) |
  | **Memory Usage** | $\\mathcal{O}(n)$ proportional to dataset | $\\mathcal{O}(1)$ constant memory overhead |
  | **Indexing & Re-use** | Supports random access & multiple iterations | Single-pass stream; consumed after 1 iteration |
### Iterators & Generators
- **Iterable**: Any object with \`__iter__()\` returning an iterator
- **Iterator**: Object with \`__iter__()\` and \`__next__()\`; raises \`StopIteration\` when exhausted
- **Generator Function**: Uses \`yield\` to suspend state and resume lazily across \`next()\` calls
### Decorators & Closures
- **Closure**: Inner function retaining variables from outer enclosing scope after outer returns
- **Decorator**: Higher-order function wrapping and extending another function
- **Syntax Example**:
  \`\`\`python
  import functools, time

  def timer(func):
    # [KEY IDEA] @wraps copies function metadata (__name__, __doc__) to prevent closure masking:
    @[hl]functools.wraps(func)[/hl]
    def wrapper(*args, **kwargs):
      t0 = time.time()
      res = func(*args, **kwargs)
      print(f"Elapsed: {time.time() - t0:.4f}s")
      return res
    return wrapper
  \`\`\`
### Context Managers (\`with\` statement)
- Manages setup and cleanup guaranteed even when exceptions occur
- **Syntax Example**:
  \`\`\`python
  class ManagedFile:
    def __init__(self, filename):
      self.filename = filename
      self.file = None

    # [KEY IDEA] __enter__ allocates resource; __exit__ guarantees cleanup even on uncaught errors:
    def [hl]__enter__[/hl](self):
      self.file = open(self.filename, 'r', encoding='utf-8')
      return self.file

    def [hl]__exit__[/hl](self, exc_type, exc_val, exc_tb):
      if self.file:
        [hl]self.file.close()[/hl]
  \`\`\`

## 7. Object-Oriented Programming (OOP)
### Instance vs Class vs Static Methods
- **Syntax Example**:
  \`\`\`python
  class Employee:
    company = "Google"

    def log_work(self, hours):       # Instance method: receives 'self'
      self.total_hours += hours

    @classmethod
    def set_company(cls, name):      # Class method: receives 'cls'
      cls.company = name

    @staticmethod
    def is_valid_email(email):       # Static method: namespace helper
      return "@" in email
  \`\`\`
- **Method Types Comparison**:
  | Method Type | Decorator | First Parameter | Access & State Scope |
  | :--- | :--- | :--- | :--- |
  | **Instance Method** | None (default) | \`self\` (current instance) | Reads & mutates instance state and class state |
  | **Class Method** | \`@classmethod\` | \`cls\` (current class) | Mutates class state; factory constructors |
  | **Static Method** | \`@staticmethod\` | None (normal args) | Isolated utility helper; no state access |
### \`__new__\` vs \`__init__\`
- **Syntax Example**:
  \`\`\`python
  class Singleton:
    _instance = None

    # [KEY IDEA] __new__ allocates the raw instance; __init__ initializes instance attributes:
    def [hl]__new__[/hl](cls, *args, **kwargs):
      if cls._instance is None:
        cls._instance = [hl]super().__new__(cls)[/hl]
      return cls._instance

    def __init__(self, name):
      self.name = name
  \`\`\`
### Encapsulation, Abstraction & Duck Typing
- **Access Conventions**: \`attr\` (public), \`_attr\` (protected convention), \`__attr\` (name-mangled to \`_ClassName__attr\`, not truly private)
- **Abstraction (\`abc\`)**: Inherit \`abc.ABC\` with \`@abstractmethod\`; subclasses cannot be instantiated until all abstract methods are implemented
- **Duck Typing**: Type suitability is determined by supported methods/behavior rather than explicit class inheritance
- **Inheritance & MRO**: \`super()\` delegates to parent via **C3 Linearization** (\`Class.mro()\` / \`Class.__mro__\`)
### Essential Dunder (Magic) Methods
- **Dunder Reference**:
  | Method | Purpose | Triggered By |
  | :--- | :--- | :--- |
  | \`__str__\` / \`__repr__\` | User-friendly vs developer debug string | \`str(obj)\` / \`repr(obj)\` |
  | \`__len__\` / \`__eq__\` | Length & value equality | \`len(obj)\` / \`a == b\` |
  | \`__add__\` / \`__call__\` | Operator \`+\` & callable instances | \`a + b\` / \`obj()\` |
  | \`__iter__\` / \`__next__\` | Iteration protocol | \`for x in obj\` / \`next(it)\` |

## 8. Exceptions, File I/O & Engineering Basics
### Exception Handling (\`try\` / \`except\` / \`else\` / \`finally\`)
- **Execution Rules**: \`try\` runs risky code $\\rightarrow$ \`except\` catches matching error $\\rightarrow$ \`else\` runs **only if no exception** $\\rightarrow$ \`finally\` **always** runs; use \`raise\` and \`class MyError(Exception): pass\` for custom errors
- **Common Built-in Exceptions**:
  | Exception | Typical Cause |
  | :--- | :--- |
  | \`ValueError\` / \`TypeError\` | Bad value (\`int("abc")\`) vs incompatible type (\`"a" + 1\`) |
  | \`IndexError\` / \`KeyError\` | Out-of-bounds sequence index vs missing dict key |
  | \`NameError\` / \`AttributeError\` | Undefined variable vs missing object attribute |
### File I/O, JSON & Standard Library
- **File Modes**: \`r\` (read), \`w\` (write/truncate), \`a\` (append), \`x\` (exclusive create), \`b\` (binary), \`+\` (read+write); always use \`with open(...)\`
- **JSON & Stdlib**: \`json.dumps(obj)\` / \`json.loads(text)\`; essential modules: \`collections\` (\`Counter\`, \`defaultdict\`, \`deque\`), \`itertools\`, \`re\`, \`pathlib\`, \`math\`
### Engineering Essentials
- **\`__name__ == "__main__"\`**: Runs block only when script is executed directly, not when imported as a module
- **Type Hints**: \`def add(a: int, b: int) -> int:\` improves IDE/static checks (\`mypy\`); **not enforced at runtime**
- **Tooling & Style**: \`PEP 8\` (formatting), \`venv\` + \`pip\` (isolated dependencies), \`pytest\` / \`unittest\` / \`assert\` (testing)

## 9. Concurrency Models
### \`threading\` vs \`multiprocessing\` vs \`asyncio\`
- **\`threading\`**: Preemptive OS threads; shared heap; restricted by GIL (Best for blocking I/O tasks)
- **\`multiprocessing\`**: Preemptive OS processes; separate memory & GILs (Best for CPU-bound parallelism)
- **\`asyncio\`**: Single-threaded cooperative multitasking via event loop (Massive concurrency for I/O sockets)

## 10. ⚠️ Tricky MCQ Traps & Top Rules
### 🚨 Mutable Default Argument Trap
- **Trap**: \`def add(val, lst=[]): lst.append(val); return lst\`
- **Why**: Default expression evaluated once at function definition; all calls without argument share the same list!
- **Fix**: Use \`lst=None\` and instantiate inside: \`if lst is None: lst = []\`
### 🚨 List Multiplication Pointer Trap
- **Trap**: \`a = [[0] * 3] * 2; a[0][0] = 99\` $\\rightarrow$ both rows change!
- **Why**: Outer multiplication copies references to the exact same inner list.
- **Fix**: Use list comprehension: \`a = [[0] * 3 for _ in range(2)]\`
### 🚨 Output-Based Quick Traps
- **\`bool('0')\` vs \`bool(0)\`**: \`bool('0')\` is **\`True\`** (non-empty string); \`bool(0)\`, \`bool([])\`, \`bool("")\`, \`bool(None)\` are **\`False\`**
- **\`None\` vs \`False\` vs \`0\`**: All falsy, but distinct objects (\`None is False\` $\\rightarrow$ \`False\`, \`0 == False\` $\\rightarrow$ \`True\`, \`0 is False\` $\\rightarrow$ \`False\`)
- **\`'5' * 2\` & \`a.sort()\`**: \`'5' * 2\` $\\rightarrow$ \`'55'\`; \`res = [3, 1, 2].sort()\` $\\rightarrow$ \`res\` is **\`None\`**
- **\`(5)\` vs \`(5,)\` & \`2 ** 3 ** 2\`**: \`type((5))\` is **\`int\`**, \`type((5,))\` is **\`tuple\`**; \`2 ** 3 ** 2 == 512\`
- **LEGB Scope Trap**: Assigning to a global variable inside a function without \`global\` raises \`UnboundLocalError\`
### 🏆 Top 5 Must-Remember Rules
- **1. Immutable Default Arguments**: Never use mutable objects (\`[]\`, \`{}\`) as default parameters
- **2. Generators for Streaming**: Use generator expressions \`(x for x in ...)\` over lists to avoid OOM memory crashes
- **3. GIL Workaround**: Use \`multiprocessing\` for CPU-bound computations; \`asyncio\`/\`threading\` for I/O sockets
- **4. \`is\` vs \`==\`**: Use \`is\` only for identity/singletons (\`None\`, \`True\`, \`False\`); use \`==\` for data values
- **5. MRO & \`loop-else\`**: MRO uses C3 linearization; \`for\`/\`while\` \`else\` runs only if no \`break\` occurred
`;
