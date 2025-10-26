# TimeSphere

TimeSphere is a modern world clock web app built with **React**, **TypeScript**, and **Vite**.  
It shows **main and secondary clocks** with both **digital and analog views**, along with **real-time weather information** for selected cities.

---

## Features

- Main clock (digital + analog) with Finland as default
- Optional secondary clock for popular cities
- Live weather updates using WeatherAPI
- Click on main clock to toggle secondary clock
- Select any city from dropdown for secondary clock
- Interactive analog clock with moving hands
- Clean, responsive UI

---

## Demo

*(Add a screenshot or GIF here to showcase your app)*

---

## Technologies Used

- [React](https://reactjs.org/) + TypeScript
- [Vite](https://vitejs.dev/)
- [Node.js](https://nodejs.org/) (for WeatherAPI proxy server)
- [WeatherAPI](https://www.weatherapi.com/)
- CSS for styling and responsive layout

---

## Getting Started

1. **Clone the repository**

```bash
git clone https://github.com/your-username/timesphere.git
cd timesphere


2. Install dependencies

Install dependencies

npm install

3. Setup WeatherAPI key

Create a .env file in the server folder:

WEATHER_API_KEY=YOUR_REAL_API_KEY

4. Run the Node.js server

cd server
npx ts-node server.ts

5. Run the React app

cd ..
npm run dev

6. Open your browser at http://localhost:5173.

Folder Structure
smart-dual-clock/
├─ public/
├─ src/
│  ├─ App.tsx
│  ├─ App.css
│  └─ ...
├─ server/
│  ├─ server.ts
│  └─ .env
├─ package.json
├─ tsconfig.json
├─ README.md
└─ ...


Contribution

Contributions are welcome!

Fork the repository

Create your feature branch: git checkout -b feature-name

Commit your changes: git commit -m "Add feature"

Push to branch: git push origin feature-name

Open a Pull Request