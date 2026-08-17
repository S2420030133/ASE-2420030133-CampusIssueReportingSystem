# Data Documentation - CIRRS

## Data Source Reference & Schema Specifications

This directory contains the documented data model, schema definitions, and mock test dataset references for the Campus Issue Reporting and Resolution System (CIRRS).

### Issue Schema (`issues` collection)

```json
{
  "issueId": "STRING (UUID / Auto-generated)",
  "title": "STRING",
  "category": "STRING (Wi-Fi | Electrical | Plumbing | Sanitation | Infrastructure | Transport)",
  "location": "STRING (e.g. Block A - Room 302)",
  "description": "STRING",
  "priority": "STRING (Low | Medium | High | Emergency)",
  "status": "STRING (Reported | Acknowledged | In Progress | Resolved)",
  "reportedBy": {
    "studentId": "STRING (2420030133)",
    "name": "STRING",
    "email": "STRING"
  },
  "assignedDepartment": "STRING (IT Services | Estate Maintenance | Transport)",
  "photoUrl": "STRING (URL)",
  "createdAt": "TIMESTAMP",
  "updatedAt": "TIMESTAMP",
  "resolutionNotes": "STRING"
}
```

### Institutional Data Security Statement (Norm 8)
No confidential user credentials, internal keys, or proprietary data are committed in this directory or repository. All test datasets utilize anonymized mock entries.
