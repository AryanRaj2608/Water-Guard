# WaterGuard - Community Water Usage Dashboard

WaterGuard is a modern, interactive web dashboard designed to monitor and visualize inefficient water usage and leakage detection in community areas. This project serves as a prototype for a smart water management system.

## 🚀 Features

-   **Dashboard Overview**: Real-time key metrics including Total Water Supplied, Water Wasted, Active Leakages, and Efficiency Score.
-   **Interactive Community Map**: Visual representation of the community with markers for:
    -   🔴 **Critical Leaks**: High-priority leakage points.
    -   🟡 **Inefficient Zones**: Areas with high water consumption.
    -   **Draggable Map**: Explore different areas (Default: Connaught Place, New Delhi).
-   **Leakage Alerts System**:
    -   Real-time listing of active leaks with severity levels (Critical, Moderate, Low).
    -   **Report Leak**: Interface to report new incidents.
    -   **Navigation**: Quick jump to map view from alerts.
-   **Advanced Analytics**:
    -   Weekly consumption vs. efficiency charts.
    -   Hourly usage trends.
    -   **Export Data**: Download usage reports in JSON format.
-   **Dark Mode Support**: Fully responsive dark theme for better visibility in low-light conditions.

## 🛠️ Tech Stack

-   **Frontend Framework**: [React](https://react.dev/) (Vite)
-   **Styling**: [Tailwind CSS](https://tailwindcss.com/)
-   **Charts & Visualization**: [Recharts](https://recharts.org/)
-   **Maps**: [React Leaflet](https://react-leaflet.js.org/) & [Leaflet](https://leafletjs.com/)
-   **Icons**: [Lucide React](https://lucide.dev/)
-   **Routing**: [React Router DOM](https://reactrouter.com/)

## 📦 Installation & Run

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/AryanRaj2608/Water-Guard.git
    cd Water-Guard
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Start the development server**:
    ```bash
    npm run dev
    ```

4.  **Build for production**:
    ```bash
    npm run build
    ```

## 📂 Project Structure

```
src/
├── components/
│   └── Layout.jsx       # Main layout with Sidebar & Theme Toggle
├── pages/
│   ├── DashboardHome.jsx # Main dashboard view
│   ├── CommunityMap.jsx  # Interactive map view
│   ├── LeakageAlerts.jsx # Alert management page
│   └── Analytics.jsx     # Data visualization page
├── App.jsx              # Main application component
├── main.jsx             # Entry point
└── index.css            # Global styles & Tailwind directives
```

## 🎨 Theme & Customization

-   **Theme Toggle**: Click the Sun/Moon icon in the sidebar (desktop) or top bar (mobile) to switch themes.
-   **Colors**: The project uses a semantic color palette defined in `tailwind.config.js` (Primary: Sky Blue, Danger: Red, Warning: Amber).

## 📄 License

This project is created for educational purposes.
