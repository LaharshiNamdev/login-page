import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import SignIn from "./pages/SignIn/SignIn";
import SignUp from "./pages/SignUp/SignUp";
import { GoogleOAuthProvider } from "@react-oauth/google";
import UserProfile from "./pages/User/UserProfile";

function App() {
  const clientId="608999658997-kk658t780b3ioolquh9gb6ouvgkr0g1g.apps.googleusercontent.com"
  
  return (
    <Router>
      <GoogleOAuthProvider clientId={clientId}>
        <Routes>
          <Route path="/" element={<Navigate to="/signin" />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
          
          <Route path="/profile" element={<UserProfile />} /> 
        </Routes>
      </GoogleOAuthProvider>
    </Router>
  );
}

export default App;
