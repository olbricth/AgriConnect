import React from "react";
import { Menu, Bell, Search } from "lucide-react";


function Header() {
  return (
    <div className="flex items-center justify-between bg-white px-6 py-4 shadow">
      <div className="flex items-center gap-3">
        <Menu size={24} className="cursor-pointer" />


        <div className="relative">
          <input
            type="text"
            placeholder="Search..."
            className="border rounded-lg px-4 py-2 pl-10 w-72"
          />
          <Search size={18} className="absolute left-3 top-2.5 text-gray-500" />
        </div>
      </div>


      <div className="flex items-center gap-5">
        <Bell size={22} className="cursor-pointer" />
        <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-semibold">
          JD
        </div>
      </div>
    </div>
  );
}


export default Header;


