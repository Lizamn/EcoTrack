# EcoTrack – Personal Carbon Footprint Monitor

## About the Project

EcoTrack is a MERN stack web application that helps users monitor their personal carbon footprint by recording everyday activities such as transportation, electricity consumption, food choices, and waste management.

The application automatically calculates estimated carbon emissions and displays them through a dashboard, category breakdowns, and a pie chart.

## Features

- **Activity Tracking:** Record transportation, electricity, food, and waste-related activities.
- **Automatic Emission Calculation:** Calculate estimated CO₂ emissions based on activity type and quantity.
- **Dashboard:** View total and current-month emissions.
- **Category Breakdown:** Monitor emissions across different activity categories.
- **Visual Analytics:** View the emission distribution through a pie chart.
- **Activity History:** View previously recorded activities.
- **Personalized Suggestions:** Receive an eco-friendly suggestion based on the category contributing the most emissions.
- **Input Validation:** Prevent invalid or incomplete activity submissions.

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | React.js, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| Database ODM | Mongoose |
| API Requests | Axios |
| Data Visualization | Recharts |
| Development Tools | VS Code, Code0, Git, GitHub |

## Project Structure

```text
EcoTrack/
├── backend/
│   ├── controllers/
│   │   └── emissionController.js
│   ├── models/
│   │   └── Activity.js
│   ├── routes/
│   │   └── activityRoutes.js
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   └── package.json
│
├── .gitignore
└── README.md
```

## Application Architecture

1. Users enter their daily activities through the React frontend.
2. Axios sends the activity information to the Express backend.
3. The backend validates the submitted information.
4. Emissions are calculated using predefined emission factors.
5. The activity and calculated emissions are stored in MongoDB.
6. The frontend retrieves the stored information through REST API endpoints and updates the dashboard.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/activities` | Retrieve all recorded activities |
| POST | `/api/activities` | Add a new activity |
| GET | `/api/activities/monthly` | Retrieve current month's emission summary |

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Lizamn/EcoTrack.git
cd EcoTrack
```

### 2. Set Up the Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

Start the backend:

```bash
node server.js
```

### 3. Set Up the Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

## Emission Calculation

EcoTrack uses predefined emission factors to estimate carbon emissions.

The calculation follows:

**Estimated Emissions = Activity Quantity × Emission Factor**

The emission factors are simplified estimates used for this project and are not intended to represent precise personal carbon accounting.

## Code0 and AI-Assisted Development

Code0 was used as a development review assistant during the project. It helped identify potential issues and review implementation quality.

The following activities were performed:

1. **Project Structure Review:** Used Code0 to review the application structure, code organization, and maintainability.
2. **Emission Calculation and Validation Review:** Used Code0 to identify inconsistencies in quantity validation and emission calculation logic.
3. **API Error Handling Review:** Used Code0 to examine request validation, error responses, and backend error handling.
4. **Final Project Review:** Used Code0 to compare the application against the technical assignment requirements and identify areas needing attention.

### Independent Verification

The following checks were independently performed:

- Verified that activities could be submitted and stored successfully.
- Checked that dashboard totals, activity history, and charts updated after submission.
- Tested the GET activities and monthly summary endpoints.
- Tested invalid quantity submissions and empty request bodies.
- Ran ESLint to check the frontend for linting errors.

Code0 provided review suggestions; implementation decisions and testing were performed separately.

## Future Improvements

- User authentication and individual user dashboards.
- Historical emission trends and monthly comparisons.
- Exportable activity and emission reports.
- More detailed emission factor references.

## Application Screenshots

### Dashboard
![Dashboard](screenshots/dashboard.png.png)

### Activity Form
![Activity Form](screenshots/activityform.png.png)

### Category Breakdown
![Category Breakdown](screenshots/category.png.png)

### Activity History
![Activity History](screenshots/history.png.png)

## Author

**Liza**

GitHub: https://github.com/Lizamn

---

Developed as a MERN stack technical assignment.