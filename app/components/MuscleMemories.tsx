export default function MuscleMemories() {
  return (
    <div style={{ maxWidth: 480, margin: "0 auto", padding: 16, fontFamily: "sans-serif" }}>
      <h1>Hi Aastha 🔥</h1>
      <p>Next workout: <strong>Shoulders</strong></p>
      <button>Start Workout</button>
      <hr />
      <h2>Stats</h2>
      <p>🔥 Streak: 23 days</p>
      <p>🏋️ Total Workouts: 127</p>
      <p>🏆 This Week: 3/7</p>
      <hr />
      <h2>This Week</h2>
      <ul>
        <li>✅ Monday — Chest & Triceps</li>
        <li>✅ Tuesday — Back & Biceps</li>
        <li>✅ Wednesday — Legs</li>
        <li>⬜ Thursday — Shoulders (Up Next)</li>
        <li>⬜ Friday — Abs & Core</li>
        <li>⬜ Saturday — Full Body</li>
        <li>😴 Sunday — Rest Day</li>
      </ul>
      <hr />
      <h2>Recent Sessions</h2>
      <ul>
        <li>Bench Press — 4 × 12 · 125 lbs — Today</li>
        <li>Deadlifts — 5 × 8 · 225 lbs — Yesterday</li>
        <li>Squats — 4 × 10 · 185 lbs — 2 days ago</li>
      </ul>
    </div>
  );
}
