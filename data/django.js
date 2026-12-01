// Auto-generated from subjects/django-prep.md - 100% Offline Zero-CORS safe
window.SYNAPSE_DATA = window.SYNAPSE_DATA || {};
window.SYNAPSE_DATA['django'] = `---
markmap:
  colorFreezeLevel: 2
  initialExpandLevel: 2
  maxWidth: 480
---

# 🎸 Django & DRF (Django REST Framework) Interview Prep

## 1. MVT Architecture & Request Lifecycle
### MVT vs MVC & WSGI vs ASGI
- **MVT (Model-View-Template)**:
  - **Model**: Data schema, validations, and SQL abstraction via Django ORM
  - **View**: Request handler / business controller (unlike MVC where View = UI!)
  - **Template**: Presentation layer (HTML + DTL, or replaced by JSON in DRF)
- **WSGI vs ASGI**:
  - **WSGI (\`gunicorn\`)**: Synchronous request-response gateway (1 request per worker thread)
  - **ASGI (\`uvicorn\` / \`daphne\`)**: Async-capable gateway supporting \`async def\` views, WebSockets (Django Channels), and HTTP/2
### Request-Response Lifecycle (Middleware Onion)
- **Flow**: \`WSGI/ASGI Handler\` $\\rightarrow$ **Middleware (\`request\` phase)** $\\rightarrow$ **URL Dispatcher (\`urls.py\`)** $\\rightarrow$ **View** $\\rightarrow$ **ORM / Response** $\\rightarrow$ **Middleware (\`response\` phase)**
- **Custom Middleware**: Executes globally on every request/response (logging, tenant resolution, timing, auth headers)

## 2. Django ORM & Query Optimization
### Lazy QuerySets & Evaluation
- **Lazy by Default**: Constructing \`User.objects.filter(is_active=True).order_by('-id')\` runs **0 SQL queries** until evaluated (\`for\` loop, \`list()\`, \`len()\`, slicing, \`bool()\`)
- **Existence & Count**:
  - Use **\`qs.exists()\`** (runs \`SELECT 1 ... LIMIT 1\`) instead of \`if qs:\` (fetches all rows into Python!)
  - Use **\`qs.count()\`** (runs \`SELECT COUNT(*)\`) instead of \`len(qs)\`
- **\`get()\` vs \`filter()\` & Field Lookups**:
  - \`get(id=1)\` returns a **single object** and raises \`DoesNotExist\` or \`MultipleObjectsReturned\`; \`filter(...)\` always returns a \`QuerySet\`
  - Common lookups: \`__exact\`, \`__icontains\`, \`__gt\` / \`__gte\`, \`__in\`, \`__isnull\`, \`__range\`
### Solving the N+1 Query Problem
- **Comparison**:
  | Method | SQL Strategy | Relationship Types |
  | :--- | :--- | :--- |
  | **\`select_related()\`** | Single SQL \`INNER/LEFT JOIN\` | **\`ForeignKey\`**, **\`OneToOneField\`** (single-valued) |
  | **\`prefetch_related()\`** | 2 separate queries + Python in-memory join | **\`ManyToManyField\`**, reverse \`ForeignKey\` (multi-valued) |
- **Custom \`Prefetch()\`**: Filter or slice prefetched relations without triggering N+1 queries
  \`\`\`python
  # [KEY IDEA] select_related joins FK in 1 query; prefetch_related batches M2M in 1 extra query:
  orders = Order.objects.[hl]select_related[/hl]("customer").[hl]prefetch_related[/hl]("items")
  \`\`\`
### \`Q()\`, \`F()\`, Annotations & Atomic Transactions
- **\`Q()\` Objects**: Compose complex \`OR\` (\`|\`), \`AND\` (\`&\`), and \`NOT\` (\`~\`) SQL predicates
- **\`F()\` Expressions**: Perform atomic DB-side column updates without loading values into Python (prevents lost-update race conditions!):
  \`\`\`python
  # [KEY IDEA] F() executes arithmetic directly inside SQL (UPDATE ... SET stock = stock - 1):
  Product.objects.filter(id=pid, stock__gte=1).update(stock=[hl]F("stock") - 1[/hl])
  \`\`\`
- **\`annotate()\` vs \`aggregate()\`**: \`annotate()\` adds a computed field **per row**; \`aggregate()\` collapses the QuerySet into a **single summary dict**
- **Performance & Locking**: \`only()\`/\`defer()\` (column projection), \`bulk_create()\`/\`bulk_update()\`, and \`with transaction.atomic():\` + \`select_for_update()\` (row-level \`FOR UPDATE\` lock)

## 3. Models, Migrations & Signals
### Models & Migrations
- **\`makemigrations\` vs \`migrate\`**: \`makemigrations\` generates Python migration diff files; \`migrate\` applies SQL DDL to the DB and records state in \`django_migrations\`
- **\`on_delete\` Options**: \`CASCADE\` (delete children), \`PROTECT\` (raise \`ProtectedError\`), \`SET_NULL\` (requires \`null=True\`), \`DO_NOTHING\`
- **Model Inheritance**: **Abstract Base Class** (\`class Meta: abstract = True\` — best for shared \`created_at\`/\`updated_at\` fields with no extra table) vs Multi-table vs Proxy models
- **Custom Managers**: Override \`get_queryset()\` (e.g., \`ActiveManager\` filtering \`is_deleted=False\`)
### Django Signals & \`on_commit()\`
- **Signals (\`post_save\`, \`pre_delete\`, \`m2m_changed\`)**: Decoupled event hooks
- **Best Practice**: Avoid hiding core business mutations in signals (hard to trace/debug); when firing async tasks (Celery/emails), always wrap in **\`transaction.on_commit()\`** so the task runs only after the DB transaction commits

## 4. Django REST Framework (DRF) Mastery
### Serializers & Validation
- **\`ModelSerializer\` vs \`Serializer\`**: \`ModelSerializer\` auto-generates fields/validators from a Django Model; use \`SerializerMethodField\` for computed read-only fields
- **Serializer Lifecycle & \`PUT\` vs \`PATCH\`**:
  - \`Serializer(data=request.data)\` $\\rightarrow$ \`is_valid(raise_exception=True)\` $\\rightarrow$ \`validated_data\` $\\rightarrow$ \`save()\`
  - Pass **\`partial=True\`** for \`PATCH\` (partial updates) vs full replacement on \`PUT\`
- **\`request.data\` vs \`request.POST\` & \`Response\` vs \`JsonResponse\`**:
  - \`request.data\` parses JSON/multipart/form-data via DRF parsers (\`request.POST\` handles form-data only); DRF \`Response\` auto-negotiates renderers
- **Validation Order**: Field-level \`validate_<field>(self, value)\` $\\rightarrow$ Object-level \`validate(self, attrs)\` $\\rightarrow$ \`create()\` / \`update()\`
- **Nested Writes**: Override \`create()\` / \`update()\` explicitly when handling writable nested serializers
### Views Hierarchy & Routers
- **\`@api_view\` (FBV)** $\\rightarrow$ **\`APIView\`** (HTTP verb methods: \`get\`, \`post\`) $\\rightarrow$ **\`GenericAPIView\` + Mixins** (\`ListModelMixin\`, \`CreateModelMixin\`) $\\rightarrow$ **\`ModelViewSet\`** (full CRUD)
- **Routers & \`@action\`**: \`DefaultRouter\` auto-generates REST URLs; use **\`@action(detail=True, methods=["post"])\`** for custom ViewSet endpoints (e.g., \`/orders/{id}/cancel/\`)
### Authentication, Permissions, Filtering & Pagination
- **Authentication (Who are you?)**: \`SessionAuthentication\` (CSRF-checked), \`TokenAuthentication\`, **\`SimpleJWT\`** (stateless Bearer JWT)
- **Permissions (Are you allowed?)**: \`IsAuthenticated\`, \`IsAdminUser\`, custom **\`BasePermission\`**:
  - \`has_permission(request, view)\` (runs on every request)
  - \`has_object_permission(request, view, obj)\` (runs only on detail/object retrieval)
- **Filtering, Searching & Ordering**: Configure \`DjangoFilterBackend\`, \`SearchFilter\`, and \`OrderingFilter\` (always explicitly whitelist \`ordering_fields\`!)
- **Pagination & Throttling**: \`PageNumberPagination\` (simple, slow at high \`OFFSET\`) vs **\`CursorPagination\`** (keyset-based, fast at scale); \`AnonRateThrottle\` / \`UserRateThrottle\`

## 5. Security, Caching & Background Tasks
### Built-in Django Security
- **CSRF**: \`CsrfViewMiddleware\` + \`{% csrf_token %}\` (note: DRF \`SessionAuthentication\` enforces CSRF; JWT Bearer headers bypass CSRF)
- **XSS & SQL Injection**: DTL auto-escapes HTML variables; ORM parameterizes all queries (never format raw SQL strings into \`.raw()\`!)
- **Deployment Hardening**: \`DEBUG = False\`, strict \`ALLOWED_HOSTS\`, \`SECRET_KEY\` in env, \`SECURE_SSL_REDIRECT\`, \`python manage.py check --deploy\`
- **401 vs 403 Status Trap**: \`401 Unauthorized\` = unauthenticated (missing/invalid token); \`403 Forbidden\` = authenticated, but lacks permission
### Caching, Static/Media, Testing & Celery
- **Caching (\`django-redis\`)**: \`@cache_page(60 * 15)\` for view caching; \`cache.get()\` / \`cache.set()\` for low-level caching
- **Static vs Media Files**: Static = app CSS/JS gathered by \`collectstatic\`; Media = user uploads stored in S3/CDN (not touched by \`collectstatic\`)
- **Testing**: Django \`Client\` (HTML/template tests) vs DRF **\`APIClient\`** (\`force_authenticate()\` for fast API tests)
- **Celery + Redis/RabbitMQ**: Offloads slow I/O (emails, PDFs, webhooks, ML inference) out of the HTTP request-response cycle
### Django vs Flask vs FastAPI
- **Framework Comparison**:
  | Feature | Django + DRF | Flask | FastAPI |
  | :--- | :--- | :--- | :--- |
  | **Philosophy** | Batteries-included (ORM, Admin, Auth) | Minimal microframework | Async-first typed APIs (Pydantic) |
  | **Best Fit** | Full-featured apps, admin-heavy backends | Small services, custom stacks | High-concurrency async microservices |

## 6. ⚠️ Tricky Django & DRF Traps & Edge Cases
### 🚨 Lost-Update Race Condition Trap
- **Trap**: \`p = Product.objects.get(id=1); p.stock -= 1; p.save()\` under concurrent requests
- **Correct**: **Loses updates!** Two workers read \`stock=10\` and both write \`9\`. Always use **\`F("stock") - 1\`** or \`transaction.atomic()\` + \`select_for_update()\`.
### 🚨 \`null=True\` on \`CharField\` / \`TextField\` Trap
- **Trap**: Defining \`bio = models.CharField(max_length=200, null=True, blank=True)\`
- **Correct**: Creates **two different "empty" states** (\`""\` and \`NULL\`)! Django convention: use \`blank=True, default=""\` for string fields (only use \`null=True\` on non-strings or \`unique=True\` nullable fields).
### 🚨 \`has_object_permission()\` in \`APIView\` Trap
- **Trap**: Adding a custom \`IsOwner(BasePermission)\` with \`has_object_permission\` to a plain **\`APIView\`**
- **Correct**: **Never executes!** Plain \`APIView\` does not call \`has_object_permission\` automatically — only \`GenericAPIView\` / \`ViewSet\` (\`get_object()\`) does, or you must call \`self.check_object_permissions(request, obj)\` manually.
### 🚨 \`post_save\` Signal + Celery Race Trap
- **Trap**: Calling \`send_welcome_email.delay(instance.id)\` directly inside a \`post_save\` signal inside \`transaction.atomic()\`
- **Correct**: The Celery worker may pick up the task **before** the DB transaction commits and raise \`DoesNotExist\`! Always wrap in \`transaction.on_commit(lambda: ...)\`.

## 7. 🏆 Top 5 Must-Remember Rules
- **1. Kill N+1 Queries**: \`select_related()\` for \`FK\`/\`OneToOne\`, \`prefetch_related()\` for \`M2M\`/reverse \`FK\`
- **2. Avoid Evaluation Until Needed**: Use \`.exists()\` and \`.count()\`, never \`bool(qs)\` or \`len(qs)\`
- **3. Atomic DB Math with \`F()\`**: Never read-modify-save counters in Python under concurrency
- **4. Defer Side Effects with \`on_commit()\`**: Never trigger Celery/webhooks before the DB transaction commits
- **5. Use \`CursorPagination\` for Feeds**: Avoid \`PageNumberPagination\` (\`OFFSET\`) on large growing tables
`;
