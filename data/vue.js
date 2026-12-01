// Auto-generated from subjects/vue-prep.md - 100% Offline Zero-CORS safe
window.SYNAPSE_DATA = window.SYNAPSE_DATA || {};
window.SYNAPSE_DATA['vue'] = `---
markmap:
  colorFreezeLevel: 2
  initialExpandLevel: 2
  maxWidth: 480
---

# 💚 Vue.js 3 Framework & Reactivity Interview Prep

## 1. Vue 3 Reactivity System (Core Internals)
### Vue 2 (\`Object.defineProperty\`) vs Vue 3 (\`ES6 Proxy\`)
- **Vue 2 Limitation**: Mutated existing object properties with getters/setters; could **not** detect adding/deleting keys (\`Vue.set\` needed) or direct array index assignment (\`arr[0] = x\`)
- **Vue 3 (\`Proxy\`)**: Wraps the entire object, intercepting property reads (\`get\`), writes (\`set\`), \`deleteProperty\`, \`in\`, and \`Map\`/\`Set\` natively
### \`ref()\` vs \`reactive()\` vs \`shallowRef()\`
- **Comparison**:
  | API | Accepts | JS Access | Reassignment Safe? |
  | :--- | :--- | :--- | :--- |
  | **\`ref(val)\`** | Primitives & Objects | \`.value\` (auto-unwrapped in \`<template>\`) | ✅ Yes (\`state.value = newObj\`) |
  | **\`reactive(obj)\`** | Objects / Arrays / Collections | Direct property access | ❌ Replacing reference breaks tracking |
  | **\`shallowRef(val)\`** | Large Objects / 3rd-party instances | Only \`.value\` swap triggers updates | ✅ Great for big immutable datasets |
- **Destructuring Rule**: Destructuring \`const { count } = reactiveObj\` drops reactivity — always wrap with **\`toRefs(reactiveObj)\`**
### Fine-Grained Dependency Tracking
- **\`track()\` & \`trigger()\`**:
  - On \`get\`: \`track()\` records the active effect into a \`WeakMap<target, Map<key, Set<effect>>>\`
  - On \`set\`: \`trigger()\` notifies only the exact effects depending on that changed key (no whole-component tree re-render!)

## 2. Composition API & \`<script setup>\`
### Options API vs Composition API & Composables
- **Composables (\`useFetch\`, \`useDebounce\`)**: Plain functions encapsulating stateful reactive logic — replace Vue 2 **Mixins** (eliminating naming collisions, unclear property sources, and weak TypeScript inference)
- **\`<script setup>\`**: Compile-time syntactic sugar with zero wrapper boilerplate, better minification, and direct top-level bindings to \`<template>\`
### \`computed()\` vs \`watch()\` vs \`watchEffect()\`
- **\`computed()\`**: Lazy, **cached** derived state; re-evaluates only when reactive dependencies change (must be pure, no side effects)
- **\`watch(source, cb)\`**: Lazy by default; gives \`(newVal, oldVal)\`, supports \`{ immediate: true, deep: true, once: true }\`
- **\`watchEffect(cb)\`**: Runs **immediately**, auto-tracks every reactive \`.value\` read synchronously, supports \`onCleanup\` to cancel stale async requests:
  \`\`\`ts
  // [KEY IDEA] onCleanup aborts stale in-flight fetches before the next reactive re-run:
  [hl]watchEffect[/hl]((onCleanup) => {
    const controller = new AbortController();
    fetch(\`/api/users/\${userId.value}\`, { signal: controller.signal });
    [hl]onCleanup[/hl](() => controller.abort());
  });
  \`\`\`
### Lifecycle Hooks (Vue 3)
- \`setup()\` (replaces \`beforeCreate\` & \`created\`) $\\rightarrow$ \`onBeforeMount\` $\\rightarrow$ **\`onMounted\`** (DOM ready) $\\rightarrow$ \`onBeforeUpdate\` $\\rightarrow$ \`onUpdated\` $\\rightarrow$ \`onBeforeUnmount\` $\\rightarrow$ **\`onUnmounted\`** (cleanup timers/listeners)

## 3. Templates, Directives & Component Communication
### Directives & Rendering Rules
- **\`v-if\` vs \`v-show\`**:
  - \`v-if\`: True conditional DOM mount/unmount (lazy initial cost, higher toggle cost)
  - \`v-show\`: Always renders DOM, toggles CSS \`display: none\` (cheaper for frequent toggles)
- **\`v-for\` & \`:key\`**: Always bind a unique stable \`:key\` (never array \`index\` on reorderable/deletable lists)
- **\`v-model\` Modifiers**: \`.trim\` (strip whitespace), \`.number\` (cast numeric), \`.lazy\` (sync on \`change\` instead of \`input\`)
- **\`v-html\` Security**: Renders raw HTML — never pass untrusted user input without sanitization (**XSS risk**)
- **Custom Directives**: Encapsulate low-level DOM logic (\`const vFocus = { mounted: (el) => el.focus() }\` $\\rightarrow$ \`<input v-focus />\`)
### Props, Emits, Template Refs & Slots
- **\`defineProps\` & \`defineEmits\`**: Compile-time macros with TypeScript generics (\`defineProps<{ title: string }>()\`)
- **Template Refs (\`ref\` / \`useTemplateRef\`)**: Access DOM nodes or child instances after \`onMounted\`; \`<script setup>\` children are **closed by default** unless explicitly exposed via **\`defineExpose()\`**
- **Two-Way Binding (\`defineModel()\` in Vue 3.4+)**: Replaces manual \`modelValue\` prop + \`update:modelValue\` emit boilerplate:
  \`\`\`ts
  // [KEY IDEA] defineModel() creates a writable ref synced with parent v-model:
  const model = [hl]defineModel<string>[/hl]({ required: true });
  \`\`\`
- **\`provide\` / \`inject\`**: Dependency injection down deep component trees without prop drilling (pass \`readonly(state)\` to protect invariants)
- **Slots**: Default \`<slot />\`, Named \`<template #header>\`, and **Scoped Slots** (\`<slot :item="row" />\`) exposing child state to parent templates

## 4. Compiler Optimizations, VDOM & Performance
### Patch Flags & Static Hoisting
- **Static Hoisting**: Compiler lifts static HTML nodes outside \`render()\` so they are created once and reused across updates
- **Patch Flags**: Compiler attaches bitmask hints (\`1 /* TEXT */\`, \`2 /* CLASS */\`, \`8 /* PROPS */\`) to dynamic VNodes, letting the runtime diff **only** dynamic attributes instead of full tree traversal
### \`nextTick()\` & Built-In Performance Components
- **\`await nextTick()\`**: Waits for Vue's batched asynchronous DOM update microtask queue to flush after mutating reactive state
- **\`<KeepAlive>\` & \`<component :is="...">\`**: Dynamic components switch views at runtime; \`<KeepAlive>\` caches inactive instances in memory (fires \`onActivated\` / \`onDeactivated\`)
- **\`defineAsyncComponent()\`**: Lazy-loads heavy components on demand via dynamic \`import()\`
- **\`v-once\` & \`v-memo\`**: \`v-once\` renders static content once; \`v-memo="[item.id, item.selected]"\` skips VNode subtree diffing unless listed dependencies change
- **\`<Teleport to="body">\`** (renders modals/tooltips outside parent DOM) & **\`<Suspense>\`** (coordinates async \`setup()\` fallback UI)
- **SSR, Hydration & Nuxt**: Server-Side Rendering sends pre-rendered HTML for SEO & faster First Contentful Paint (FCP), then **hydrates** interactive JS listeners on the client (**Nuxt** is Vue's full-stack SSR/SSG framework)

## 5. Pinia State Management
### Pinia vs Vuex
- **No Mutations**: Pinia removes Vuex's verbose \`mutations\` boilerplate — only **\`state\`**, **\`getters\`** (computed), and **\`actions\`** (sync & async)
- **Modular & Type-Safe**: Multiple flat stores (\`useAuthStore()\`, \`useCartStore()\`) with full TypeScript inference and automatic code-splitting
### \`storeToRefs()\` Pattern
- Destructuring \`const { count, double } = store\` breaks reactivity; use **\`storeToRefs(store)\`** for state/getters while destructuring actions directly:
  \`\`\`ts
  const cart = useCartStore();
  // [KEY IDEA] storeToRefs preserves reactivity for state/getters; actions are plain functions:
  const { items, totalPrice } = [hl]storeToRefs(cart)[/hl];
  const { addItem } = cart;
  \`\`\`

## 6. Vue Router & Navigation Guards
### History Modes, Dynamic Routes & \`useRouter\` vs \`useRoute\`
- **\`createWebHistory()\`**: Clean HTML5 History API URLs (\`/users/:id\`, requires server SPA fallback to \`index.html\`) vs \`createWebHashHistory()\` (\`/#/users/:id\`)
- **\`useRouter()\` vs \`useRoute()\`**:
  - \`useRouter()\`: Controls navigation (\`router.push('/home')\`, \`router.back()\`)
  - \`useRoute()\`: Reads current reactive route state (\`route.params.id\`, \`route.query\`)
- **Code Splitting**: \`component: () => import('@/views/AdminView.vue')\`
### Navigation Guards Flow
- **Global**: \`router.beforeEach((to, from) => ...)\` (auth checks; return \`false\` or redirect route object)
- **Per-Route**: \`beforeEnter\` on route config
- **Component**: \`onBeforeRouteLeave\` (warn users about unsaved form changes)

## 7. Vue 3 vs React (Interview Comparison)
### Mental Model & Reactivity
- **Comparison**:
  | Dimension | Vue 3 | React |
  | :--- | :--- | :--- |
  | **Reactivity** | Mutable ES6 \`Proxy\` (auto-tracks exact deps) | Immutable state (\`useState\`) + explicit re-renders |
  | **Optimization** | Automatic fine-grained + compiler Patch Flags | Manual (\`React.memo\`, \`useMemo\`, \`useCallback\`) |
  | **Authoring** | SFC (\`.vue\`: \`<template>\`, \`<script setup>\`, \`<style scoped>\`) | JSX (everything is JavaScript/TypeScript) |

## 8. ⚠️ Tricky Vue 3 Traps & Edge Cases
### 🚨 \`v-if\` + \`v-for\` Precedence Trap
- **Trap**: Putting \`v-for="user in users"\` and \`v-if="user.active"\` on the **same element**
- **Correct**: In **Vue 3**, \`v-if\` has **higher** priority than \`v-for\` (opposite of Vue 2!), so \`user\` is \`undefined\` when \`v-if\` evaluates! Filter with a \`computed()\` list or wrap \`v-for\` on \`<template>\`.
### 🚨 Destructuring \`reactive()\` Trap
- **Trap**: \`const state = reactive({ count: 0 }); const { count } = state; count++;\`
- **Correct**: \`count\` becomes a plain disconnected primitive number and **will not update the UI**! Use \`toRefs(state)\` or \`ref()\`.
### 🚨 \`watch()\` Deep & Getter Trap
- **Trap**: \`watch(user.profile, cb)\` vs \`watch(() => user.profile, cb)\`
- **Correct**: Watching a \`reactive\` object directly enables \`{ deep: true }\` automatically; watching a **getter function** \`() => user.profile\` only fires on reference replacement unless you pass \`{ deep: true }\`.
### 🚨 Mutating Props Directly
- **Trap**: Writing \`props.title = 'New'\` inside a child component
- **Correct**: Triggers a runtime warning and breaks one-way data flow! Emit an event (\`emit('update:title', 'New')\`) or use \`defineModel()\`.
### 🚨 \`<script setup>\` \`defineExpose()\` Trap
- **Trap**: Accessing \`childRef.value.resetForm()\` from a parent component when the child uses \`<script setup>\`
- **Correct**: Returns **\`undefined\`**! Components using \`<script setup>\` are **closed by default** — the child must explicitly call \`defineExpose({ resetForm })\`.
### 🚨 \`v-html\` XSS Trap
- **Trap**: Rendering user-submitted rich text or comments via \`<div v-html="comment" />\`
- **Correct**: Executes injected \`<script>\` / event handlers (**XSS**)! Sanitize first (e.g., DOMPurify) or use \`{{ comment }}\` text interpolation.

## 9. 🏆 Top 5 Must-Remember Rules
- **1. Proxy Reactivity**: Vue 3 tracks dependencies via \`ES6 Proxy\` (\`track\`/\`trigger\`); use \`toRefs()\` / \`storeToRefs()\` when destructuring
- **2. Prefer \`computed\` Over \`watch\`**: Use \`computed\` for derived values (cached & declarative) and \`watch\` only for async/DOM side effects
- **3. Never Mix \`v-if\` and \`v-for\`**: Pre-filter with \`computed\` instead of putting both on the same tag
- **4. Use \`nextTick()\` After State Changes**: DOM updates are batched asynchronously in a microtask queue
- **5. Compiler Does the Heavy Lifting**: Static hoisting + Patch Flags give Vue 3 near-surgical DOM updates out of the box
`;
