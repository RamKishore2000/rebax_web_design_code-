import React from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from "recharts";
import "../../assets/styles/SourceAnalytics.css";

export default function SourceAnalytics({ data }) {
  return (
    <div className="card mb-4 analytics-card">
      <div className="card-body">
        <h5 className="fw-bold">Source Analytics</h5>
        <p className="text-muted small">Jan 2025 – Dec 2025</p>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="acres" stackId="a" fill="#2196f3" name="99 Acres" />
            <Bar dataKey="magic" stackId="a" fill="#f44336" name="Magic Bricks" />
            <Bar dataKey="google" stackId="a" fill="#ff9800" name="Google" />
            <Bar dataKey="facebook" stackId="a" fill="#3f51b5" name="Facebook" />
            <Bar dataKey="housing" stackId="a" fill="#ffeb3b" name="Housing" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
