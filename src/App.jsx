import { BrowserRouter, Routes, Route } from "react-router-dom";
import {
  About,
  Dashboard,
  Faq,
  Onboarding,
  Privacy,
  Products,
  Profile,
  SignIn,
  SignUp,
  ContactUs,
  TeamManagement,
  Terms,
  Transaction,
} from "./page";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="sign-in" element={<SignIn />} />
        <Route path="sign-up" element={<SignUp />} />
        <Route path="onboarding" element={<Onboarding />} />
        <Route path="/" element={<Dashboard />} />
        <Route path="products" element={<Products />} />
        <Route path="team-management" element={<TeamManagement />} />
        <Route path="transaction" element={<Transaction />} />
        <Route path="profile" element={<Profile />} />
        <Route path="faq" element={<Faq />} />
        <Route path="terms" element={<Terms />} />
        <Route path="privacy" element={<Privacy />} />
        <Route path="about" element={<About />} />
        <Route path="contact-us" element={<ContactUs />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
