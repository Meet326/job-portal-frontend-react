import { BrowserRouter as Router, Routes, Route, createBrowserRouter, BrowserRouter, RouterProvider } from 'react-router-dom';
import { useSelector } from 'react-redux';
import PrivateRoute from './componets/PrivateRoutes';
import { useLoadUserQuery } from './utils/authAPI';

// Common Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Contact from './pages/Contact';
import About from './pages/About';
import NotFound from './pages/NotFound';
import Layout from './layout/Layout';

import JobList from './pages/seeker/JobList';
import JobDetails from './pages/seeker/JobDetails';

// Job Seeker Pages
import SeekerProfile from './pages/seeker/SeekerProfile';
import MyApplications from './pages/seeker/MyApplications';

// Employer Pages
import EmployerProfile from './pages/employer/EmployerProfile';
import PostJob from './pages/employer/PostJob';
import MyJobs from './pages/employer/MyJobs';
import EditJob from './pages/employer/EditJob';
import Applications from './pages/employer/Applications';

// Admin Pages
import Dashboard from './pages/admin/Dashboard';
import Users from './pages/admin/Users';
import Jobs from './pages/admin/Jobs';
import Unauthorized from './componets/Unauthorized';
import Application from './pages/admin/Application'
import ViewJobApplications from './pages/employer/ViewJobApplications';

function App() {

  const user = useSelector((state) => state.authSlice.user);
  const { isLoading } = useLoadUserQuery();

  const router = createBrowserRouter([{
    path: "/",
    element: <Layout />,
    errorElement: <NotFound />,
    children: [

      // public routes
      { index: true, element: <Home /> },
      { path: "/about", element: <About /> },
      { path: "/joblist", element: <JobList /> },
      { path: "/contact", element: <Contact /> },
      { path: "/login", element: <Login /> },
      { path: "/signup", element: <Signup /> },
      { path: "/job-details/:jobId", element: <JobDetails /> },
      { path: "/unauthorized", element: <Unauthorized /> },

      // seeker routes
      {
        path: "/seeker/profile",
        element: (
          <PrivateRoute user={user} role="seeker" isLoading={isLoading}>
            <SeekerProfile />
          </PrivateRoute>
        ),
      },
      {
        path: "/seeker/my-applications",
        element: (
          <PrivateRoute user={user} role="seeker" isLoading={isLoading}>
            <MyApplications />
          </PrivateRoute>
        ),
      },

      // employer routes
      {
        path: "/employer/profile",
        element: (
          <PrivateRoute user={user} role="employer" isLoading={isLoading}>
            <EmployerProfile />
          </PrivateRoute>
        ),
      },
      {
        path: "/employer/post-job",
        element: (
          <PrivateRoute user={user} role="employer" isLoading={isLoading}>
            <PostJob />
          </PrivateRoute>
        ),
      },
      {
        path: "/employer/my-jobs",
        element: (
          <PrivateRoute user={user} role="employer" isLoading={isLoading}>
            <MyJobs />
          </PrivateRoute>
        ),
      },
      {
        path: "/employer/edit-jobs/:jobId",
        element: (
          <PrivateRoute user={user} role="employer" isLoading={isLoading}>
            <EditJob />
          </PrivateRoute>
        ),
      },
      {
        path: "/employer/applications",
        element: (
          <PrivateRoute user={user} role="employer" isLoading={isLoading}>
            <Applications />
          </PrivateRoute>
        ),
      },
      {
        path: "/employer/applications/:jobId",
        element: (
          <PrivateRoute user={user} role="employer" isLoading={isLoading}>
            <ViewJobApplications />
          </PrivateRoute>
        ),
      },

      // admin routes
      {
        path: "/admin/dashboard",
        element: (
          <PrivateRoute user={user} role="admin" isLoading={isLoading}>
            <Dashboard />
          </PrivateRoute>
        ),
      },
      {
        path: "/admin/jobs",
        element: (
          <PrivateRoute user={user} role="admin" isLoading={isLoading}>
            <Jobs />
          </PrivateRoute>
        ),
      },
      {
        path: "/admin/users",
        element: (
          <PrivateRoute user={user} role="admin" isLoading={isLoading}>
            <Users />
          </PrivateRoute>
        ),
      },
      {
        path: "/admin/application",
        element: (
          <PrivateRoute user={user} role="admin" isLoading={isLoading}>
            <Application />
          </PrivateRoute>
        ),
      },

    ]
  }])

  return (
    <RouterProvider router={router}>

    </RouterProvider>
  );
}

export default App;