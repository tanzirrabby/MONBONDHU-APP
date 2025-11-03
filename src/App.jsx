import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import { Suspense, lazy } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import ErrorBoundary from "./components/ErrorBoundary";
import "./App.css";

// Lazy load components
const MoodCheckIn = lazy(() => import("./components/MoodCheckIn"));
const HealthMap = lazy(() => import("./components/HealthMap"));
const HelpRequest = lazy(() => import("./components/HelpRequest"));
const HealthTips = lazy(() => import("./components/HealthTips"));
const HealthTracker = lazy(() => import("./components/HealthTracker"));
const SymptomGuide = lazy(() => import("./components/SymptomGuide"));
const CommunityEvents = lazy(() => import("./components/CommunityEvents"));
const VolunteerDirectory = lazy(() => import("./components/VolunteerDirectory"));
const HealthDataExport = lazy(() => import("./components/HealthDataExport"));
const VoiceAssistant = lazy(() => import("./components/VoiceAssistant"));

// Query Client for React Query
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
      staleTime: 5 * 60 * 1000,
    },
  },
});

// Fancy loading spinner for Suspense
function LoadingFallback() {
  return <div className="loading"></div>;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ErrorBoundary>
        <BrowserRouter>
          <nav>
            <NavLink to="/" end className="nav-link">
              Home
            </NavLink>
            <NavLink to="/mood" className="nav-link">
              Mood
            </NavLink>
            <NavLink to="/map" className="nav-link">
              Map
            </NavLink>
            <NavLink to="/help" className="nav-link">
              Help Request
            </NavLink>
            <NavLink to="/tips" className="nav-link">
              Tips
            </NavLink>
            <NavLink to="/tracker" className="nav-link">
              Tracker
            </NavLink>
            <NavLink to="/symptoms" className="nav-link">
              Symptoms
            </NavLink>
            <NavLink to="/events" className="nav-link">
              Events
            </NavLink>
            <NavLink to="/volunteers" className="nav-link">
              Volunteers
            </NavLink>
            <NavLink to="/export" className="nav-link">
              Data Export
            </NavLink>
            <NavLink to="/voice" className="nav-link">
              Voice Assistant
            </NavLink>
          </nav>
          <main>
            <Suspense fallback={<LoadingFallback />}>
              <Routes>
                <Route
                  path="/"
                  element={
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                        alignItems: "center",
                        minHeight: "70vh",
                      }}
                    >
                      <h1
                        style={{
                          color: "#009e60",
                          fontSize: "3rem",
                          fontWeight: "bold",
                          marginBottom: "1rem",
                          letterSpacing: ".02em",
                          textAlign: "center",
                        }}
                      >
                        Welcome to <span style={{ color: "#009e60" }}>MonBondhu</span>
                      </h1>
                      <div
                        style={{
                          background: "#fff",
                          padding: "2rem 2.5rem",
                          borderRadius: "24px",
                          boxShadow: "0 8px 32px rgba(0,158,96,0.07)",
                          margin: "1rem 0",
                          maxWidth: "600px",
                          textAlign: "center",
                        }}
                      >
                        <p style={{ fontSize: "1.25rem", color: "#222", marginBottom: "1.2rem" }}>
                          Your community health navigator for rural Bangladesh.
                        </p>
                        <p style={{ fontSize: "1.1rem", color: "#444", marginBottom: "0.8rem" }}>
                          Explore mood check-in, health maps, tips, volunteer support, and more.
                        </p>
                        <p style={{ color: "#595C5C", fontWeight: "500" }}>
                          Designed for privacy, mobile-friendliness, and easy access!
                        </p>
                      </div>
                    </div>
                  }
                />
                <Route path="/mood" element={<MoodCheckIn />} />
                <Route path="/map" element={<HealthMap />} />
                <Route path="/help" element={<HelpRequest />} />
                <Route path="/tips" element={<HealthTips />} />
                <Route path="/tracker" element={<HealthTracker />} />
                <Route path="/symptoms" element={<SymptomGuide />} />
                <Route path="/events" element={<CommunityEvents />} />
                <Route path="/volunteers" element={<VolunteerDirectory />} />
                <Route path="/export" element={<HealthDataExport />} />
                <Route path="/voice" element={<VoiceAssistant />} />
              </Routes>
            </Suspense>
          </main>
        </BrowserRouter>
      </ErrorBoundary>
    </QueryClientProvider>
  );
}

export default App;
