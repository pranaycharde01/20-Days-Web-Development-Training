
# Day 16 - Angular Forms and HTTP

## Project: EmployeeHub - Employee Registration Portal

A responsive employee registration application built with Angular. It uses reactive forms, form validation, HTTP requests, and RxJS observables.

## Features

- Employee registration form.
- Reactive forms using FormBuilder and FormGroup.
- Required field validation.
- Minimum name length validation.
- Email format validation.
- Department selection.
- HTTP POST API integration.
- Loading indicator during submission.
- Success and error messages.
- Automatic form reset after successful submission.
- Automated validation and component tests.

## Technologies Used

- Angular
- TypeScript
- HTML5
- CSS3
- RxJS
- HttpClient
- Vitest
- JSONPlaceholder API

## API Integration

API Endpoint:

`https://jsonplaceholder.typicode.com/users`

HTTP Method: POST

Note: JSONPlaceholder is a testing API. It simulates successful submissions but does not permanently store employee records.

## Form Validation

| Field | Validation |
|---|---|
| Full Name | Required, minimum 3 characters |
| Email | Required, valid email format |
| Designation | Required |
| Department | Required |

## Testing

Run automated tests:

```bash
ng test --watch=false
```

Test results: 12 tests passed.

## Run Locally

Install dependencies:

```bash
npm install
```

Start development server:

```bash
ng serve
```

Open:

`http://localhost:4200/`

## Production Build

```bash
ng build
```

## Learning Outcomes

- Understanding Angular Reactive Forms.
- Applying built-in form validators.
- Using HttpClient for API communication.
- Working with typed API responses.
- Understanding RxJS Observables and subscribe().
- Using finalize() for loading-state management.
- Handling API success and error responses.
- Writing automated tests using Vitest.
