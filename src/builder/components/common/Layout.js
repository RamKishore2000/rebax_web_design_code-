// Layout.js
import React from "react";
import LeftNav from "./LeftNav";
import TopNav from "./TopNav";
import "../../assets/styles/dashboard.css";

export default function Layout({ children }) {
  return (
    <div className="d-flex">
      <LeftNav />
      <div className="main-content flex-grow-1">
        <TopNav />
        {children}
      </div>
    </div>
  );
}
