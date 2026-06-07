function Feedback({ habits }) {
  const totalCompleted = habits.reduce(
    (sum, h) => sum + h.completedDays.length,
    0
  );

  const totalPossible = habits.length * 31;

  const percentage =
    totalPossible > 0
      ? Math.round((totalCompleted / totalPossible) * 100)
      : 0;

  let feedback = "";

  if (percentage >= 80)
    feedback = "🏆 Excellent! Keep it up.";
  else if (percentage >= 50)
    feedback = "👍 Good progress. Stay consistent.";
  else
    feedback = "💪 Try to improve next month.";

  return (
    <div className="card">
      <h1>Monthly Feedback</h1>

      <h3>Total Habits: {habits.length}</h3>

      <h3>Total Completed Days: {totalCompleted}</h3>

      <h3>Completion Rate: {percentage}%</h3>

      <p>{feedback}</p>
    </div>
  );
}

export default Feedback;