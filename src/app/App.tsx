import { HashRouter, Navigate, Route, Routes } from 'react-router';
import { Layout } from '@/app/Layout';
import { ProgressProvider } from '@/app/ProgressProvider';
import { Home } from '@/app/routes/Home';

export function App() {
  return (
    <HashRouter>
      <ProgressProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </ProgressProvider>
    </HashRouter>
  );
}
