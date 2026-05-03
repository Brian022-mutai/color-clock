Color Clock Widget
A dynamic, colorful digital clock built with React, Vite, and date-fns. This project was developed as a productivity dashboard component that updates in real-time.

 Features
Real-time Updates: Displays current time and date, updating every second.

Date-fns Integration: Leverages the date-fns library for elegant, readable date formatting.

Responsive Design: A modern "Glassmorphism" UI that works on various screen sizes.

Custom Styling: High-contrast color palette for improved readability.

 Tech Stack
Framework: React (via Vite)

Language: JavaScript (JSX)

Package Management: npm

Date Utility: date-fns

Installation & Setup
Clone or create the project:

Bash
npm create vite@latest color-clock --template react
cd color-clock
Install dependencies:

Bash
npm install
Install date-fns:

Bash
npm install date-fns@2.30.0
Run the development server:

Bash
npm run dev
 Project Structure
src/App.jsx: Contains the core logic, including the useEffect timer and useState for time management.

src/App.css: Custom styles for the clock card and background gradients.

main.jsx: The entry point that renders the React application.

 Key Learnings
React Hooks: Using useState to track time and useEffect to manage a setInterval lifecycle.

Formatting: Using format() strings (like 'pp' and 'PPPP') to transform raw JS Dates into user-friendly text.

Cleanup: Ensuring timers are cleared when the component unmounts to prevent memory leaks.# color-clock
