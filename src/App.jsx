import React from "react";
import { useState } from "react";

// import Sidebar from "./components/Sidebar";
import ChatWindow from "./components/ChatWindow";

export default function App() {
  return (
    <div className="flex">
      {/* <Sidebar /> */}
      <div className="flex-1">
        <ChatWindow />
      </div>
    </div>
  );
}
