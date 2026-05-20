import { Navigate, Route, Routes } from "react-router-dom";
import { AppLayout } from "./components/layout/AppLayout";
import { ProtectedRoute } from "./components/layout/ProtectedRoute";
import { Agents } from "./pages/Agents";
import { Analytics } from "./pages/Analytics";
import { AuthPage } from "./pages/Auth";
import { Commissions } from "./pages/Commissions";
import { Dashboard } from "./pages/Dashboard";
import { Leads } from "./pages/Leads";
import { Notifications } from "./pages/Notifications";
import { Pipeline } from "./pages/Pipeline";
import { Scripts } from "./pages/Scripts";
import { Settings } from "./pages/Settings";

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<AuthPage mode="login" />} />
      <Route path="/register" element={<AuthPage mode="register" />} />
      <Route
        element={(
          <ProtectedRoute>
            <AppLayout />
          </ProtectedRoute>
        )}
      >
        <Route index element={<Dashboard />} />
        <Route path="leads" element={<Leads />} />
        <Route path="pipeline" element={<Pipeline />} />
        <Route path="agents" element={<Agents />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="commissions" element={<Commissions />} />
        <Route path="scripts" element={<Scripts />} />
        <Route path="notifications" element={<Notifications />} />
        <Route path="settings" element={<Settings />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
