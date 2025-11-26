// App.jsx
import React from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";

function App() {
  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 p-6 bg-gray-50">
          <h2 className="text-2xl font-bold">Welcome to WebDev2!</h2>
        </main>
      </div>
    </div>
  );
}

export default App;
