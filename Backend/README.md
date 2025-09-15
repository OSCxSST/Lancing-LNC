# Lancing Backend API

Backend API for the Lancing freelancing platform built with Node.js, Express, and MongoDB.

## Features

- **Authentication & Authorization**: JWT-based auth with role-based access control
- **User Management**: Separate profiles for clients and freelancers
- **Project Management**: Post, browse, and manage freelance projects
- **Bidding System**: Freelancers can bid on projects
- **Review System**: Rate and review completed work
- **File Uploads**: Support for avatars and project attachments
- **Security**: Rate limiting, CORS, helmet security headers

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- MongoDB
- npm or yarn

### Installation

1. Install dependencies:

```bash
npm install
```

2. Set up environment variables:

```bash
cp .env.example .env
# Edit .env with your configuration
```

3. Start the development server:

```bash
npm run dev
```

The server will start on `http://localhost:5000`

## API Documentation

### Base URL

```
http://localhost:5000/api
```

### Health Check

```
GET /api/health
```

### Authentication Endpoints

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `POST /api/auth/logout` - Logout user
- `POST /api/auth/forgot-password` - Request password reset
- `PUT /api/auth/reset-password/:token` - Reset password

### User Endpoints

- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `GET /api/users/freelancers` - Get freelancers list
- `POST /api/users/upload-avatar` - Upload profile picture

### Project Endpoints

- `GET /api/projects` - Get all projects
- `POST /api/projects` - Create new project (clients only)
- `GET /api/projects/:id` - Get single project
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

### Bid Endpoints

- `GET /api/bids/project/:projectId` - Get project bids
- `POST /api/bids` - Create bid (freelancers only)
- `PUT /api/bids/:id` - Update bid
- `PUT /api/bids/:id/accept` - Accept bid (clients only)

### Review Endpoints

- `GET /api/reviews/user/:userId` - Get user reviews
- `POST /api/reviews` - Create review
- `PUT /api/reviews/:id` - Update review

## Project Structure

```
Backend/
├── controllers/     # Request handlers
├── middleware/      # Custom middleware
├── models/         # MongoDB schemas
├── routes/         # API routes
├── uploads/        # File uploads
├── server.js       # Main server file
└── package.json    # Dependencies
```

## Environment Variables

Required environment variables (see `.env.example`):

- `NODE_ENV` - Environment (development/production)
- `PORT` - Server port
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - JWT signing secret
- `FRONTEND_URL` - Frontend URL for CORS

## Scripts

- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon
- `npm test` - Run tests

## Security Features

- Rate limiting (100 requests per 15 minutes)
- CORS protection
- Helmet security headers
- JWT authentication
- Password hashing with bcrypt
- Input validation and sanitization

## Models

### User Model

- Authentication fields (email, password)
- Profile information (name, bio, avatar)
- Role-based fields (freelancer/client profiles)
- Skills and experience tracking
- Rating system

### Project Model

- Project details and requirements
- Budget and timeline information
- Skills required
- Status tracking
- Client information

### Bid Model

- Proposal details and budget
- Timeline estimation
- Attachments support
- Status tracking

### Review Model

- Rating system (1-5 stars)
- Detailed feedback
- Criteria-based ratings
- Response system

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the ISC License.
