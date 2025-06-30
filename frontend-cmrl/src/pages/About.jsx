import React from "react";

const teamMembers = [
  {
    name: "Priyaranjan D A",
    linkedin: "https://www.linkedin.com/in/priyaranjan-d-a-b436002a2/",
  },
  {
    name: "Praveen Somasundaram",
    linkedin: "https://www.linkedin.com/in/praveen-somasundaram2005?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
  },
  {
    name: "Pranav Ram",
    linkedin: "https://www.linkedin.com/in/pranav-ram-b6a6002a2?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_appe",
  },
];

const About = () => {
  return (
    <div
      className="min-h-screen bg-cover bg-center px-4 py-10"
      style={{ backgroundImage: `url("/bg1.png")` }} // ✅

    >
      {/* Welcome Banner */}
      <div className="flex justify-center mb-6">
        <div className="text-center text-5xl font-extrabold text-black drop-shadow-xl bg-indigo-200 inline-block px-8 py-4 rounded-xl">
          Welcome to Wheel Analyser !!
        </div>
      </div>

      {/* Tagline */}
      <div className="text-center bg-white p-4 rounded-xl max-w-4xl mx-auto text-lg font-bold shadow-md mb-10">
        AN ADVANCED VISUALIZATION AND INSPECTION TOOL BUILT TO MONITOR,
        ANALYZE, AND PREDICT METRO TRAIN WHEEL CONDITIONS AXLE-WISE. DESIGNED
        WITH SAFETY, EFFICIENCY, AND USABILITY IN MIND.
      </div>

      {/* Why Use This App */}
      <div className="bg-indigo-200 text-black max-w-5xl mx-auto rounded-xl p-6 mb-8 shadow-md">
        <h2 className="text-3xl font-black mb-4">Why Use This App?</h2>
        <ul className="list-disc pl-6 space-y-2 font-medium">
          <li>
            <strong>Axle-Level Precision:</strong> Real-time health monitoring
            for each wheel/axle using intuitive metrics.
          </li>
          <li>
            <strong>Multiple Data Visualizations:</strong> Radar, Heatmap, and
            Trend charts offer detailed comparisons.
          </li>
          <li>
            <strong>Live Alerts:</strong> Proactive alerts for abnormal wheels
            before failure.
          </li>
          <li>
            <strong>Workflow Friendly:</strong> Start from Train ID → Navigate
            to Axle → Analyze data visually.
          </li>
          <li>
            <strong>Before/After Insights:</strong> Understand changes across
            service runs.
          </li>
          <li>
            <strong>Engineer Friendly UI:</strong> Minimal clutter, maximum
            insights.
          </li>
        </ul>
      </div>

      {/* How to Use Section */}
      <div className="bg-indigo-200 text-black max-w-5xl mx-auto rounded-xl p-6 mb-8 shadow-md">
        <h2 className="text-3xl font-black mb-6">How to Use?</h2>
        <ul className="list-disc pl-6 space-y-5 font-medium">
          <li>
            <strong>Wheel Health Section:</strong>  
            Begin by searching a train using its ID (e.g., CMRLTR1–CMRLTR52). This brings up a modern transit-style map where each train is shown with its left/right orientation. By clicking a specific train, you're taken to an interactive timeline of that train’s axle conditions — before and after servicing — making it easy to detect anomalies visually.
          </li>
          <li>
            <strong>Alerts Section:</strong>  
            Automatically fetches predictions for all 52 trains. It filters and shows only the *upcoming replacements*, sorted by the nearest date. The table includes Train ID, Axle ID, Side (LH/RH), Replacement Date, Remaining Useful Life (RUL), and Installation Date — everything maintenance teams need at a glance.
          </li>
          <li>
            <strong>Prediction Section:</strong>  
            Each axle’s raw measurements (diameter, flange height, thickness, QR) are fed into a machine learning model. This returns predicted RUL (Remaining Useful Life), helping anticipate when an axle may need attention. The result is visualized using charts to track deterioration trends clearly.
          </li>
        </ul>
      </div>

      {/* Meet the Team */}
      <div className="bg-indigo-200 text-black max-w-5xl mx-auto rounded-xl p-6 shadow-md">
        <h2 className="text-3xl font-black text-center mb-6">Meet the Team</h2>
        <div className="flex justify-center gap-6 flex-wrap">
          {teamMembers.map((member, index) => (
            <a
              key={index}
              href={member.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white hover:bg-blue-100 transition-all duration-200 shadow-md rounded-lg p-4 w-64 text-center font-semibold text-lg"
            >
              {member.name}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
