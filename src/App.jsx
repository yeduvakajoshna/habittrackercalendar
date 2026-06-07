import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [habit, setHabit] = useState("");
  const [habits, setHabits] = useState([]);
const [showReport, setShowReport] = useState(false);
const [showWelcome, setShowWelcome] = useState(true);
 useEffect(() => {
  const savedHabits = localStorage.getItem("habits");

  if (savedHabits) {
    setHabits(JSON.parse(savedHabits));
  }
}, []);

useEffect(() => {
  if (habits.length > 0) {
    localStorage.setItem("habits", JSON.stringify(habits));
  }
}, [habits]);
  const addHabit = () => {
    if (!habit.trim()) return;

    setHabits([
      ...habits,
      {
        id: Date.now(),
        name: habit,
        completedDays: [],
      },
    ]);

    setHabit("");
  };

  const deleteHabit = (id) => {
    setHabits(habits.filter((h) => h.id !== id));
  };
const totalCompleted = habits.reduce(
  (sum, h) => sum + h.completedDays.length,
  0
);

const totalPossible = habits.length * 31;

const percentage =
  totalPossible > 0
    ? Math.round((totalCompleted / totalPossible) * 100)
    : 0;

const bestHabit =
  habits.length > 0
    ? habits.reduce((a, b) =>
        a.completedDays.length > b.completedDays.length ? a : b
      )
    : null;
    let grade = "";

if (percentage >= 90) {
  grade = "A+";
} else if (percentage >= 80) {
  grade = "A";
} else if (percentage >= 70) {
  grade = "B";
} else if (percentage >= 60) {
  grade = "C";
} else {
  grade = "Needs Improvement";
}
let badge = "";

if (percentage >= 90) {
  badge = "🏆 Gold Badge";
} else if (percentage >= 70) {
  badge = "🥈 Silver Badge";
} else {
  badge = "🥉 Bronze Badge";
}
  const toggleDay = (id, day) => {
    setHabits(
      habits.map((h) =>
        h.id === id
          ? {
              ...h,
              completedDays: h.completedDays.includes(day)
                ? h.completedDays.filter((d) => d !== day)
                : [...h.completedDays, day],
            }
          : h
      )
    );
  };
  if (showWelcome) {
  return (
    <div className="container">
      <div className="card welcome-card">
        <h1>🌟 Welcome to HabitMaster</h1>

        <p>
          Build better habits, track your progress,
          earn badges, and improve every month!
        </p>

        <button
          className="start-btn"
          onClick={() => setShowWelcome(false)}
        >
          Start Tracking 🚀
        </button>
      </div>
    </div>
  );
}
if (showReport) {
  return (
    <div className="container">
      <div className="card">
        <h1>📊 Monthly Performance Report</h1>
        <h2>🏆 Grade: {grade}</h2>
        <h2 className="badge">{badge}</h2>

        <h3>Total Habits: {habits.length}</h3>

        <h3>Total Completed Days: {totalCompleted}</h3>

        <h3>Completion Rate: {percentage}%</h3>

        <h3>
          🏆 Best Habit: {bestHabit ? bestHabit.name : "No Habits"}
        </h3>

        <p>
          {percentage >= 80
            ? "Excellent! You were very consistent this month."
            : percentage >= 50
            ? "Good work! Keep improving your habits."
            : "Try to stay more consistent next month."}
        </p>
        <div className="final-message">
  <h2>🎉 Congratulations!</h2>

  <p>
    Thank you for using HabitMaster.
  </p>

  <p>
    Success is built one day at a time.
    Keep tracking your habits and continue improving!
  </p>

  <h3>🎯 Next Month Goal</h3>

  <p>
    Reach a higher completion rate and maintain your streak.
  </p>
</div>
<div className="report-buttons">
  <button
    onClick={() => {
      setShowReport(false);
      setShowWelcome(true);
    }}
  >
    🏠 Back to Home
  </button>

  <button onClick={() => setShowReport(false)}>
    ⬅ Back to Habit Tracker
  </button>
</div>
      </div>
    </div>
  );
}
  return (
    <div className="container">
      <div className="card">
        <h1>🌟 Habit Tracker Calendar</h1>

        <div className="input-box">
          <input
            type="text"
            placeholder="Enter habit..."
            value={habit}
            onChange={(e) => setHabit(e.target.value)}
          />
          <button onClick={addHabit}>Add</button>
        </div>

        <div className="dashboard">
  <div className="dashboard-card">
    <h3>{habits.length}</h3>
    <p>Total Habits</p>
  </div>

  <div className="dashboard-card">
    <h3>
      {habits.reduce(
        (total, h) => total + h.completedDays.length,
        0
      )}
    </h3>
    <p>Completed Days</p>
  </div>

  <div className="dashboard-card">
    <h3>
      {Math.max(
        0,
        ...habits.map((h) => h.completedDays.length)
      )}
    </h3>
    <p>Best Streak</p>
  </div>
</div>

        {habits.map((h) => (
          <div key={h.id} className="habit-card">
            <div className="habit-header">
              <h3>{h.name}</h3>
              <button
                className="delete-btn"
                onClick={() => deleteHabit(h.id)}
              >
                Delete
              </button>
            </div>

           <p>Completed: {h.completedDays.length}/31 Days</p>

<p className="streak">
  🔥 Streak: {h.completedDays.length} Days
</p>

<div className="progress-bar">
  <div
    className="progress-fill"
    style={{
      width: `${(h.completedDays.length / 31) * 100}%`,
    }}
  ></div>
</div>

<p>
  Progress: {Math.round((h.completedDays.length / 31) * 100)}%
</p>

<div className="calendar">
              {[...Array(31)].map((_, i) => {
                const day = i + 1;

                return (
                  <div
                    key={day}
                    className={
                      h.completedDays.includes(day)
                        ? "day active"
                        : "day"
                    }
                    onClick={() => toggleDay(h.id, day)}
                  >
                    {day}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
        <div className="navigation-buttons">
  <button
    className="back-btn"
    onClick={() => setShowWelcome(true)}
  >
    ⬅ Welcome
  </button>

  <button
    className="next-btn"
    onClick={() => setShowReport(true)}
  >
    Next ➡
  </button>
</div>
      </div>
    </div>
  );
}

export default App;