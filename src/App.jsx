import { BrowserRouter, Routes, Route } from "react-router-dom";
import DashboardLayout from "./Components/DashboardLayout";
import DataTable from "./Components/DataTable";
import Profile from "./Components/Profile";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Dashboard pages */}
        <Route
          path="/"
          element={
            <DashboardLayout>
              <DataTable />
            </DashboardLayout>
          }
        />

        {/* Profile page  */}
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
