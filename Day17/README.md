# Day 17 - Angular Quality and Routing

## EmployeeHub - Employee Management Portal

A responsive employee management application built with Angular. This project demonstrates Angular routing, route parameters, functional route guards, unit testing, and accessibility.

## Features

- Employee directory displaying four employees.
- Employee detail pages using dynamic route parameters.
- Functional route guard to validate employee IDs.
- Automatic redirect for invalid employee IDs.
- Reusable EmployeeService for employee data.
- Responsive layout for desktop and mobile.
- Accessible navigation and keyboard focus styles.
- Unit tests using Angular testing tools and Vitest.

## Technologies Used

- Angular
- TypeScript
- HTML5
- CSS3
- Angular Router
- Vitest

## Project Structure

```text
src/app/
├── employees/
│   ├── employee.model.ts
│   ├── employee.ts
│   ├── employee.spec.ts
│   ├── employee-access-guard.ts
│   ├── employee-access-guard.spec.ts
│   ├── employee-list/
│   │   ├── employee-list.ts
│   │   ├── employee-list.html
│   │   ├── employee-list.css
│   │   └── employee-list.spec.ts
│   └── employee-detail/
│       ├── employee-detail.ts
│       ├── employee-detail.html
│       ├── employee-detail.css
│       └── employee-detail.spec.ts
├── app.ts
├── app.html
├── app.css
├── app.routes.ts
└── app.spec.ts