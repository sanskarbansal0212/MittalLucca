# Mittal Analytics Dashboard

A modern analytics dashboard built with React.js and Tailwind CSS.

## Features

- 📊 Interactive Dashboard
- 📈 Analytics and Reports
- 👥 User Management
- ⚙️ Settings Panel
- 📱 Responsive Design
- 🎨 Modern UI with Tailwind CSS

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Project Structure

```
src/
├── components/
│   ├── Header.js          # Top navigation bar
│   ├── Sidebar.js         # Left navigation sidebar
│   ├── Dashboard.js       # Main dashboard component
│   ├── StatsCard.js       # Statistics cards
│   ├── Chart.js           # Chart components
│   ├── RecentActivity.js  # Activity feed
│   └── Footer.js          # Footer component
├── App.js                 # Main app component
├── index.js               # App entry point
└── index.css              # Global styles with Tailwind
```

## Technologies Used

- **React.js** - Frontend framework
- **Tailwind CSS** - Utility-first CSS framework
- **React Scripts** - Build tooling

## Customization

The design is fully customizable through Tailwind CSS classes. You can modify:

- Colors in `tailwind.config.js`
- Component styles in individual component files
- Global styles in `src/index.css`

## Building for Production

```bash
npm run build
```

This builds the app for production to the `build` folder.

## License

This project is licensed under the MIT License.
