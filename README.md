# MediBook API

A backend REST API for a medical appointment booking system. MediBook allows users to register and log in, doctors to be managed, doctor schedules to be created and updated by administrators, and patients to book appointments based on doctor availability.

## Features

- User registration and login
- Password hashing with bcrypt
- JWT-based authentication
- Role-based authorization
- Admin-only doctor management
- Doctor profiles
- Doctor schedule management
- Appointment booking
- Appointment status management
- Doctor availability validation
- Prevention of double-booking
- PostgreSQL database
- Prisma ORM
- RESTful API structure

## Tech Stack

- Node.js
- Express.js
- PostgreSQL
- Prisma ORM
- JSON Web Token (JWT)
- bcrypt
- dotenv
- CORS
- Thunder Client for API testing

## Project Structure

```text
medibook-api/
│
├── controllers/
│   ├── authController.js
│   ├── doctorController.js
│   └── appointmentController.js
│
├── services/
│   ├── authservices.js
│   ├── doctorservices.js
│   └── appointmentservices.js
│
├── routes/
│   ├── authRoutes.js
│   ├── doctorRoutes.js
│   └── appointmentRoutes.js
│
├── middleware/
│   └── authMiddleware.js
│
├── lib/
│   └── prisma.js
│
├── prisma/
│   ├── schema.prisma
│   └── migrations/
│
├── .env
├── .gitignore
├── package.json
├── prisma.config.ts
└── server.js