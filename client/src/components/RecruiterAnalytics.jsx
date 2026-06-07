import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";

import { Pie } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
);

function RecruiterAnalytics({
  applicants
}) {
  const applied = applicants.filter(
    app => app.status === "Applied"
  ).length;

  const selected = applicants.filter(
    app => app.status === "Selected"
  ).length;

  const rejected = applicants.filter(
    app => app.status === "Rejected"
  ).length;

  const data = {
    labels: [
      "Applied",
      "Selected",
      "Rejected"
    ],
    datasets: [
      {
        data: [
          applied,
          selected,
          rejected
        ]
      }
    ]
  };

  return (
    <div className="analytics-card">
      <h2>Recruitment Analytics</h2>
      <Pie data={data} />
    </div>
  );
}

export default RecruiterAnalytics;