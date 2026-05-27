# Technical Architecture Guide - FUTech Diagnostics

This document outlines the state management, data flow, and code conventions proposed to support scale-up of the Injection Moulding Troubleshooting application.

---

## 1. State Management Strategy

To maintain scalability from a simple wizard to an AI-assisted multi-station dashboard, we define a multi-tiered state management model:

```mermaid
graph TD
    A[Component Local State] -->|React.useState / React.useReducer| B(UI Specific States)
    C[Page / Module Context] -->|React.useContext| D(Section Interoperability)
    E[Global State Manager] -->|Zustand / Redux Toolkit| F(Cross-Cutting State e.g. Auth, Telemetry)
    G[Server Cache Layer] -->|React Query / RTK Query| H(API sync & Cache invalidation)
```

### A. Local State (Component-Level)
* **Usage**: UI-only toggles, input values during editing, local accordion states, loading indicators.
* **Technology**: Standard `useState` or `useReducer` for complex form states.
* **Rule**: Keep state as close to the DOM node as possible.

### B. Shared / Module State (Module-Level Context)
* **Usage**: Active diagnostic session wizard sequence, filtering/search parameters within the Landing Page or Dashboard modules.
* **Technology**: React Context (`React.createContext`) isolated *inside* the module folder (e.g. `src/modules/landing/context/` or `src/modules/troubleshoot/context/`).
* **Rule**: Keeps modules self-contained. Avoids polluting global states with wizard node indexes.

### C. Future Global State (App-Level)
* **Usage**: Authentication details, user profile, global system preferences (theme, language), and live socket telemetry streams.
* **Technology**: **Zustand** is recommended for its zero-boilerplate, micro-store architecture, and out-of-the-box support for React 19 concurrent features.

### D. Future API Caching & Data Fetching
* **Usage**: HTTP REST endpoints, PLC telemetry feeds, diagnostic checklists updates.
* **Technology**: **TanStack Query (React Query)** or **RTK Query**. 
* **Benefits**: Handles automatic refetching, background updates, caching/stale-while-revalidate out of the box, drastically reducing custom boilerplate `useEffect` hooks.

### E. Future AI Search State
* **Usage**: Vector search matches, query embeddings cache, active AI conversational agent history.
* **Technology**: Zustand store paired with session storage persistence to preserve conversation context when navigating between shop floor logs and the AI search tab.

---

## 2. Data Flow Architecture

The diagnostic engine relies on structured JSON schemas representing decision trees. To maintain predictability, data flows unidirectionally:

```mermaid
sequenceDiagram
    participant User as Shop Operator
    participant UI as Dumb Presentational component
    participant Hook as Business Logic Hook (useTroubleshoot)
    participant State as Context Store / Zustand
    participant API as Diagnostic API / Local JSON

    User->>UI: Clicks "Yes / Pass"
    UI->>Hook: handleNextNode(answer: 'YES')
    Hook->>State: updateActiveNode(nextNodeId)
    State->>API: Fetch Node Details (if cached, resolved instantly)
    API-->>State: Return Next Node Metadata
    State-->>UI: Re-render with new Heading & Options
```

### A. Troubleshooting & Machine JSON Schema
All diagnostic data is structured in normalized JSON databases. For example, in `src/data/diagnostic-tree.json`:
```json
{
  "nodes": {
    "nozzle-temp-01": {
      "id": "nozzle-temp-01",
      "question": "Is the actual nozzle temperature matching the setpoint (±5°C)?",
      "hint": "Check the PLC screen or run a contact thermocouple test.",
      "telemetryKey": "imm.nozzle_temp",
      "yesRoute": "check-gate-valve-02",
      "noRoute": "adjust-nozzle-heaters"
    }
  }
}
```

### B. AI Embeddings & Vector Queries
* Natural language queries are posted to `/api/v1/search/predict`.
* The server maps the query to embeddings, executes a cosine similarity search against index nodes, and returns a ranked list of diagnostic pathways.
* The frontend consumes this list as standard read-only components, allowing the user to deep-link directly into the middle of any diagnostic run.

---

## 3. Modular Code & Directory Standards

* **Path Aliasing**: Always import from the absolute `@/*` mappings:
  * `@/shared/*` - Reusable UI, hooks, utilities.
  * `@/modules/*` - Feature-isolated sections and layouts.
  * `@/layouts/*` - Frame wrappers.
  * `@/routes/*` - Path mappings.
* **Component Design**: UI components in `shared/components` must remain purely presentation ("dumb"). They receive data via props, emit interactions via callback functions, and contain zero API logic.
