# MedCare – Hospital Appointment Management System

MedCare is a full-stack hospital appointment management platform built with Next.js, React, TypeScript, and MongoDB. It provides a centralized system for patients to discover doctors, book appointments, make online payments, and track appointment progress.

Doctors can manage their profiles, availability, patient appointments, and daily earnings through a dedicated dashboard.

The application uses Redis caching and BullMQ background workers to improve performance, handle asynchronous operations, and reduce unnecessary API processing.

## Core Features

### Patient Management
- User registration and secure authentication.
- Browse doctors by specialization and experience.
- View doctor profiles, consultation fees, and available slots.
- Book appointments with symptom descriptions.
- Automatic appointment queue and serial number generation.
- Real-time appointment status tracking.
- Appointment cancellation requests.
- Online payments through Razorpay.
- Cash payment support.
- Appointment and payment history.
- Email confirmations and PDF receipts.

### Doctor Management
- Doctor registration and profile management.
- Manage consultation fees and availability.
- View daily appointments and patient details.
- Update appointment status.
- Approve or reject cancellation requests.
- Manage daily schedules.
- Dashboard analytics and earnings statistics.

### Authentication & Security
- JWT-based authentication.
- HTTP-only cookie-based token storage.
- Password hashing using bcryptjs.
- Role-based access control.
- Frontend and backend input validation.
- API rate limiting.
- Centralized error handling.
- MongoDB injection protection.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | Next.js 15, React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Animations | Framer Motion |
| Backend | Next.js API Routes, Server Actions |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Authentication | JWT, bcryptjs |
| Caching | Redis, ioredis |
| Job Queue | BullMQ |
| Background Processing | BullMQ Workers |
| Payment Gateway | Razorpay |
| File Storage | Cloudinary |
| Email Service | Resend |
| PDF Generation | PDFKit |
| Validation | Zod |
| Security | Helmet, Rate Limiting |
| Logging | Winston, Morgan |
| Deployment | Vercel, Railway |

## System Architecture

```text
                Client
                  |
                  v
           Next.js Frontend
                  |
                  v
          API Routes / Actions
                  |
                  v
       Authentication & Validation
                  |
          +-------+-------+
          |               |
          v               v
      Redis Cache       MongoDB
          |               |
          +-------+-------+
                  |
                  v
              BullMQ
                  |
                  v
         Background Workers
                  |
       +----------+----------+
       |          |          |
       v          v          v
     Emails      PDFs     Notifications
```

## Performance & Background Processing

### Redis

Redis is used to reduce database load and improve application response times.

- Cache doctor lists and doctor profiles.
- Manage session-related data.
- Store temporary OTP data.
- Reduce repeated database queries.

### BullMQ

BullMQ manages asynchronous background jobs.

- Email notifications.
- PDF receipt generation.
- Payment confirmation.
- Appointment reminders.
- Cancellation notifications.

Dedicated background workers process these jobs independently instead of making the main API request wait for completion.

## Payment Integration

Razorpay is integrated to support online consultation payments.

- Create payment orders.
- Initiate online payments.
- Handle payment confirmation.
- Maintain payment status.
- Track payment history.

The application also supports cash payments.

## Project Setup

### Prerequisites

- Node.js v22.15.0
- npm
- MongoDB Atlas or local MongoDB
- Redis
- Cloudinary account
- Resend API account
- Razorpay account

### Installation

**1. Clone the repository**

```bash
git clone <your-repository-url>
cd hospital-appointment
```

**2. Install dependencies**

```bash
npm install
```

**3. Configure environment variables**

Create a `.env.local` file in the root directory.

```env
MONGODB_URI=your_mongodb_connection_string

REDIS_URL=redis://localhost:6379

JWT_SECRET=your_secure_jwt_secret
JWT_EXPIRES_IN=7d

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

RESEND_API_KEY=your_resend_api_key
RESEND_FROM_EMAIL=your_verified_sender_email

RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret

NODE_ENV=development
```

**4. Seed the database (Optional)**

```bash
npm run seed
```

**5. Start Redis**

```bash
redis-server
```

**6. Start the development server**

```bash
npm run dev
```

**7. Start background workers**

```bash
npm run worker
```

Open the application at:

http://localhost:3000

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Create production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run seed` | Seed database |
| `npm run clean` | Clean build cache |
| `npm run worker` | Start background workers |

## Database Models

The application uses MongoDB with Mongoose.

**User**
- Name
- Email
- Password
- Phone
- Role
- Profile photo

**DoctorProfile**
- User reference
- Specialization
- Experience
- Consultation fee
- Available slots
- Rating
- About

**Appointment**
- Patient reference
- Doctor reference
- Appointment date and time
- Serial number
- Symptoms
- Appointment status
- Payment method
- Payment status
- Cancellation request details

## Deployment

| Service | Platform |
|---|---|
| Application | Vercel |
| Database | MongoDB Atlas |
| Redis | Redis Cloud |
| Background Workers | Railway |
| Image Storage | Cloudinary |
| Email Delivery | Resend |
| Payment Processing | Razorpay |

Configure the required environment variables on each deployment platform before running the application.

## License

This project is licensed under the MIT License.