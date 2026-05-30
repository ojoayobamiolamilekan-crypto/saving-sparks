import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'sonner';
import { StoreProvider } from './context/StoreContext';
import AppLayout from './components/layout/AppLayout';
import Dashboard from './pages/Dashboard';
import Savings from './pages/Savings';
import Transactions from './pages/Transactions';
import Profile from './pages/Profile';

function App() {
  return (
    <StoreProvider>
      <Router>
        <div className="min-h-screen bg-slate-200 flex justify-center items-center font-sans antialiased p-0 sm:p-4">
          <Routes>
            <Route element={<AppLayout />}>
              <Route path="/" element={<Dashboard />} />
              <Route path="/savings" element={<Savings />} />
              <Route path="/transactions" element={<Transactions />} />
              <Route path="/profile" element={<Profile />} />
            </Route>
          </Routes>
        </div>
        <Toaster position="top-center" richColors />
      </Router>
    </StoreProvider>
  );
}

export default App;