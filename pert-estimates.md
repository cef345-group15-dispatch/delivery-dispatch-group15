 PERT Estimates and Critical Path Analysis

Project: Group Software Development Project  
Prepared by: Fonda Caleb Bah  
Matricule: FE25A075  
Role: Assistant Project Manager and Project Auditor  
Project Manager: Nkongho Besong Sonia Mbi  
Planning Period: December 8–30, 2026

## 1. Introduction

This document presents the project scheduling and PERT estimation analysis for the group software development project.

The purpose is to estimate the duration of individual project activities, identify dependencies, determine the critical path and monitor project progress.

The estimates in this document are provisional planning estimates based on task complexity and assigned responsibilities. They are subject to review and adjustment by the Project Manager and team members.

The project schedule follows the deadlines established by the Project Manager, with the final defense drill scheduled for December 30, 2026.

## 2. Team Responsibilities

| Member | Name | Matricule | Responsibility |
|---|---|---|---|
| 1 | Sonia Mbi | FE25A166 | Project Manager |
| 2 | Fonda Caleb Bah | FE25A075 | Assistant PM and Auditor |
| 3 | Richmond Edonghi | FE25A143 | Analysis Lead and Backend |
| 4 | Mitch Elomba | FE25A169 | Analysis and Backend Lead |
| 5 | Blessing Ngoulefack | FE25A179 | Design Lead and Frontend |
| 6 | Tatiana Eugenie | FE25A170 | Design and Backend |
| 7 | Asheri Nyuysoni | FE25A108 | QA Lead and Frontend |
| 8 | Julie Ma-Eyongobi | FE25A016 | QA, Debugging and Backend |
| 9 | Jesse Ilome Kombe | FE25A090 | Release, Documentation and Frontend |

## 3. PERT Estimation Method

Program Evaluation and Review Technique (PERT) is used to estimate the expected duration of project activities using three estimates.

The three estimates are:

- Optimistic (O): The shortest reasonable time required.
- Most Likely (M): The most realistic time required.
- Pessimistic (P): The longest reasonable time required.

 PERT Formula

E = (O + 4M + P) / 6

Where:

E = Expected duration.

O = Optimistic estimate.

M = Most likely estimate.

P = Pessimistic estimate.

All estimates are expressed in working hours.

Example Calculation

For repository setup:

O = 2 hours  
M = 3 hours  
P = 5 hours

E = (2 + 4(3) + 5) / 6

E = 19 / 6

E = 3.17 hours.

Therefore, the expected duration for repository setup is approximately 3.17 working hours.

## 4. PERT Estimation Table

| Activity | O | M | P | Expected Duration |
|---|---:|---:|---:|---:|
| Repository setup | 2 | 3 | 5 | 3.17 |
| Project board setup | 1 | 2 | 3 | 2.00 |
| ProjectLibre baseline | 2 | 3 | 5 | 3.17 |
| Buea observation notes | 3 | 4 | 6 | 4.17 |
| SRS documentation | 5 | 7 | 9 | 7.00 |
| GitHub acceptance issues | 2 | 3 | 5 | 3.17 |
| Database and backend foundation | 8 | 12 | 16 | 12.00 |
| Architecture and design diagrams | 6 | 8 | 12 | 8.33 |
| Sequence diagrams and pseudocode | 4 | 6 | 8 | 6.00 |
| Zones and delivery API | 6 | 8 | 12 | 8.33 |
| Rider queue and assignment | 8 | 10 | 14 | 10.33 |
| Status updates and tracking API | 6 | 8 | 12 | 8.33 |
| Cash reconciliation API | 5 | 7 | 9 | 7.00 |
| Dispatcher dashboard | 5 | 7 | 9 | 7.00 |
| Mobile rider page | 4 | 6 | 8 | 6.00 |
| Customer tracking and reconciliation UI | 5 | 7 | 9 | 7.00 |
| Testing and CI | 6 | 8 | 12 | 8.33 |
| Jest testing and debugging | 6 | 8 | 12 | 8.33 |
| Documentation | 5 | 7 | 9 | 7.00 |
| Changelog and release | 3 | 4 | 6 | 4.17 |
| Defense preparation | 2 | 3 | 4 | 3.00 |

Note: These are provisional estimates for planning purposes and do not represent individually confirmed member estimates.

## 5. Project Schedule

| Phase | Start | Finish | Main Deliverables |
|---|---|---|---|
| Setup and Planning | Dec 8 | Dec 9 | Repository, board, labels, milestones and baseline |
| Analysis and SRS | Dec 10 | Dec 12 | Field notes, SRS and acceptance criteria |
| System Design | Dec 13 | Dec 17 | Database schema, diagrams, API contracts and pseudocode |
| Full-Stack Build | Dec 18 | Dec 24 | Backend, frontend and API implementation |
| Testing and CI | Dec 25 | Dec 27 | Jest, Supertest, CI and test documentation |
| Documentation and Release | Dec 28 | Dec 29 | README, API documentation, user guide and release |
| Defense Drill | Dec 30 | Dec 30 | Live demonstration and oral defense |

## 6. Task Dependencies

The following dependencies guide the project schedule.

| Activity | Depends On |
|---|---|
| SRS documentation | Field observation |
| Acceptance criteria | Requirements analysis |
| Database implementation | Database schema |
| Backend API development | Requirements and API contracts |
| Frontend development | Wireframes and API contracts |
| API integration | Backend and frontend components |
| Testing | Implemented components |
| Final release | Successful testing and documentation |
| Defense drill | Completed and tested project |

Some activities can be performed concurrently where dependencies permit.

## 7. Critical Path Analysis

The Critical Path Method (CPM) identifies the longest sequence of dependent activities that determines the minimum project completion time.

The preliminary critical sequence is:

1. Requirements analysis.
2. System design.
3. Database and backend implementation.
4. Frontend and backend integration.
5. Testing and debugging.
6. Final documentation and release.
7. Defense preparation.

The sequence will be verified against the ProjectLibre network schedule.

Critical Activities

Critical activities are activities with zero total slack. A delay in these activities can delay the entire project.

Non-Critical Activities

Non-critical activities have positive slack and may be delayed within their available scheduling flexibility without affecting the final completion date.

## 8. Slack Calculation

Slack represents the amount of time an activity can be delayed without affecting the project completion date.

Total Slack = Latest Start - Earliest Start.

Where:

- Latest Start (LS) is the latest time an activity can begin without delaying the project.
- Earliest Start (ES) is the earliest time an activity can begin.

Activities with zero slack are critical activities.

Numerical slack values will be confirmed after entering the activity dependencies and durations into ProjectLibre.

## 9. Project Monitoring and Auditing

Project progress will be monitored using ProjectLibre.

The following information will be updated and reviewed:

- Planned start and finish dates.
- Actual start and finish dates.
- Percentage of completion.
- Delayed activities.
- Remaining work.
- Critical activities.

GitHub Pull Requests will also be audited to ensure:

- Each Pull Request references its corresponding issue using Closes #N.
- Code passes npm run lint.
- Relevant .http files are included and properly organised.
- Required reviews and CI checks are completed before merging.

Additional release checks include CHANGELOG.md verification and npm audit.
## 10. Conclusion

PERT estimation provides a structured approach to estimating project activity durations under different conditions.

Combined with dependency analysis and the Critical Path Method, it helps the project team identify important activities, manage available time and monitor progress.

The proposed schedule maintains the established project deadlines, with the final defense drill planned for December 30, 2026.

The estimates and schedule will be reviewed and updated according to actual project progress.
