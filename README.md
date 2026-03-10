# PlacePicker 🌍

PlacePicker is a modern React application that helps you create a personal collection of dream destinations and places you've already explored.

## ✨ Features

- **Personal Collection**: Select and save places you want to visit.
- **Geolocation Sort**: Automatically sorts available places based on your current location using the browser's Geolocation API.
- **Persistence**: Your selected places are saved in local storage, so they stay with you even after refreshing the page.
- **Modern UI**: A sleek, responsive design with smooth animations and dynamic gradients.
- **Smart Progress**: Visual feedback for timed actions (like deletion confirmation).

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

## 🛠️ Tech Stack

- **Framework**: [React](https://reactjs.org/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: Vanilla CSS with modern features (Gradients, Glassmorphism, Animations)
- **State Management**: React Hooks (`useState`, `useEffect`, `useCallback`, `useRef`)

## 📝 Usage

- Browse the "Available Places" section.
- Click on a place to add it to your "I'd like to visit..." list.
- Click on a place in your list to remove it (a confirmation modal will appear with a progress-based timer).
