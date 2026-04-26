Boxpad — Inbox Application

This project is a clean and production-ready inbox interface built using modern frontend technologies. The goal was to translate a design into a fully functional UI while maintaining accuracy, performance, and good code structure.

Tech Stack

The application is built with:

Next.js 16 (App Router) for the overall framework
TypeScript for type safety and better code reliability
Tailwind CSS v4 for styling and layout
Custom inline SVGs for icons (no external icon libraries used)
Inter font from Google Fonts for a clean and modern look
API Integration

For data, I used JSONPlaceholder as a mock backend:

/posts to display the message list
/posts/:id for individual message details
/posts/:id/comments to simulate message threads and replies

This allowed me to focus on UI and state handling without needing a real backend.

Project Structure

The project is organized in a way that keeps things modular and easy to scale.

The app folder contains the main routing and layout setup
components are divided into:
feature-based components (like message list and detail)
layout components (header and sidebar)
reusable UI elements (buttons, inputs, cards, etc.)
hooks handle state logic (such as message selection and filtering)
services manage API calls
types define TypeScript interfaces
utils contain helper functions like date formatting

This structure keeps the codebase clean and maintainable.

Features

The application includes:

A responsive layout that works across mobile, tablet, and desktop
Dynamic data fetching with loading skeletons for better UX
Proper error handling with retry support
Empty states to guide the user when no data is available
Filter tabs (All, Unread, Starred)
Search functionality to quickly find messages
Ability to star/unstar messages
Option to delete messages from the list
A simple reply interface for interaction
Visual indicators for unread messages
A mobile-friendly sidebar with a smooth slide-in effect
Running the Project

To run the project locally:

npm install
npm run dev

Then open:
http://localhost:3000

It will automatically redirect to the dashboard page.

Notes and Assumptions
The original design appeared to represent an email/inbox system, so I implemented it as a 3-panel layout (sidebar, message list, and message detail)
JSONPlaceholder data is used to simulate real messages and conversations
Authentication was not included since it was not part of the requirement
The design seemed focused on light mode, so dark mode was not added