import React from "react";
import Sidebaar from "./Sidebaar";

const DashboardLayout = ({ children }) => {
  return (
    <div className="flex">
      <Sidebaar />

      <main className="ml-64 w-full bg-gray-50 min-h-screen p-6">
        {children}
      </main>
    </div>
  );
};

export default DashboardLayout;
