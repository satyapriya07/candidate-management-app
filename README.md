# Candidate Management App

A modern, responsive Next.js application for managing candidate profiles. Built with Tailwind CSS and TypeScript.

## Features

- **Candidate Listing**: View all candidates in a grid layout.
- **Add Candidate**: Clean form to add new candidates with real-time validation.
- **Delete Candidate**: Remove candidates with a single click.
- **Persistent Storage**: Data is saved to `localStorage`, persisting across page reloads.
- **Responsive Design**: Mobile-friendly UI.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **State Management**: React Context + LocalStorage

## Setup Instructions

1.  **Clone the repository:**
    ```bash
    git clone <repository_url>
    cd candidate-management-app
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Run the development server:**
    ```bash
    npm run dev
    ```

4.  **Open in browser:**
    Navigate to [http://localhost:3000](http://localhost:3000).

## Project Structure

- `src/app/page.tsx`: Main dashboard.
- `src/components/candidates`: Domain-specific components (List, Form).
- `src/components/ui`: Reusable UI components (Button, Card, Input).
- `src/context/CandidateContext.tsx`: State logic.

## Logic Overview

The application uses a `CandidateContext` to manage the state of candidates. This context initializes data from `localStorage` on the client side to ensure data persistence without a backend database. The UI is composed of small, reusable components following modern React patterns.
