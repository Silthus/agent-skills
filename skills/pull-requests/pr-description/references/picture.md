# Picture

Add a picture when words explain the mechanism badly. Show only the modules, calls and
states a reader needs, open and not in a collapsed block. A UI change always shows its
changed states.

| Kind of change | The picture |
| --- | --- |
| Calls over time, such as a retry, a queue, or a request across services | A Mermaid `sequenceDiagram` |
| Branches, such as a rule that sends work one of several ways | A Mermaid `flowchart` |
| State, such as a status a record moves through | A Mermaid `stateDiagram-v2` |
| Waits, such as a rollout order or a delay before a step | A Mermaid `timeline` |
| A new or changed module path, such as a new seam between modules | A Mermaid `flowchart LR`, each edge labeled with its seam |
| UI | One screenshot per changed state, each under a one-line label, or the walk video; capture them as [UI evidence](ui-evidence.md) says |

The mechanism picks the form, not the size of the change. Draw the new
behavior, and color what is new or changed:

```mermaid
stateDiagram-v2
    direction LR
    state "Active" as A
    state "Paused, owner emailed" as P
    state "Active, owner warned" as W
    [*] --> A
    A --> P: over the limit, any bulk step
    A --> W: over the limit, every step one-to-one
    P --> A: owner resumes
```

```mermaid
flowchart LR
    A[invite form] -- POST /invites --> B[invite API]
    B -- InviteSender.send --> C[email dispatcher]
    classDef new fill:#d1fae5,stroke:#059669,color:#064e3b
    classDef changed fill:#fef3c7,stroke:#d97706,color:#78350f
    class C new
    class B changed
```

A before and after table hides the mechanism; draw the new behavior instead.
For a mechanism no diagram explains, such as how an algorithm decides, use
short pseudocode.

A repository's own rule on diagrams wins.
