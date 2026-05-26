import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";

/* ================= ADMIN PAGES ================= */

import Dashboard from "./pages/Dashboard";
import Students from "./pages/Students";
import Profile from "./pages/Profile";
import Attendance from "./pages/Attendance";
import Marks from "./pages/Marks";
import Fees from "./pages/Fees";
import Reports from "./pages/Reports";

/* ================= STUDENT PAGES ================= */

import StudentDashboard from "./pages/StudentDashboard";
import StudentAttendance from "./pages/StudentAttendance";
import StudentMarks from "./pages/StudentMarks";
import StudentFees from "./pages/StudentFees";
import StudentProfile from "./pages/StudentProfile";

function App() {

  return (

    <BrowserRouter>

      <Routes>

        {/* ================= LOGIN ================= */}

        <Route
          path="/"
          element={<Login />}
        />

        {/* ================= ADMIN ROUTES ================= */}

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/students"
          element={<Students />}
        />

        <Route
          path="/attendance"
          element={<Attendance />}
        />

        <Route
          path="/marks"
          element={<Marks />}
        />

        <Route
          path="/fees"
          element={<Fees />}
        />

        <Route
          path="/reports"
          element={<Reports />}
        />

        <Route
          path="/profile"
          element={<Profile />}
        />

        {/* ================= STUDENT ROUTES ================= */}

        <Route
          path="/student-dashboard"
          element={<StudentDashboard />}
        />

        <Route
          path="/student-attendance"
          element={<StudentAttendance />}
        />

        <Route
          path="/student-marks"
          element={<StudentMarks />}
        />

        <Route
          path="/student-fees"
          element={<StudentFees />}
        />

        <Route
          path="/student-profile"
          element={<StudentProfile />}
        />

      </Routes>

    </BrowserRouter>

  );
}

export default App;