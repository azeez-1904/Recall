import { lazy, Suspense } from 'react';
import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import UserNotRegisteredError from '@/components/UserNotRegisteredError';
import ScrollToTop from './components/ScrollToTop';
import { Navigate } from 'react-router-dom';
import ProtectedRoute from '@/components/ProtectedRoute';
import RouteFallback from '@/components/RouteFallback';

// Every route is its own chunk: the first screen only downloads the code it shows.
// The app shell, the reader, the upload parsers and the pilot charts each arrive
// when their page is opened, never on the way to it.
const Layout = lazy(() => import('@/components/Layout'));
const Home = lazy(() => import('@/pages/Home'));
const NeoLanding = lazy(() => import('@/pages/NeoLanding'));
const DesignGuide = lazy(() => import('@/pages/DesignGuide'));
const Today = lazy(() => import('@/pages/Today'));
const Shelf = lazy(() => import('@/pages/Shelf'));
const WorkPage = lazy(() => import('@/pages/WorkPage'));
const Listen = lazy(() => import('@/pages/Listen'));
const Notebook = lazy(() => import('@/pages/Notebook'));

const SessionRoom = lazy(() => import('@/pages/SessionRoom'));
const Checkin = lazy(() => import('@/pages/Checkin'));
const Demo = lazy(() => import('@/pages/Demo'));
const Analytics = lazy(() => import('@/pages/Analytics'));
const UploadBook = lazy(() => import('@/pages/UploadBook'));
const MyBook = lazy(() => import('@/pages/MyBook'));
const MyReader = lazy(() => import('@/pages/MyReader'));
const Settings = lazy(() => import('@/pages/Settings'));
const Profile = lazy(() => import('@/pages/Profile'));
const PublicProfile = lazy(() => import('@/pages/PublicProfile'));
const Login = lazy(() => import('@/pages/Login'));
const Register = lazy(() => import('@/pages/Register'));
const ForgotPassword = lazy(() => import('@/pages/ForgotPassword'));
const ResetPassword = lazy(() => import('@/pages/ResetPassword'));
const Mfa = lazy(() => import('@/pages/Mfa'));
const Privacy = lazy(() => import('@/pages/Privacy'));
const Terms = lazy(() => import('@/pages/Terms'));
const Contact = lazy(() => import('@/pages/Contact'));
const AuthenticatedApp = () => {
  const { isLoadingAuth, isLoadingPublicSettings, authError, navigateToLogin } = useAuth();

  // Show loading spinner while checking app public settings or auth
  if (isLoadingPublicSettings || isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-slate-200 border-t-slate-800 rounded-full animate-spin"></div>
      </div>
    );
  }

  // Handle authentication errors
  if (authError) {
    if (authError.type === 'user_not_registered') {
      return <UserNotRegisteredError />;
    } else if (authError.type === 'auth_required') {
      // Redirect to login automatically
      navigateToLogin();
      return null;
    }
  }

  // Render the main app
  return (
    <Suspense fallback={<RouteFallback />}>
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route path="/mfa" element={<Mfa />} />
      <Route path="/privacy" element={<Privacy />} />
      <Route path="/terms" element={<Terms />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/welcome" element={<NeoLanding />} />
      <Route path="/new" element={<NeoLanding />} />
      <Route path="/classic" element={<Home />} />
      <Route path="/new-try" element={<DesignGuide />} />
      <Route path="/coach" element={<Navigate to="/library" replace />} />
      <Route path="/book/:bookId" element={<Navigate to="/library" replace />} />
      <Route path="/u/:username" element={<PublicProfile />} />
      <Route element={<ProtectedRoute unauthenticatedElement={<Navigate to="/welcome" replace />} />}>
        <Route path="/listen/:workId/:index" element={<Listen />} />
        <Route path="/read/:bookId/:part" element={<MyReader />} />
        <Route element={<Layout />}>
          <Route path="/" element={<Today />} />
          <Route path="/library" element={<Shelf />} />
          <Route path="/work/:workId" element={<WorkPage />} />
          <Route path="/notebook" element={<Notebook />} />
          <Route path="/upload" element={<UploadBook />} />
          <Route path="/my/:bookId" element={<MyBook />} />
          <Route path="/session/:sessionId" element={<SessionRoom />} />
          <Route path="/checkin/:checkinId" element={<Checkin />} />
          <Route path="/demo" element={<Demo />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/profile" element={<Profile />} />
        </Route>
      </Route>
      <Route path="*" element={<PageNotFound />} />
    </Routes>
    </Suspense>
  );
};


function App() {

  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <Router>
          <ScrollToTop />
          <AuthenticatedApp />
        </Router>
        <Toaster />
      </QueryClientProvider>
    </AuthProvider>
  )
}

export default App
