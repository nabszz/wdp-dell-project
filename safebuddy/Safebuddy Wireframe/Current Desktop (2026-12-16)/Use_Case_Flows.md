# SafeBuddy — Use case ownership and routes

The user journeys share a Home entry point and persistent desktop app navigation.

```mermaid
flowchart TD
  A[Public website] --> B[Sign in or get started]
  B --> C[Language and guide]
  C --> D[Home]
  D --> E[UC-01 Settings]
  E --> F[Accessibility & Support]
  F --> G[Preview changes]
  G --> H[Save settings]
  F --> I[Reset confirmation]
  D --> J[UC-03 Pause & Check]
  J --> K[Number / Message / Link]
  K --> L[Risk result]
  L --> M[Safety checklist]
  M --> N[Next steps]
  N --> O[UC-02 Ask for help]
  D --> P[UC-04 Money Mule]
  D --> Q[UC-05 Cat Ranger]
  D --> R[Shared learning and quiz]
```

**UC-01 Scott:** personalisation and accessibility; does not own the unknown-caller check.

**UC-02 Praga:** trusted supporters and help requests.

**UC-03 Kellie:** combines the former unknown-caller journey with message/link checks inside one Pause & Check use case.

**UC-04 Nabila:** money mule and OTP-account safety.

**UC-05 Yu Heng:** Cat Ranger guidance.

**Shared:** the website, onboarding, dashboard and learning modules. Full screen inventory: [Screen_Index.csv](Screen_Index.csv).
