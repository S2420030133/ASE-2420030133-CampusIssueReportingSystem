# Architectural Documentation - CIRRS

## System Architecture

The Campus Issue Reporting and Resolution System (CIRRS) is designed as a role-based, multi-tier web application.

```
+-----------------------------------------------------------------------+
|                             USER TIERS                                |
|  +-------------------------------+   +-----------------------------+  |
|  |   Student / Staff Interface   |   |   Admin / Department Console|  |
|  +---------------+---------------+   +--------------+--------------+  |
+------------------|----------------------------------|-----------------+
                   |                                  |
                   v                                  v
+-----------------------------------------------------------------------+
|                          FRONTEND LAYER                              |
|   HTML5 / CSS3 / JavaScript / React                                  |
|   - Issue Submission Form                                            |
|   - Dynamic Status Pipeline Tracker                                  |
|   - Admin Filtering & Reassignment Dashboard                         |
+-----------------------------------|-----------------------------------+
                                    |
                                    v
+-----------------------------------------------------------------------+
|                          DATA & SERVICE LAYER                         |
|   Firebase / REST API Services                                       |
|   - Authentication (Role-based access)                               |
|   - Firestore Database (Issues, Users, Department Logs)               |
|   - Storage (Photo Evidence & Attachments)                           |
+-----------------------------------------------------------------------+
```

## Data Workflow

1. **Issue Creation:** User submits issue -> Validated on Client -> Posted to Database -> Initial status `Reported`.
2. **Admin Assignment:** Admin views in Console -> Assigns Department/Urgency -> Status updated to `Acknowledged` -> `In Progress`.
3. **Resolution:** Department resolves issue -> Admin attaches resolution notes -> Status set to `Resolved`.
