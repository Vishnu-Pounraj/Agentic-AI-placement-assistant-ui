import React, { Suspense, lazy } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";

const AnalyticsPage = lazy(() => import("./pages/AnalyticsPage"));
const AptitudeTestPage = lazy(() => import("./pages/AptitudeTestPage"));
const AuthPage = lazy(() => import("./pages/AuthPage"));
const BilingualChatPage = lazy(() => import("./pages/BilingualChatPage"));
const CompanyPrepPage = lazy(() => import("./pages/CompanyPrepPage"));
const DashboardPage = lazy(() => import("./pages/DashboardPage"));
const GamificationPage = lazy(() => import("./pages/GamificationPage"));
const JobMatcherPage = lazy(() => import("./pages/JobMatcherPage"));
const JobTrackerPage = lazy(() => import("./pages/JobTrackerPage"));
const LeaderboardPage = lazy(() => import("./pages/LeaderboardPage"));
const McqArenaPage = lazy(() => import("./pages/McqArenaPage"));
const MockInterviewPage = lazy(() => import("./pages/MockInterviewPage"));
const ProfilePage = lazy(() => import("./pages/ProfilePage"));
const ResumeLabPage = lazy(() => import("./pages/ResumeLabPage"));
const RoadmapPage = lazy(() => import("./pages/RoadmapPage"));

function PageFallback() {
  return (
    <div style={{ display: "grid", placeItems: "center", minHeight: "50vh" }}>
      <div className="pp-row">
        <div className="pp-spinner pp-spinner-dark" />
        <span>Loading...</span>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Suspense fallback={<PageFallback />}>
      <Routes>
        <Route path="/auth" element={<AuthPage />} />
        <Route
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route path="/" element={<DashboardPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/resumes" element={<ResumeLabPage />} />
          <Route path="/jobs" element={<JobMatcherPage />} />
          <Route path="/roadmap" element={<RoadmapPage />} />
          <Route path="/mcq" element={<McqArenaPage />} />
          <Route path="/aptitude" element={<AptitudeTestPage />} />
          <Route path="/company" element={<CompanyPrepPage />} />
          <Route path="/interview" element={<MockInterviewPage />} />
          <Route path="/chat" element={<BilingualChatPage />} />
          <Route path="/gamification" element={<GamificationPage />} />
          <Route path="/leaderboard" element={<LeaderboardPage />} />
          <Route path="/tracker" element={<JobTrackerPage />} />
          <Route path="/analytics" element={<AnalyticsPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
}
