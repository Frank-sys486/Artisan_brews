# Local Setup Guide

This guide will help you set up and run the Artisan Brews coffee ordering app locally on your machine.

## Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (Version 18 or higher recommended)
- **npm** (Node Package Manager, usually comes with Node.js)

## Installation

1.  **Download the Code**
    Download the project files to a directory on your computer.

2.  **Install Dependencies**
    Open your terminal or command prompt, navigate to the project directory, and run:
    ```bash
    npm install
    ```

## Running the Application

There are two ways to run the application locally:

### Option 1: Frontend-Only Mode (Recommended)
This runs the React application directly using Vite. This is the fastest way to view the UI.

```bash
npm run dev:client
```
*   The app will typically be available at `http://localhost:5000` (or another port if 5000 is busy).
*   Check your terminal output for the exact URL.

### Option 2: Full Server Mode
This runs the application with the Express server wrapper, mimicking the Replit environment exactly.

```bash
npm run dev
```
*   The app will be available at `http://localhost:5000`.

## Building for Production

To build the application for deployment (creates static files in `dist/`):

```bash
npm run build
```

To preview the built production version:
```bash
npm run start
```

## Project Structure

- `client/src`: Main frontend source code (React components, pages, styles)
- `client/src/components`: Reusable UI components
- `client/src/pages`: Main application screens (Login, Menu, Checkout)
- `client/src/lib`: Utilities, product data, and context providers
- `attached_assets`: Images and static assets

## Troubleshooting

- **Port already in use**: If you see an error about port 5000 being in use, you can modify the port in `package.json` scripts or let Vite choose a random port automatically by removing `--port 5000` from the `dev:client` script.
- **Missing dependencies**: If you encounter "module not found" errors, try running `npm install` again to ensure all packages are downloaded.
