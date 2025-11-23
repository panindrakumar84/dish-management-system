# Nosh Dish Management System

A real-time dish management dashboard built with React, Node.js, PostgreSQL, and Server-Sent Events (SSE). Toggle publish status in real-time.

## Quick Start

### Prerequisites

- Node.js 20+
- Postgresql 16+
- npm

### Installation

1. Clone the repo
2. Backend Setup

   ```
   cd backend
   npm install
   Create .env with contents of .env.example file
   Create new database in postgresql
   Run sql scripts with cmd `npm run migrate:up`
   Start backend with `npm run dev`
   ```

3. Frontend Setup
   ```
   cd frontend
   npm install
   npm run dev
   ```
