
import { useEffect, useState } from "react";
import axios from "axios";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import "./App.css";

const API_URL = "http://localhost:5000/api/activities";

const activityOptions = {
  transport: [
    { value: "car", label: "Car", unit: "km" },
    { value: "bus", label: "Bus", unit: "km" },
    { value: "train", label: "Train", unit: "km" },
    { value: "bike", label: "Bike", unit: "km" },
  ],
  electricity: [
    { value: "electricity", label: "Electricity", unit: "kWh" },
  ],
  food: [
    { value: "vegetarian", label: "Vegetarian meal", unit: "meal" },
    { value: "non_vegetarian", label: "Non-vegetarian meal", unit: "meal" },
  ],
  waste: [
    { value: "general", label: "General waste", unit: "kg" },
    { value: "recycled", label: "Recycled waste", unit: "kg" },
  ],
};

const COLORS = ["#23764b", "#65a879", "#a4c99c", "#d4e8da"];

const suggestions = {
  transport:
    "Try using public transport, carpooling, or walking for shorter journeys.",
  electricity:
    "Switch off unused appliances and use energy-efficient devices.",
  food:
    "Try including more plant-based meals in your weekly diet.",
  waste:
    "Reduce single-use products and separate recyclable waste.",
};

function App() {
  const [activities, setActivities] = useState([]);
  const [monthlyEmissions, setMonthlyEmissions] = useState(0);
  const [monthlyActivityCount, setMonthlyActivityCount] = useState(0);
  const [monthlyName, setMonthlyName] = useState("");
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("transport");
  const [activity, setActivity] = useState("car");
  const [quantity, setQuantity] = useState("");
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  const fetchActivities = async () => {
    try {
      const response = await axios.get(API_URL);
      setActivities(response.data);
    } catch (error) {
      console.error("Error fetching activities:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchMonthlyEmissions = async () => {
    try {
      const response = await axios.get(`${API_URL}/monthly`);

      setMonthlyEmissions(response.data.totalEmissions);
      setMonthlyActivityCount(response.data.activityCount);
      setMonthlyName(response.data.month);
    } catch (error) {
      console.error("Error fetching monthly emissions:", error);
    }
  };

  useEffect(() => {
    let isMounted = true;

    Promise.all([
      axios.get(API_URL),
      axios.get(`${API_URL}/monthly`),
    ])
      .then(([activitiesResponse, monthlyResponse]) => {
        if (!isMounted) return;

        setActivities(activitiesResponse.data);
        setMonthlyEmissions(monthlyResponse.data.totalEmissions);
        setMonthlyActivityCount(monthlyResponse.data.activityCount);
        setMonthlyName(monthlyResponse.data.month);
      })
      .catch((error) => {
        console.error("Error loading dashboard:", error);
      })
      .finally(() => {
        if (isMounted) {
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const handleCategoryChange = (newCategory) => {
    setCategory(newCategory);
    setActivity(activityOptions[newCategory][0].value);
  };

  const totalEmissions = activities.reduce(
    (total, item) => total + item.emissions,
    0
  );

  const categoryTotals = activities.reduce((totals, item) => {
    totals[item.category] =
      (totals[item.category] || 0) + item.emissions;
    return totals;
  }, {});

  const chartData = Object.keys(categoryTotals).map((item) => ({
    name: item.charAt(0).toUpperCase() + item.slice(1),
    value: Number(categoryTotals[item].toFixed(2)),
  }));

  const highestCategory = Object.entries(categoryTotals).sort(
    (a, b) => b[1] - a[1]
  )[0]?.[0];

  const personalizedSuggestion =
    suggestions[highestCategory] ||
    "Start logging your activities to receive personalized eco-friendly suggestions.";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    const selected = activityOptions[category].find(
      (item) => item.value === activity
    );

    const numericQuantity = Number(quantity);

    if (!Number.isFinite(numericQuantity) || numericQuantity <= 0.01) {
      setMessage("Quantity must be greater than 0.01.");
      return;
    }

    try {
      setSaving(true);

      await axios.post(API_URL, {
        category,
        activity,
        quantity: numericQuantity,
        unit: selected.unit,
      });

      setMessage("Activity saved successfully!");
      setQuantity("");

      await Promise.all([
        fetchActivities(),
        fetchMonthlyEmissions(),
      ]);
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Could not save activity."
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="app">
      <header className="header">
        <h1>EcoTrack 🌱</h1>
        <p>Track your carbon footprint. Build a greener tomorrow.</p>
      </header>

      <main className="container">
        <section className="summary-card">
          <p>Total Carbon Emissions</p>
          <h2>{totalEmissions.toFixed(2)} kg CO₂e</h2>
          <span>Based on your recorded activities</span>
        </section>

        <section className="monthly-card">
          <h2>{monthlyName || "Monthly"} Emissions</h2>
          <h3>{monthlyEmissions.toFixed(2)} kg CO₂e</h3>
          <p>
            {monthlyActivityCount} activities recorded this month
          </p>
        </section>

        <section className="form-section">
          <h2>Log a New Activity</h2>

          <form onSubmit={handleSubmit}>
            <label>Category</label>
            <select
              value={category}
              onChange={(e) => handleCategoryChange(e.target.value)}
            >
              <option value="transport">Transport</option>
              <option value="electricity">Electricity</option>
              <option value="food">Food</option>
              <option value="waste">Waste</option>
            </select>

            <label>Activity</label>
            <select
              value={activity}
              onChange={(e) => setActivity(e.target.value)}
            >
              {activityOptions[category].map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>

            <label>
              Quantity (
              {
                activityOptions[category].find(
                  (item) => item.value === activity
                ).unit
              }
              )
            </label>

            <input
              type="number"
              min="0.0100001"
              step="any"
              placeholder="Enter quantity"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              required
            />

            <button type="submit" disabled={saving}>
              {saving ? "Saving..." : "Save Activity"}
            </button>

            {message && <p className="form-message">{message}</p>}
          </form>
        </section>

        <section className="breakdown-section">
          <h2>Carbon Emissions Breakdown</h2>
          <p className="section-description">
            Understand which activities contribute most to your footprint.
          </p>

          <div className="breakdown-grid">
            {Object.keys(activityOptions).map((item) => (
              <div className="breakdown-card" key={item}>
                <h3>
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                </h3>

                <p>
                  {(categoryTotals[item] || 0).toFixed(2)}
                  <span> kg CO₂e</span>
                </p>

                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{
                      width:
                        totalEmissions > 0
                          ? `${((categoryTotals[item] || 0) /
                              totalEmissions) * 100}%`
                          : "0%",
                    }}
                  />
                </div>

                <small>
                  {totalEmissions > 0
                    ? `${(
                        ((categoryTotals[item] || 0) /
                          totalEmissions) *
                        100
                      ).toFixed(1)}% of total`
                    : "No activities yet"}
                </small>
              </div>
            ))}
          </div>
        </section>

        <section className="chart-section">
          <h2>Emissions Analytics</h2>
          <p className="section-description">
            Visual breakdown of your carbon footprint.
          </p>

          <div className="chart-container">
            {chartData.length === 0 ? (
              <p>No data available for the chart yet.</p>
            ) : (
              <ResponsiveContainer width="100%" height={320}>
                <PieChart>
                  <Pie
                    data={chartData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={105}
                    label
                  >
                    {chartData.map((entry, index) => (
                      <Cell
                        key={entry.name}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>
        </section>

        <section className="suggestion-section">
          <h2>Your Personalized Eco Tip 🌱</h2>
          <p>{personalizedSuggestion}</p>
        </section>

        <section className="activities-section">
          <h2>Your Activities</h2>

          {loading ? (
            <p>Loading activities...</p>
          ) : activities.length === 0 ? (
            <p>No activities recorded yet.</p>
          ) : (
            <div className="activity-list">
              {activities.map((item) => (
                <div className="activity-card" key={item._id}>
                  <div>
                    <h3>{item.activity.replace("_", " ")}</h3>
                    <p>{item.category}</p>
                    <small>
                      {item.quantity} {item.unit}
                    </small>
                  </div>
                  <strong>{item.emissions} kg CO₂e</strong>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
