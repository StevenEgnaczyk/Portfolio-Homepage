import React, { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter as Router, Link, Route, Routes, useLocation } from 'react-router';
import ReactGA from 'react-ga4';
import HomePage from './screens/HomePage.jsx';
import { GraphDataProvider } from './screens/LockedIn/GraphDataContext';

const NBA_API = lazy(() => import('./screens/NBA-API/NBA-API'));
const LockedIn = lazy(() => import('./screens/LockedIn/LockedIn.jsx'));

function Analytics() {
  const { pathname } = useLocation();

  useEffect(() => {
    ReactGA.initialize('G-62M60FY37N', { gtagOptions: { send_page_view: false } });
  }, []);

  useEffect(() => {
    const routePath = pathname.replace(/\/+$/, '') || '/';
    const title = routePath === '/nba-api'
      ? 'NBA Stat Visualizer | Steven Egnaczyk'
      : routePath === '/locked-in'
        ? 'LockedIn | Steven Egnaczyk'
        : routePath === '/'
          ? 'Steven Egnaczyk — Associate Product Manager at Insurify'
          : 'Page not found | Steven Egnaczyk';
    document.title = title;
    ReactGA.send({ hitType: 'pageview', page: pathname, title });
  }, [pathname]);

  return null;
}

function RouteMessage({ heading, children }) {
  return (
    <main className="container" style={{ paddingBlock: '5rem' }}>
      <h1>{heading}</h1>
      <p style={{ marginBlock: '1rem' }}>{children}</p>
      <Link className="btn btn-secondary" to="/">Back to portfolio</Link>
    </main>
  );
}

class DemoErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <RouteMessage heading="Demo unavailable">
          The demo could not be loaded on this device. Try refreshing the page or return to the portfolio.
        </RouteMessage>
      );
    }
    return this.props.children;
  }
}

function Demo({ children }) {
  const { pathname } = useLocation();
  return (
    <DemoErrorBoundary key={pathname}>
      <Suspense fallback={<main className="container" role="status" style={{ paddingBlock: '5rem' }}>Loading demo…</main>}>
        {children}
      </Suspense>
    </DemoErrorBoundary>
  );
}

function App() {
  return (
    <div className="App">
      <GraphDataProvider>
        <Router>
          <Analytics />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/nba-api" element={<Demo><NBA_API /></Demo>} />
            <Route path="/locked-in" element={<Demo><LockedIn /></Demo>} />
            <Route path="*" element={<RouteMessage heading="Page not found">This page does not exist.</RouteMessage>} />
          </Routes>
        </Router>
      </GraphDataProvider>
    </div>
  );
}

export default App;
