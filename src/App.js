import MiniEcommerce from './MERN Test/MiniEcommerce.js'
import React, { useState } from 'react';
import AdminPage from './MERN Test/AdminPage'; 

function App() {
  const [currentView, setCurrentView] = useState('user');

   const styles = {
    appWrapper: {
      minHeight: '100vh',
      width: '100%',
      margin: 0,
      padding: 0,
      boxSizing: 'border-box',
      backgroundImage: `url("https://lens.usercontent.google.com/banana?agsi=CmdnbG9iYWw6OjAwMDA1NWNmZWM3MDAyNmQ6MDAwMDAwZWI6MTozZmJlY2VmYjk4N2YzODIzOjAwMDA1NWNmZWM3MDAyNmQ6MDAwMDA1NzVlYmMwMzM2ODowMDA2NjJjZDk5ZjBlYTRmEAIYASIKaW1hZ2UvanBlZw==")`, 
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
      backgroundAttachment: 'fixed',
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    },

    navbar: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '15px 40px',
      background: 'linear-gradient(90deg, #1e293b 0%, #0f172a 100%)',
      color: '#fff',
      boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
    },
    brand: {
      fontSize: '22px',
      fontWeight: 'bold',
      letterSpacing: '0.5px',
      margin: 0,
    },
    navGroup: {
      display: 'flex',
      gap: '12px',
    },
    navBtn: (isActive) => ({
      padding: '10px 22px',
      fontSize: '15px',
      fontWeight: '600',
      cursor: 'pointer',
      border: 'none',
      borderRadius: '8px',
      backgroundColor: isActive ? '#3b82f6' : 'rgba(255,255,255,0.1)',
      color: '#fff',
      transition: 'all 0.2s ease',
      boxShadow: isActive ? '0 2px 8px rgba(59, 130, 246, 0.5)' : 'none',
    }),
    mainContent: {
      width: '100%',
      padding: '30px 40px',
      boxSizing: 'border-box',
    },
  };

  return (
    <div style={styles.appWrapper}>
      <header style={styles.navbar}>
       <center></center> <h1 style={styles.brand}>🛒 Mini E-Commerce</h1>
        <div style={styles.navGroup}>
          <button
            style={styles.navBtn(currentView === 'user')}
            onClick={() => setCurrentView('user')}
          >
            Customer Store
          </button>
          <button
            style={styles.navBtn(currentView === 'admin')}
            onClick={() => setCurrentView('admin')}
          >
            Admin Dashboard
          </button>
        </div>
      </header>

      <main style={styles.mainContent}>
        {currentView === 'user' ? <MiniEcommerce /> : <AdminPage />}
      </main>
    </div>
  );
}

export default App;


