
import React from "react";
import { Home, Users, BarChart, Settings } from "lucide-react";


function Sidebar() {
  return (
    <div className="w-64 bg-[#0A1A2F] text-white p-6">
      <h1 className="text-2xl font-bold mb-8">WebDev2</h1>


      <ul className="space-y-4">
        <li className="flex items-center gap-3 hover:bg-[#11263f] p-2 rounded cursor-pointer">
          <Home size={20} /> Dashboard
        </li>
        <li className="flex items-center gap-3 hover:bg-[#11263f] p-2 rounded cursor-pointer">
          <Users size={20} /> Users
        </li>
        <li className="flex items-center gap-3 hover:bg-[#11263f] p-2 rounded cursor-pointer">
          <BarChart size={20} /> Analytics
        </li>
        <li className="flex items-center gap-3 hover:bg-[#11263f] p-2 rounded cursor-pointer">
          <Settings size={20} /> Settings
        </li>
      </ul>
    </div>
  );
}


export default Sidebar;



