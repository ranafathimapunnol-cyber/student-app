import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Login from "./pages/Login";
import StudentList from "./pages/StudentList";


const ProtectedRoute = ({
  children,
}: {
  children: React.ReactNode;
}) => {

  const token =
    localStorage.getItem("access_token");


  if (!token) {
    return <Navigate to="/login" replace />;
  }


  return children;
};


function App() {

  return (
    <BrowserRouter>

      <Routes>

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/students"
          element={
            <ProtectedRoute>
              <StudentList />
            </ProtectedRoute>
          }
        />

        <Route
          path="*"
          element={
            <Navigate
              to="/students"
              replace
            />
          }
        />

      </Routes>

    </BrowserRouter>
  );
}


export default App;
