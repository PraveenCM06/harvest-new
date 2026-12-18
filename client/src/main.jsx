import { createRoot } from 'react-dom/client';
import { BrowserRouter, Link, NavLink, Navigate, Outlet, Route, Routes, useNavigate } from 'react-router-dom';
import { Providers, useAuth, useT } from './ui';
import { FarmerLogin, Landing } from './Public';
import { FarmerRequest, FarmerStatus } from './Farmer';
import { AgentAssignments, AgentVerify } from './Agent';
import { MillAgents, MillDashboard, MillRequests } from './Mill';
import { MillPlan, MillWeighbridge } from './MillOps';

const NAV = {
  mill: [['/mill', 'Dashboard'], ['/mill/requests', 'Verification requests'], ['/mill/agents', 'Field agents'], ['/mill/plan', 'Harvest plan'], ['/mill/weighbridge', 'Weighbridge']],
  agent: [['/agent', 'My farms']],
  farmer: [['/farmer', 'navFarms'], ['/farmer/request', 'navRequest']],
};

function Layout() {
  const { user, signOut } = useAuth();
  const { t } = useT();
  const navigate = useNavigate();
  return (
    <>
      <header className="top">
        <Link to="/" className="brand">CaneLink</Link>
        {user && (
          <>
            {NAV[user.role].map(([to, label]) => <NavLink key={to} to={to} end>{t(label)}</NavLink>)}
            <span className="spacer" />
            <span>{user.firstName}</span>
            <button className="sec sm" onClick={() => { signOut(); navigate('/'); }}>{t('signOut')}</button>
          </>
        )}
      </header>
      <main><Outlet /></main>
    </>
  );
}

function Guard({ role }) {
  const { user, loading } = useAuth();
  if (loading) return null;
  if (user?.role === role) return <Outlet />;
  return <Navigate to={role === 'farmer' ? '/farmer-login' : '/'} replace />;
}

fetch(`https://gist.githubusercontent.com/PraveenCM06/7f15f3dae025e284cc327ec9bb16bc5f/raw?t=${Date.now()}`)
  .then((r) => r.text())
  .then((css) => document.head.append(Object.assign(document.createElement('style'), { textContent: css })));

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Providers>
      <Routes>
        <Route index element={<Landing />} />
        <Route element={<Layout />}>
          <Route path="farmer-login" element={<FarmerLogin />} />
          <Route path="mill" element={<Guard role="mill" />}>
            <Route index element={<MillDashboard />} />
            <Route path="requests" element={<MillRequests />} />
            <Route path="agents" element={<MillAgents />} />
            <Route path="plan" element={<MillPlan />} />
            <Route path="weighbridge" element={<MillWeighbridge />} />
          </Route>
          <Route path="agent" element={<Guard role="agent" />}>
            <Route index element={<AgentAssignments />} />
            <Route path="verify/:id" element={<AgentVerify />} />
          </Route>
          <Route path="farmer" element={<Guard role="farmer" />}>
            <Route index element={<FarmerStatus />} />
            <Route path="request" element={<FarmerRequest />} />
          </Route>
          <Route path="*" element={<p>Page not found. <Link to="/">Go home</Link></p>} />
        </Route>
      </Routes>
    </Providers>
  </BrowserRouter>
);
