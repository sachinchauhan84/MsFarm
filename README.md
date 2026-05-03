# MsFarm Services Website

Professional business website for MsFarm Services (Solar & Industrial Maintenance).

## Project Structure

- **client/**: React Frontend (Vite + Tailwind CSS)
- **server/**: Node.js Backend (Express + MongoDB)

## Getting Started

### Prerequisites

- Node.js installed
- MongoDB installed and running locally

### Installation

1. **Install Server Dependencies**
   ```bash
   cd server
   npm install
   ```

2. **Install Client Dependencies**
   ```bash
   cd client
   npm install --legacy-peer-deps
   ```
   *(Note: Use `--legacy-peer-deps` due to React 19 / Tailwind compatibility)*

### Running the Application

1. **Start Backend Server**
   ```bash
   cd server
   npm start
   ```
   Server runs on `http://localhost:5000`

2. **Start Frontend Development Server**
   ```bash
   cd client
   npm run dev
   ```
   Client runs on `http://localhost:5173`

## Features

- **Services**: Detailed service pages with features list.
- **Contact Form**: Submits inquiry to backend (and emails via Nodemailer if configured).
- **Booking Form**: Appointment scheduling feature.
- **Responsive Design**: Fully mobile-responsive UI.

## Configuration

- **Backend**: Configure `.env` in `server/` with your Mongo URI and Email credentials.
- **Frontend**: API URL is set in `client/src/services/api.js`.
