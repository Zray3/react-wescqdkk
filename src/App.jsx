import { useState } from "react";
import { C } from "./theme";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import HomeView from "./views/HomeView";
import ChatsView from "./views/ChatsView";
import SchoolView from "./views/SchoolView";
import ProfileView from "./views/ProfileView";
import React from "react";

export default function App() {
  const [page, setPage] = useState("home");
  const [feedFilter, setFeedFilter] = useState("For You");

  const nopad = page === "chats";

  return (
    <div style={{
      display: "flex", height: "100vh", width: "100vw",
      background: C.bgDark, color: C.textPrimary,
      fontFamily: "'Segoe UI', system-ui, -apple-system, sans-serif",
      overflow: "hidden",
    }}>
      <Sidebar page={page} onNav={setPage} />

      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <Topbar page={page} feedFilter={feedFilter} setFeedFilter={setFeedFilter} />

        <main style={{
          flex: 1,
          overflow: "hidden",
          padding: nopad ? 0 : 18,
          display: "flex",
          flexDirection: "column",
        }}>
          {page === "home"    && <HomeView feedFilter={feedFilter} />}
          {page === "chats"   && <ChatsView />}
          {page === "school"  && <SchoolView />}
          {page === "profile" && <ProfileView />}
        </main>
      </div>
    </div>
  );
}