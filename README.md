# Campus Issue Reporting and Resolution System (CIRRS)

**KLH Repository Identifier:** `KLH-CSE-2024-2025-2420030133-CampusIssueReportingSystem`  
**Course:** Adaptive Software Engineering (ASE)  
**Academic Year:** 2024–2025  
**Team ID / Lead Roll Number:** `2420030133`  
**Repository URL:** [https://github.com/S2420030133/ASE-2420030133-CampusIssueReportingSystem](https://github.com/S2420030133/ASE-2420030133-CampusIssueReportingSystem)

---

## 👥 Team Information

- **Supervisor / Guide:** Ms. Bhavya

### Team Members
| S.No | Student Name | Roll Number | Role / Contribution |
|:---:|:---|:---:|:---|
| 1 | **Y. Sai Charan Reddy** | **2420030133** | Team Lead & Full-Stack Development |
| 2 | Chavva Akshay Kumar Reddy | 2420030604 | Frontend & UI/UX Design |
| 3 | Surrisetti Bhuvanesh | 2420030135 | Backend & Database Integration |
| 4 | Eshwar Miryapuram | 2420030644 | Testing, Documentation & QA |

---

## 📄 Project Abstract

Educational campuses generate a continuous stream of day-to-day operational issues — malfunctioning Wi-Fi routers, faulty classroom electronics, plumbing failures in hostels, unclean restrooms, broken furniture, and irregular transport schedules. At present, most institutions rely on informal channels such as verbal complaints, phone calls, or physical registers maintained by administrative staff to report and track such issues. This process is slow, undocumented, and lacks accountability, which frequently results in delayed resolution, duplicated complaints, and dissatisfied students and staff.

The **Campus Issue Reporting and Resolution System (CIRRS)** is a centralized web-based platform that enables students and staff to digitally report campus-related issues, attach photo evidence, track resolution status in real time, and allows administrators to prioritize, assign, and resolve issues efficiently.

### Key Objectives
1. Provide a simple, accessible interface for students and staff to submit issues with category, location, and photo evidence.
2. Maintain a transparent status pipeline (**Reported → Acknowledged → In Progress → Resolved**) visible to reporting users.
3. Provide administrators with a centralized dashboard to filter, prioritize, assign, and resolve issues.
4. Reduce average issue resolution time through structured escalation and accountability.
5. Apply an Adaptive Software Engineering (ASE) sprint-based delivery model to evolve system capabilities iteratively.

---

## 🏗️ Adaptive Software Engineering (ASE) Development Plan

CIRRS is developed through iterative sprint cycles under an Agile / Adaptive methodology:

- **Sprint 1 (Core Reporting):** Basic issue submission form and persistent report storage (`review-1`).
- **Sprint 2 (Status Tracking):** Real-time status pipeline and student personal dashboard (`review-2`).
- **Sprint 3 (Admin Console):** Centralized admin dashboard with category filtering, department assignment, and resolution notes.
- **Sprint 4 (Adaptive Enhancements):** Photo evidence upload, category-wise priority handling, and automated notifications based on user feedback (`final`).

---

## 📁 Repository Directory Structure

This repository strictly adheres to the mandatory **KLH GitHub Submission Norms**:

```
.
├── src/                  # Application source code (Frontend, Components, Styling, Logic)
├── docs/                 # Documentation (PDF Abstract, Architecture & API docs)
│   └── ASE_Project_Abstract.pdf
├── data/                 # Data source reference documentation and sample schemas
│   └── README.md
├── results/              # Sprint test outputs, execution logs, and metrics
│   └── README.md
├── reports/              # Phase review reports and retrospective documentation
│   └── README.md
├── .gitignore            # Credentials, secrets, and build output protection
└── README.md             # Top-level repository documentation
```

---

## ⚙️ Setup and Execution Instructions

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or later)
- Modern web browser (Chrome, Edge, Firefox, Safari)

### Local Development Setup

1. **Clone the Repository:**
   ```bash
   git clone https://github.com/S2420030133/ASE-2420030133-CampusIssueReportingSystem.git
   cd ASE-2420030133-CampusIssueReportingSystem
   ```

2. **Navigate to the Source Directory:**
   ```bash
   cd src
   ```

3. **Install Dependencies:**
   ```bash
   npm install
   ```

4. **Run Development Server:**
   ```bash
   npm run dev
   ```

5. **Open in Browser:**
   Navigate to `http://localhost:5173` or the port displayed in your terminal.

---

## 📌 Phase Status & Tags

| Phase Deliverable | Target Date | Tag Name | Status |
|:---|:---:|:---:|:---:|
| **Review 1** (Core Setup & Architecture) | August 2026 | `review-1` | **Completed** |
| **Review 2** (Status Tracking & User Portal) | Upcoming | `review-2` | In Progress |
| **Final Review** (Complete System & Deployment) | Upcoming | `final` | Scheduled |

---

## 🔒 Security & Norm Compliance Notice

- All commits are authored by verified individual team accounts.
- **No credentials, API keys, `.env` files, or sensitive institutional datasets** are uploaded to this repository (managed via `.gitignore`).
- Repository access is granted to Supervisor **Ms. Bhavya** and the Course Coordinator.
