import React, { useState } from 'react';
import InfoAssistant from './components/InfoAssistant';
import ActionAdvisor from './components/ActionAdvisor';
import ChatbotAwareness from './components/ChatbotAwareness';
import DataAnalyzer from './components/DataAnalyzer';
import ClimatePledge from './components/ClimatePledge';

const TABS = [
  { name: 'Info Assistant', component: <InfoAssistant /> },
  { name: 'Action Advisor', component: <ActionAdvisor /> },
  { name: 'Chatbot Awareness', component: <ChatbotAwareness /> },
  { name: 'Data Analyzer', component: <DataAnalyzer /> },
  { name: 'Climate Pledge', component: <ClimatePledge /> },
];

function App() {
  const [tab, setTab] = useState(0);
  const [showApp, setShowApp] = useState(false);

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #a8e063 0%, #56c6e6 100%)',
      padding: 0,
      margin: 0,
      fontFamily: 'sans-serif',
    }}>
      {!showApp ? (
        <div style={{
          maxWidth: 800,
          margin: '0 auto',
          padding: '60px 0 0 0',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          minHeight: '100vh',
        }}>
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            animation: 'fadeInUp 1.2s',
          }}>
            <img src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80" alt="Earth" style={{
              width: 220,
              height: 220,
              borderRadius: '50%',
              objectFit: 'cover',
              boxShadow: '0 8px 32px #185a9d44',
              marginBottom: 32,
              border: '6px solid #fff',
              animation: 'pulseEarth 2.5s infinite',
            }} />
            <h1 style={{
              fontSize: 44,
              color: '#155263',
              fontWeight: 800,
              letterSpacing: 1,
              textShadow: '0 2px 8px #fff8',
              marginBottom: 10,
              textAlign: 'center',
            }}>
              Climate Action AI Agent
            </h1>
            <div style={{
              color: '#388e3c',
              fontWeight: 600,
              fontSize: 22,
              marginBottom: 18,
              letterSpacing: 0.5,
              textAlign: 'center',
              maxWidth: 600,
            }}>
              Empowering you to fight climate change with knowledge, action, and community. Explore climate facts, get eco-friendly advice, analyze local weather, and make your pledge for a greener planet!
            </div>
            <div style={{
              display: 'flex',
              gap: 24,
              margin: '32px 0',
              flexWrap: 'wrap',
              justifyContent: 'center',
            }}>
              <img src="https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=400&q=80" alt="Forest" style={{
                width: 160,
                height: 120,
                borderRadius: 18,
                objectFit: 'cover',
                boxShadow: '0 2px 12px #43cea244',
                animation: 'fadeIn 1.5s',
              }} />
              <img src="https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=400&q=80" alt="Wind Turbine" style={{
                width: 160,
                height: 120,
                borderRadius: 18,
                objectFit: 'cover',
                boxShadow: '0 2px 12px #43cea244',
                animation: 'fadeIn 1.8s',
              }} />
              <img src="https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80" alt="Ocean" style={{
                width: 160,
                height: 120,
                borderRadius: 18,
                objectFit: 'cover',
                boxShadow: '0 2px 12px #43cea244',
                animation: 'fadeIn 2.1s',
              }} />
            </div>
            <button
              onClick={() => setShowApp(true)}
              style={{
                marginTop: 30,
                padding: '16px 48px',
                borderRadius: 30,
                border: 'none',
                background: 'linear-gradient(90deg, #43cea2 0%, #185a9d 100%)',
                color: '#fff',
                fontWeight: 700,
                fontSize: 22,
                letterSpacing: 1,
                boxShadow: '0 2px 12px #185a9d22',
                cursor: 'pointer',
                transition: 'background 0.2s',
                animation: 'fadeInUp 2.2s',
              }}
            >
              Get Started
            </button>
          </div>
          <style>{`
            @keyframes fadeInUp {
              from { opacity: 0; transform: translateY(40px); }
              to { opacity: 1; transform: translateY(0); }
            }
            @keyframes fadeIn {
              from { opacity: 0; }
              to { opacity: 1; }
            }
            @keyframes pulseEarth {
              0% { box-shadow: 0 0 0 0 #43cea244; }
              70% { box-shadow: 0 0 0 24px #43cea200; }
              100% { box-shadow: 0 0 0 0 #43cea244; }
            }
          `}</style>
        </div>
      ) : (
        <div style={{
          maxWidth: 700,
          margin: '0 auto',
          padding: '40px 0 0 0',
        }}>
          <header style={{
            display: 'flex',
            alignItems: 'center',
            marginBottom: 30,
          }}>
            <span style={{
              fontSize: 48,
              marginRight: 18,
              color: '#388e3c',
              filter: 'drop-shadow(0 2px 4px #0002)'
            }}>🌍</span>
            <div>
              <h1 style={{
                margin: 0,
                fontSize: 32,
                color: '#155263',
                fontWeight: 700,
                letterSpacing: 1,
                textShadow: '0 2px 8px #fff8',
              }}>
                Climate Action AI Agent
              </h1>
              <div style={{
                color: '#388e3c',
                fontWeight: 500,
                fontSize: 18,
                marginTop: 4,
                letterSpacing: 0.5,
              }}>
                Take action for a greener, cleaner planet 🌱
              </div>
            </div>
          </header>
          <nav style={{
            display: 'flex',
            justifyContent: 'center',
            marginBottom: 24,
            gap: 10,
          }}>
            {TABS.map((t, i) => (
              <button
                key={t.name}
                onClick={() => setTab(i)}
                style={{
                  padding: '10px 22px',
                  background: tab === i ? 'linear-gradient(90deg, #43cea2 0%, #185a9d 100%)' : '#e0f7fa',
                  color: tab === i ? '#fff' : '#155263',
                  border: 'none',
                  borderRadius: 20,
                  fontWeight: 600,
                  fontSize: 16,
                  boxShadow: tab === i ? '0 2px 8px #185a9d44' : '0 1px 3px #0001',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  outline: tab === i ? '2px solid #43cea2' : 'none',
                }}
              >
                {t.name}
              </button>
            ))}
          </nav>
          <main style={{
            borderRadius: 16,
            background: '#f7fff7cc',
            boxShadow: '0 4px 24px #185a9d22',
            padding: 32,
            minHeight: 340,
          }}>
            {TABS[tab].component}
          </main>
          <footer style={{
            marginTop: 40,
            textAlign: 'center',
            color: '#388e3c',
            fontWeight: 500,
            fontSize: 15,
            opacity: 0.8,
          }}>
            © {new Date().getFullYear()} Climate Action AI • For a sustainable future 🌳
          </footer>
        </div>
      )}
    </div>
  );
}

export default App;
