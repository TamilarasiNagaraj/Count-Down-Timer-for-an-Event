import React from "react";
import CountdownTimer from "./components/CountdownTimer";

export default function App() {
  return (
    <div style={{ fontFamily: "system-ui, Arial, sans-serif", marginTop: 40, textAlign: "center" }}>
      <h1>Event Countdown</h1>
      {/* Pass initialSeconds if you want different duration, e.g. 120 for 2 minutes */}
      <CountdownTimer initialSeconds={600} />
    </div>
  );
}
