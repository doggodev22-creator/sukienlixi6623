import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import { ProtectedRoute } from "./components/auth/ProtectedRoute";
import Login from "./screens/Login";
import Home from "./screens/Home";
import { Slide } from "./screens/Slide";
import AdminLayout from "./layouts/AdminLayout";
import Admin from "./screens/Admin/Admin";
import PrizeManagement from "./screens/Admin/PrizeManagement";

function App(): JSX.Element {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<Login />} />

            {/* Public Landing Page */}
            <Route path="/" element={<Slide />} />

            {/* Protected Dashboard */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Home />
                </ProtectedRoute>
              }
            />

            {/* Admin Routes - chỉ dành cho admin và superadmin */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute requiredRole="admin">
                  <AdminLayout />
                </ProtectedRoute>
              }
            >
              <Route path="users" element={<Admin />} />
              <Route path="prizes" element={<PrizeManagement />} />
              <Route
                path="lobbies"
                element={
                  <div className="p-6">
                    <h1>Lobby Management</h1>
                    <p>Coming soon...</p>
                  </div>
                }
              />
              <Route
                path="games"
                element={
                  <div className="p-6">
                    <h1>Game Management</h1>
                    <p>Coming soon...</p>
                  </div>
                }
              />
              <Route index element={<Navigate to="/admin/users" replace />} />
            </Route>

            {/* Game Route - dành cho tất cả user đã đăng nhập */}
            <Route
              path="/game"
              element={
                <ProtectedRoute>
                  <div className="min-h-screen bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center">
                    <div className="text-center bg-white rounded-2xl p-8 shadow-2xl max-w-md mx-4">
                      <div className="text-6xl mb-4">🎁</div>
                      <h1 className="text-2xl font-bold text-gray-900 mb-4">
                        Rút Lì Xì
                      </h1>
                      <p className="text-gray-600 mb-6">
                        Chức năng rút lì xì đang được phát triển...
                      </p>
                      <button
                        onClick={() => window.history.back()}
                        className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-200"
                      >
                        Quay lại
                      </button>
                    </div>
                  </div>
                </ProtectedRoute>
              }
            />

            {/* Test Route - để debug routing */}
            <Route
              path="/test"
              element={
                <div className="min-h-screen bg-blue-500 flex items-center justify-center">
                  <div className="text-center bg-white p-8 rounded-lg">
                    <h1 className="text-2xl font-bold text-blue-600">
                      TEST ROUTE
                    </h1>
                    <p>Path: {window.location.pathname}</p>
                    <button
                      onClick={() => window.history.back()}
                      className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
                    >
                      Quay lại
                    </button>
                  </div>
                </div>
              }
            />

            {/* Catch all - redirect to landing page */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
