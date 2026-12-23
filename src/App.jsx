import { Routes, Route, Navigate, Link } from 'react-router-dom';
import Layout from './components/Layout.jsx';

function Login() {
  return <h1>Login</h1>;
}

function Register() {
  return <h1>Register</h1>;
}

function CompanionsList() {
  return (
    <div>
      <h1>My Companions</h1>
      <Link to="/companions/abc123">View companion abc123</Link>
    </div>
  );
}

function CreateCompanion() {
  return <h1>Create Companion</h1>;
}

function CompanionDetails() {
  return <h1>Companion Details</h1>;
}

function EditCompanion() {
  return <h1>Edit Companion</h1>;
}

function Profile() {
  return <h1>Profile</h1>;
}

function NotFound() {
  return (
    <div>
      <h1>Page Not Found</h1>
      <p>We couldn't find the page you're looking for.</p>
      <Link to="/companions">Back to My Companions</Link>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/companions" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route element={<Layout />}>
        <Route path="/companions" element={<CompanionsList />} />
        <Route path="/companions/new" element={<CreateCompanion />} />
        <Route path="/companions/:id" element={<CompanionDetails />} />
        <Route path="/companions/:id/edit" element={<EditCompanion />} />
        <Route path="/profile" element={<Profile />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;