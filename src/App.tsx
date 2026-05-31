import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import NotesLibrary from './pages/NotesLibrary';
import UploadNotes from './pages/UploadNotes';
import Dashboard from './pages/Dashboard';
import AuthPage from './pages/AuthPage';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="notes" element={<NotesLibrary />} />
          <Route path="upload" element={<UploadNotes />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="auth" element={<AuthPage />} />
        </Route>
      </Routes>
    </Router>
  );
}
