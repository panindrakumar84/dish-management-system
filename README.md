# Nosh Dish Management System

A real-time dish management dashboard built with React, Node.js, PostgreSQL, and Server-Sent Events (SSE). Toggle publish status in real-time.

## Quick Start

### Prerequisites

- Node.js 20+
- Postgresql 16+
- npm

### Installation

1. Clone the repo
   ```
   git clone git@github.com:panindrakumar84/dish-management-system.git
   ```
3. Backend Setup

   ```
   cd backend
   npm install
   ```
   Create .env with contents of .env.example file  
   Create new database in postgresql
   Run sql scripts with below cmd
   ```
   npm run migrate:up
   ```
   Start backend with below cmd
   ```
   npm run dev
   ```

5. Frontend Setup
   ```
   cd frontend
   npm install
   npm run dev
   ```
