import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider } from '@mui/material/styles';

import LoginPage from '~/pages/login-page';
import HomePage from '~/pages/home-page';
import JobApplicationsNew from '~/pages/job-applications/new';
import JobApplicationsShowPage from '~/pages/job-applications/show';
import RecruitersIndexPage from '~/pages/recruiters/index';
import RecruitersNewPage from '~/pages/recruiters/new';
import RecruitersShowPage from '~/pages/recruiters/show';
import QuestionsIndexPage from '~/pages/questions/index';
import AuthContainer from '~/components/auth-container';
import NavBar from '~/components/nav-bar';

import theme from '~/styles/mui-theme';

// import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

const queryClient = new QueryClient();

function App() {
  const authRoutes = (
    <AuthContainer>
      <NavBar />
      <Routes>
        <Route path="/"></Route>
        <Route index element={<HomePage />} />
        <Route path="job-applications">
          <Route path="new" element={<JobApplicationsNew />} />
          <Route path=":id" element={<JobApplicationsShowPage />} />
        </Route>
        <Route path="recruiters">
          <Route index element={<RecruitersIndexPage />} />
          <Route path="new" element={<RecruitersNewPage />} />
          <Route path=":id" element={<RecruitersShowPage />} />
        </Route>
        <Route path="questions">
          <Route index element={<QuestionsIndexPage />} />
        </Route>
      </Routes>
    </AuthContainer>
  );

  return (
    <ThemeProvider theme={theme} defaultMode="system" storageManager={null}>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <Routes>
            <Route path="*" element={authRoutes} />
            <Route path="/login" element={<LoginPage />} />
          </Routes>
        </BrowserRouter>
      </QueryClientProvider>
    </ThemeProvider>
  );
}

export default App;
