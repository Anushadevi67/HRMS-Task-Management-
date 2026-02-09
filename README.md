Overview

This repository contains the Task Delegation (Assigned By Me) sub-module of the HRMS Task Management System.
The module enables managers to view, inspect, and manage tasks they have assigned, with full access to task details and editing capabilities.

Scope of This Repository

This repository focuses on the “Tasks Assigned By Me” workflow within the Task Management module.
It includes both frontend and backend components required to demonstrate task viewing, detailed inspection, and task editing functionality.

Key Features

View all tasks assigned by the logged-in manager

Task listing with:

Task title

Associated project

Deadline

Current status

Search functionality to filter assigned tasks

Click-to-open task detail view

Edit task details directly from the task detail screen

Updates are persisted to the backend database

Clean and modular UI designed for scalability

Tech Stack
Backend

Spring Boot

JPA / Hibernate

MySQL

RESTful APIs for task creation, retrieval, and updates

Frontend

Next.js (App Router)

TypeScript

Component-based architecture

Reusable and responsive UI components

Folder Structure
backend/   -> Spring Boot application (Task Management APIs)
frontend/  -> Next.js application (Task Delegation UI)

Frontend Implementation Details

The following frontend routes were implemented as part of this module:

src/app/dashboard/tasks/assigned
Displays all tasks assigned by the manager

src/app/dashboard/tasks/create
Interface for creating new tasks

Task Detail Modal / Page
Allows managers to view full task information and edit task details

Workflow Explanation

Tasks assigned by the manager are fetched from backend REST APIs

Clicking on a task opens a detailed task view

Managers can edit task information such as:

Title

Description

Deadline

Status

Updated task details are sent to backend APIs and saved to the database

The UI reflects changes immediately after successful updates

Note

This module was developed as part of the HRMS Task Management System to demonstrate real-world task delegation, monitoring, and management workflows.
The focus is on maintainable architecture, clean UI design, and backend integration.
