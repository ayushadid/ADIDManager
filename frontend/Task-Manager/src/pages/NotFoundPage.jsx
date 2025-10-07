import React, { useEffect } from 'react';

const NotFoundPage = () => {
  // The URL to redirect to.
  const targetUrl = 'https://adid-taskmanager.onrender.com/';

  useEffect(() => {
    // Set a timer to redirect the user after 3 seconds.
    const timer = setTimeout(() => {
      window.location.href = targetUrl;
    }, 3000);

    // Clean up the timer if the component is unmounted before the timer fires.
    return () => clearTimeout(timer);
  }, []);

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
      fontFamily: 'sans-serif',
      backgroundColor: '#fcfbfc'
    }}>
      <h1 style={{ fontSize: '2rem', color: '#333' }}>404 - Page Not Found</h1>
      <p style={{ color: '#666' }}>The page you are looking for does not exist.</p>
      <p style={{ color: '#666', marginTop: '1rem' }}>
        Redirecting you to the home page at <a href={targetUrl} style={{ color: '#1368EC' }}>{targetUrl}</a>...
      </p>
    </div>
  );
};

export default NotFoundPage;