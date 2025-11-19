import { useState, useEffect } from 'react';

// ============================================================================
// WASTESMART APP - Main Component
// ============================================================================
// Mobile waste management app with bin capacity monitoring
// Color-coded indicators: Green (≤50%), Yellow (51-94%), Red (≥95%)
// ============================================================================

export default function App() {
  // ========== STATE MANAGEMENT ==========
  const [screen, setScreen] = useState('splash');
  const [activeTab, setActiveTab] = useState('home');
  const [isListening, setIsListening] = useState(false);

  // Bin data with weight percentages
  const [bins, setBins] = useState([
    { 
      id: 1, 
      name: 'General Waste Bin', 
      type: 'General', 
      percentage: 45, 
      capacity: '120L', 
      location: 'Front Gate' 
    },
    { 
      id: 2, 
      name: 'Recyclable Waste Bin', 
      type: 'Recyclable', 
      percentage: 78, 
      capacity: '100L', 
      location: 'Side Yard' 
    },
    { 
      id: 3, 
      name: 'Organic Waste Bin', 
      type: 'Organic', 
      percentage: 96, 
      capacity: '80L', 
      location: 'Back Yard' 
    },
    { 
      id: 4, 
      name: 'Hazardous Waste Bin', 
      type: 'Hazardous', 
      percentage: 30, 
      capacity: '50L', 
      location: 'Storage' 
    }
  ]);

  // ========== UTILITY FUNCTIONS ==========
  
  // Get color scheme based on bin capacity percentage
  const getColorByPercentage = (percentage: number) => {
    if (percentage >= 95) {
      return { bg: '#FEE2E2', text: '#991B1B', bar: '#DC2626' }; // Red
    }
    if (percentage >= 51) {
      return { bg: '#FEF3C7', text: '#92400E', bar: '#F59E0B' }; // Yellow
    }
    return { bg: '#D1FAE5', text: '#065F46', bar: '#1B8A5A' }; // Green
  };

  // Get status text based on percentage
  const getStatusText = (percentage: number) => {
    if (percentage >= 95) return 'Critical - Empty Soon!';
    if (percentage >= 75) return 'High - Plan Pickup';
    if (percentage >= 50) return 'Moderate';
    return 'Low - Good';
  };

  // ========== EFFECTS ==========
  useEffect(() => {
    if (screen === 'splash') {
      const timer = setTimeout(() => setScreen('login'), 2000);
      return () => clearTimeout(timer);
    }
  }, [screen]);

  // ========== REUSABLE COMPONENTS ==========

  // Bin Capacity Monitor Card Component
  const BinCapacityCard = ({ bin }: { bin: any }) => {
    const colors = getColorByPercentage(bin.percentage);
    const status = getStatusText(bin.percentage);
    
    return (
      <div
        style={{
          backgroundColor: '#FFFFFF',
          border: '1px solid #E2E8F0',
          borderRadius: '16px',
          padding: '16px',
          marginBottom: '12px',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'start',
            marginBottom: '12px',
          }}
        >
          <div style={{ flex: 1 }}>
            <div
              style={{
                fontSize: '16px',
                fontWeight: 600,
                color: '#2D3748',
                marginBottom: '4px',
              }}
            >
              {bin.name}
            </div>
            <div style={{ fontSize: '13px', color: '#718096' }}>
              📍 {bin.location} • {bin.capacity}
            </div>
          </div>
          <span
            style={{
              padding: '4px 12px',
              borderRadius: '12px',
              fontSize: '12px',
              fontWeight: 500,
              backgroundColor: colors.bg,
              color: colors.text,
              whiteSpace: 'nowrap',
              marginLeft: '8px',
            }}
          >
            {bin.percentage}%
          </span>
        </div>

        <div style={{ marginBottom: '8px' }}>
          <div
            style={{
              width: '100%',
              height: '12px',
              backgroundColor: '#E2E8F0',
              borderRadius: '6px',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                width: `${bin.percentage}%`,
                height: '100%',
                backgroundColor: colors.bar,
                transition: 'width 0.3s ease',
              }}
            ></div>
          </div>
        </div>

        <div style={{ fontSize: '13px', color: '#718096' }}>
          Status:{' '}
          <span style={{ fontWeight: 500, color: colors.text }}>{status}</span>
        </div>
      </div>
    );
  };

  // AI Voice Alert Component
  const AIVoiceAlert = () => (
    <div
      style={{
        backgroundColor: '#E4F3EC',
        borderRadius: '12px',
        padding: '12px',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        marginBottom: '24px',
      }}
    >
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#1B8A5A"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M11.5 15.5v-1a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1v1a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1Z"></path>
        <path d="M8.5 8.5h7l-1.5 5.5h-4z"></path>
        <path d="M12 2v2"></path>
        <path d="M12 20v2"></path>
        <path d="M3.34 7l1.732 1"></path>
        <path d="M18.928 16l1.732 1"></path>
        <path d="M2 12h2"></path>
        <path d="M20 12h2"></path>
        <path d="M3.34 17l1.732-1"></path>
        <path d="M18.928 8l1.732-1"></path>
      </svg>
      <div style={{ fontSize: '16px', fontWeight: 500, color: '#1B8A5A' }}>
        AI Alert: Driver is 5 minutes away
      </div>
    </div>
  );

  // AI Announcement Cards Component
  const AIAnnouncementCards = () => (
    <div
      style={{
        backgroundColor: '#F7F9FA',
        borderRadius: '16px',
        padding: '16px',
        marginBottom: '24px',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          gap: '12px',
          marginBottom: '16px',
        }}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#1B8A5A"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 8V4H8"></path>
          <rect width="16" height="12" x="4" y="8" rx="2"></rect>
          <path d="M2 14h2"></path>
          <path d="M20 14h2"></path>
          <path d="M15 13v2"></path>
          <path d="M9 13v2"></path>
        </svg>
        <div style={{ flex: 1 }}>
          <div
            style={{
              fontSize: '16px',
              fontWeight: 600,
              color: '#2D3748',
              marginBottom: '4px',
            }}
          >
            AI can auto-detect your waste items
          </div>
          <div style={{ fontSize: '14px', color: '#718096', lineHeight: '1.5' }}>
            Upload a photo to categorize dry, wet, plastic, or hazardous waste.
          </div>
        </div>
      </div>

      <div
        style={{
          width: '100%',
          height: '1px',
          backgroundColor: '#E2E8F0',
          marginBottom: '16px',
        }}
      ></div>

      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#1B8A5A"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"></path>
          <path d="M16 9a5 5 0 0 1 0 6"></path>
          <path d="M19.364 18.364a9 9 0 0 0 0-12.728"></path>
        </svg>
        <div style={{ flex: 1 }}>
          <div
            style={{
              fontSize: '16px',
              fontWeight: 600,
              color: '#2D3748',
              marginBottom: '4px',
            }}
          >
            Get voice alerts for driver updates
          </div>
          <div style={{ fontSize: '14px', color: '#718096', lineHeight: '1.5' }}>
            Stay hands-free while receiving arrival notifications.
          </div>
        </div>
      </div>
    </div>
  );

  // Voice Assistant Button Component
  const VoiceButton = () => (
    <button
      onClick={() => setScreen('voice')}
      style={{
        position: 'fixed',
        bottom: '90px',
        right: '20px',
        width: '68px',
        height: '68px',
        borderRadius: '50%',
        backgroundColor: '#1B8A5A',
        border: 'none',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        boxShadow: '0 4px 12px rgba(27, 138, 90, 0.4)',
        zIndex: 999,
      }}
    >
      <svg
        width="32"
        height="32"
        viewBox="0 0 24 24"
        fill="none"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"></path>
        <path d="M19 10v2a7 7 0 0 1-14 0v-2"></path>
        <line x1="12" y1="19" x2="12" y2="22"></line>
      </svg>
    </button>
  );

  // Bottom Navigation Component
  const BottomNav = () => (
    <div
      style={{
        position: 'fixed',
        bottom: 0,
        left: '50%',
        transform: 'translateX(-50%)',
        width: '390px',
        height: '70px',
        backgroundColor: '#FFFFFF',
        display: 'flex',
        justifyContent: 'space-around',
        alignItems: 'center',
        boxShadow: '0 -2px 10px rgba(0, 0, 0, 0.1)',
        zIndex: 1000,
      }}
    >
      <button
        onClick={() => {
          setActiveTab('home');
          setScreen('home');
        }}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          flex: 1,
          height: '100%',
          border: 'none',
          background: 'none',
          padding: 0,
        }}
      >
        <div
          style={{
            fontSize: '24px',
            marginBottom: '4px',
            color: activeTab === 'home' ? '#1B8A5A' : '#828282',
          }}
        >
          🏠
        </div>
        <div
          style={{
            fontSize: '12px',
            fontWeight: 500,
            color: activeTab === 'home' ? '#1B8A5A' : '#828282',
          }}
        >
          Home
        </div>
      </button>

      <button
        onClick={() => {
          setActiveTab('pickups');
          setScreen('request');
        }}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          flex: 1,
          height: '100%',
          border: 'none',
          background: 'none',
          padding: 0,
        }}
      >
        <div
          style={{
            fontSize: '24px',
            marginBottom: '4px',
            color: activeTab === 'pickups' ? '#1B8A5A' : '#828282',
          }}
        >
          🗑️
        </div>
        <div
          style={{
            fontSize: '12px',
            fontWeight: 500,
            color: activeTab === 'pickups' ? '#1B8A5A' : '#828282',
          }}
        >
          Pickups
        </div>
      </button>

      <button
        onClick={() => {
          setActiveTab('track');
          setScreen('status');
        }}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          flex: 1,
          height: '100%',
          border: 'none',
          background: 'none',
          padding: 0,
        }}
      >
        <div
          style={{
            fontSize: '24px',
            marginBottom: '4px',
            color: activeTab === 'track' ? '#1B8A5A' : '#828282',
          }}
        >
          📍
        </div>
        <div
          style={{
            fontSize: '12px',
            fontWeight: 500,
            color: activeTab === 'track' ? '#1B8A5A' : '#828282',
          }}
        >
          Track
        </div>
      </button>

      <button
        onClick={() => {
          setActiveTab('profile');
          setScreen('profile');
        }}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          flex: 1,
          height: '100%',
          border: 'none',
          background: 'none',
          padding: 0,
        }}
      >
        <div
          style={{
            fontSize: '24px',
            marginBottom: '4px',
            color: activeTab === 'profile' ? '#1B8A5A' : '#828282',
          }}
        >
          👤
        </div>
        <div
          style={{
            fontSize: '12px',
            fontWeight: 500,
            color: activeTab === 'profile' ? '#1B8A5A' : '#828282',
          }}
        >
          Profile
        </div>
      </button>
    </div>
  );

  // ========== SCREEN RENDERS ==========

  // SPLASH SCREEN
  if (screen === 'splash') {
    return (
      <div
        style={{
          width: '390px',
          height: '844px',
          margin: '0 auto',
          backgroundColor: '#1B8A5A',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'Poppins, sans-serif',
          position: 'relative',
        }}
      >
        <div style={{ fontSize: '48px', marginBottom: '16px' }}>♻️</div>
        <div
          style={{
            color: '#FFFFFF',
            fontSize: '32px',
            fontWeight: 700,
            marginBottom: '8px',
          }}
        >
          WasteSmart
        </div>
        <div
          style={{
            color: '#FFFFFF',
            fontSize: '14px',
            fontWeight: 400,
            opacity: 0.9,
          }}
        >
          Smart Waste Management
        </div>
        <div
          style={{
            position: 'absolute',
            bottom: '40px',
            color: '#FFFFFF',
            fontSize: '12px',
            fontWeight: 300,
            opacity: 0.7,
          }}
        >
          Powered by Municipality
        </div>
      </div>
    );
  }

  // LOGIN SCREEN
  if (screen === 'login') {
    return (
      <div
        style={{
          width: '390px',
          height: '844px',
          margin: '0 auto',
          backgroundColor: '#FFFFFF',
          fontFamily: 'Poppins, sans-serif',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            backgroundColor: '#1B8A5A',
            height: '300px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>♻️</div>
          <div
            style={{
              color: '#FFFFFF',
              fontSize: '32px',
              fontWeight: 700,
              marginBottom: '8px',
            }}
          >
            WasteSmart
          </div>
          <div
            style={{
              color: '#FFFFFF',
              fontSize: '14px',
              fontWeight: 400,
              opacity: 0.9,
            }}
          >
            Smart Waste Management
          </div>
        </div>

        <div
          style={{
            padding: '32px 20px',
            marginTop: '-50px',
            backgroundColor: '#FFFFFF',
            borderTopLeftRadius: '32px',
            borderTopRightRadius: '32px',
          }}
        >
          <div
            style={{
              fontSize: '24px',
              fontWeight: 700,
              color: '#2D3748',
              marginBottom: '8px',
            }}
          >
            Welcome Back
          </div>
          <div
            style={{
              fontSize: '14px',
              fontWeight: 400,
              color: '#718096',
              marginBottom: '32px',
            }}
          >
            Sign in to continue
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label
              style={{
                display: 'block',
                fontSize: '14px',
                fontWeight: 500,
                color: '#2D3748',
                marginBottom: '8px',
              }}
            >
              Email
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              style={{
                width: '100%',
                height: '52px',
                padding: '0 16px',
                border: '1px solid #DDDDDD',
                borderRadius: '12px',
                fontSize: '14px',
                outline: 'none',
              }}
            />
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label
              style={{
                display: 'block',
                fontSize: '14px',
                fontWeight: 500,
                color: '#2D3748',
                marginBottom: '8px',
              }}
            >
              Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              style={{
                width: '100%',
                height: '52px',
                padding: '0 16px',
                border: '1px solid #DDDDDD',
                borderRadius: '12px',
                fontSize: '14px',
                outline: 'none',
              }}
            />
          </div>

          <button
            onClick={() => setScreen('home')}
            style={{
              width: '100%',
              height: '54px',
              backgroundColor: '#1B8A5A',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: '14px',
              fontSize: '16px',
              fontWeight: 600,
              cursor: 'pointer',
              marginTop: '8px',
            }}
          >
            Login
          </button>

          <div
            style={{
              textAlign: 'center',
              fontSize: '14px',
              color: '#718096',
              marginTop: '16px',
            }}
          >
            Don't have an account?{' '}
            <span
              onClick={() => setScreen('signup')}
              style={{
                color: '#1B8A5A',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Sign Up
            </span>
          </div>
        </div>
      </div>
    );
  }

  // SIGNUP SCREEN
  if (screen === 'signup') {
    return (
      <div
        style={{
          width: '390px',
          height: '844px',
          margin: '0 auto',
          backgroundColor: '#FFFFFF',
          fontFamily: 'Poppins, sans-serif',
          position: 'relative',
          overflow: 'auto',
        }}
      >
        <div
          style={{
            backgroundColor: '#1B8A5A',
            height: '250px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>♻️</div>
          <div
            style={{
              color: '#FFFFFF',
              fontSize: '32px',
              fontWeight: 700,
              marginBottom: '8px',
            }}
          >
            WasteSmart
          </div>
          <div
            style={{
              color: '#FFFFFF',
              fontSize: '14px',
              fontWeight: 400,
              opacity: 0.9,
            }}
          >
            Smart Waste Management
          </div>
        </div>

        <div
          style={{
            padding: '32px 20px',
            marginTop: '-50px',
            backgroundColor: '#FFFFFF',
            borderTopLeftRadius: '32px',
            borderTopRightRadius: '32px',
          }}
        >
          <div
            style={{
              fontSize: '24px',
              fontWeight: 700,
              color: '#2D3748',
              marginBottom: '8px',
            }}
          >
            Create Account
          </div>
          <div
            style={{
              fontSize: '14px',
              fontWeight: 400,
              color: '#718096',
              marginBottom: '32px',
            }}
          >
            Sign up to get started
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label
              style={{
                display: 'block',
                fontSize: '14px',
                fontWeight: 500,
                color: '#2D3748',
                marginBottom: '8px',
              }}
            >
              Full Name
            </label>
            <input
              type="text"
              placeholder="Enter your full name"
              style={{
                width: '100%',
                height: '52px',
                padding: '0 16px',
                border: '1px solid #DDDDDD',
                borderRadius: '12px',
                fontSize: '14px',
                outline: 'none',
              }}
            />
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label
              style={{
                display: 'block',
                fontSize: '14px',
                fontWeight: 500,
                color: '#2D3748',
                marginBottom: '8px',
              }}
            >
              Email
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              style={{
                width: '100%',
                height: '52px',
                padding: '0 16px',
                border: '1px solid #DDDDDD',
                borderRadius: '12px',
                fontSize: '14px',
                outline: 'none',
              }}
            />
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label
              style={{
                display: 'block',
                fontSize: '14px',
                fontWeight: 500,
                color: '#2D3748',
                marginBottom: '8px',
              }}
            >
              Phone Number
            </label>
            <input
              type="tel"
              placeholder="Enter your phone number"
              style={{
                width: '100%',
                height: '52px',
                padding: '0 16px',
                border: '1px solid #DDDDDD',
                borderRadius: '12px',
                fontSize: '14px',
                outline: 'none',
              }}
            />
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label
              style={{
                display: 'block',
                fontSize: '14px',
                fontWeight: 500,
                color: '#2D3748',
                marginBottom: '8px',
              }}
            >
              Password
            </label>
            <input
              type="password"
              placeholder="Create a password"
              style={{
                width: '100%',
                height: '52px',
                padding: '0 16px',
                border: '1px solid #DDDDDD',
                borderRadius: '12px',
                fontSize: '14px',
                outline: 'none',
              }}
            />
          </div>

          <button
            onClick={() => setScreen('home')}
            style={{
              width: '100%',
              height: '54px',
              backgroundColor: '#1B8A5A',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: '14px',
              fontSize: '16px',
              fontWeight: 600,
              cursor: 'pointer',
              marginTop: '8px',
            }}
          >
            Sign Up
          </button>

          <div
            style={{
              textAlign: 'center',
              fontSize: '14px',
              color: '#718096',
              marginTop: '16px',
            }}
          >
            Already have an account?{' '}
            <span
              onClick={() => setScreen('login')}
              style={{
                color: '#1B8A5A',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Login
            </span>
          </div>
        </div>
      </div>
    );
  }

  // HOME SCREEN
  if (screen === 'home') {
    return (
      <div
        style={{
          width: '390px',
          height: '844px',
          margin: '0 auto',
          backgroundColor: '#FFFFFF',
          fontFamily: 'Poppins, sans-serif',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            backgroundColor: '#1B8A5A',
            padding: '16px 20px',
            color: '#FFFFFF',
          }}
        >
          <div style={{ fontSize: '20px', fontWeight: 600 }}>WasteSmart</div>
        </div>

        <div
          style={{
            padding: '24px 20px',
            paddingBottom: '90px',
            overflowY: 'auto',
            height: 'calc(100% - 122px)',
          }}
        >
          <AIVoiceAlert />

          <div
            style={{
              backgroundColor: '#F7FAFC',
              borderRadius: '16px',
              padding: '20px',
              marginBottom: '24px',
            }}
          >
            <div
              style={{
                fontSize: '16px',
                fontWeight: 600,
                color: '#2D3748',
                marginBottom: '4px',
              }}
            >
              Welcome back,
            </div>
            <div style={{ fontSize: '20px', fontWeight: 700, color: '#1B8A5A' }}>
              John Doe
            </div>
          </div>

          <AIAnnouncementCards />

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '16px',
              marginBottom: '24px',
            }}
          >
            <div
              onClick={() => {
                setScreen('request');
                setActiveTab('pickups');
              }}
              style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E2E8F0',
                borderRadius: '16px',
                padding: '20px',
                textAlign: 'center',
                cursor: 'pointer',
              }}
            >
              <div style={{ fontSize: '32px', marginBottom: '8px' }}>🗑️</div>
              <div style={{ fontSize: '14px', fontWeight: 500, color: '#2D3748' }}>
                Request Pickup
              </div>
            </div>

            <div
              onClick={() => {
                setScreen('status');
                setActiveTab('track');
              }}
              style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E2E8F0',
                borderRadius: '16px',
                padding: '20px',
                textAlign: 'center',
                cursor: 'pointer',
              }}
            >
              <div style={{ fontSize: '32px', marginBottom: '8px' }}>📋</div>
              <div style={{ fontSize: '14px', fontWeight: 500, color: '#2D3748' }}>
                Pickup Status
              </div>
            </div>

            <div
              onClick={() => setScreen('bins')}
              style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E2E8F0',
                borderRadius: '16px',
                padding: '20px',
                textAlign: 'center',
                cursor: 'pointer',
              }}
            >
              <div style={{ fontSize: '32px', marginBottom: '8px' }}>⚖️</div>
              <div style={{ fontSize: '14px', fontWeight: 500, color: '#2D3748' }}>
                Bin Monitor
              </div>
            </div>

            <div
              style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E2E8F0',
                borderRadius: '16px',
                padding: '20px',
                textAlign: 'center',
                cursor: 'pointer',
              }}
            >
              <div style={{ fontSize: '32px', marginBottom: '8px' }}>📊</div>
              <div style={{ fontSize: '14px', fontWeight: 500, color: '#2D3748' }}>
                History
              </div>
            </div>
          </div>

          <div
            style={{
              fontSize: '18px',
              fontWeight: 700,
              color: '#2D3748',
              marginBottom: '16px',
            }}
          >
            Bin Capacity Status
          </div>

          {bins.slice(0, 2).map((bin) => (
            <BinCapacityCard key={bin.id} bin={bin} />
          ))}

          <button
            onClick={() => setScreen('bins')}
            style={{
              width: '100%',
              padding: '12px',
              backgroundColor: '#F7FAFC',
              border: '1px solid #E2E8F0',
              borderRadius: '12px',
              fontSize: '14px',
              fontWeight: 500,
              color: '#1B8A5A',
              cursor: 'pointer',
              marginBottom: '24px',
            }}
          >
            View All Bins →
          </button>

          <div
            style={{
              fontSize: '18px',
              fontWeight: 700,
              color: '#2D3748',
              marginBottom: '16px',
            }}
          >
            Upcoming Pickups
          </div>

          <div
            style={{
              backgroundColor: '#FFFFFF',
              border: '1px solid #E2E8F0',
              borderRadius: '16px',
              padding: '16px',
              marginBottom: '12px',
            }}
          >
            <div
              style={{
                fontSize: '16px',
                fontWeight: 600,
                color: '#2D3748',
                marginBottom: '4px',
              }}
            >
              General Waste
            </div>
            <div
              style={{
                fontSize: '14px',
                color: '#718096',
                marginBottom: '8px',
              }}
            >
              📍 Next pickup: Nov 18, 2025
            </div>
            <span
              style={{
                display: 'inline-block',
                padding: '4px 12px',
                borderRadius: '12px',
                fontSize: '12px',
                fontWeight: 500,
                backgroundColor: '#DBEAFE',
                color: '#1E40AF',
              }}
            >
              Scheduled
            </span>
          </div>

          <div
            style={{
              backgroundColor: '#FFFFFF',
              border: '1px solid #E2E8F0',
              borderRadius: '16px',
              padding: '16px',
            }}
          >
            <div
              style={{
                fontSize: '16px',
                fontWeight: 600,
                color: '#2D3748',
                marginBottom: '4px',
              }}
            >
              Recyclable Waste
            </div>
            <div
              style={{
                fontSize: '14px',
                color: '#718096',
                marginBottom: '8px',
              }}
            >
              📍 Next pickup: Nov 20, 2025
            </div>
            <span
              style={{
                display: 'inline-block',
                padding: '4px 12px',
                borderRadius: '12px',
                fontSize: '12px',
                fontWeight: 500,
                backgroundColor: '#DBEAFE',
                color: '#1E40AF',
              }}
            >
              Scheduled
            </span>
          </div>
        </div>

        <VoiceButton />
        <BottomNav />
      </div>
    );
  }

  // REQUEST PICKUP SCREEN
  if (screen === 'request') {
    return (
      <div
        style={{
          width: '390px',
          height: '844px',
          margin: '0 auto',
          backgroundColor: '#FFFFFF',
          fontFamily: 'Poppins, sans-serif',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            backgroundColor: '#1B8A5A',
            padding: '16px 20px',
            color: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <button
            onClick={() => setScreen('home')}
            style={{
              background: 'none',
              border: 'none',
              color: '#FFFFFF',
              fontSize: '24px',
              cursor: 'pointer',
            }}
          >
            ←
          </button>
          <div style={{ fontSize: '20px', fontWeight: 600 }}>Request Pickup</div>
          <div style={{ width: '24px' }}></div>
        </div>

        <div
          style={{
            padding: '24px 20px',
            paddingBottom: '90px',
            overflowY: 'auto',
            height: 'calc(100% - 122px)',
          }}
        >
          <div style={{ marginBottom: '24px' }}>
            <label
              style={{
                display: 'block',
                fontSize: '14px',
                fontWeight: 500,
                color: '#2D3748',
                marginBottom: '8px',
              }}
            >
              Waste Type
            </label>
            <select
              style={{
                width: '100%',
                height: '52px',
                padding: '0 16px',
                border: '1px solid #DDDDDD',
                borderRadius: '12px',
                fontSize: '14px',
                outline: 'none',
                backgroundColor: '#FFFFFF',
              }}
            >
              <option>General Waste</option>
              <option>Recyclable Waste</option>
              <option>Organic Waste</option>
              <option>Hazardous Waste</option>
            </select>
          </div>

          <div style={{ marginBottom: '24px' }}>
            <label
              style={{
                display: 'block',
                fontSize: '14px',
                fontWeight: 500,
                color: '#2D3748',
                marginBottom: '8px',
              }}
            >
              Pickup Date
            </label>
            <input
              type="date"
              style={{
                width: '100%',
                height: '52px',
                padding: '0 16px',
                border: '1px solid #DDDDDD',
                borderRadius: '12px',
                fontSize: '14px',
                outline: 'none',
              }}
            />
          </div>

          <div style={{ marginBottom: '24px' }}>
            <label
              style={{
                display: 'block',
                fontSize: '14px',
                fontWeight: 500,
                color: '#2D3748',
                marginBottom: '8px',
              }}
            >
              Address
            </label>
            <textarea
              placeholder="Enter pickup address"
              style={{
                width: '100%',
                height: '100px',
                padding: '16px',
                border: '1px solid #DDDDDD',
                borderRadius: '12px',
                fontSize: '14px',
                outline: 'none',
                resize: 'none',
                fontFamily: 'Poppins, sans-serif',
              }}
            />
          </div>

          <div style={{ marginBottom: '24px' }}>
            <label
              style={{
                display: 'block',
                fontSize: '14px',
                fontWeight: 500,
                color: '#2D3748',
                marginBottom: '8px',
              }}
            >
              Additional Notes
            </label>
            <textarea
              placeholder="Any special instructions..."
              style={{
                width: '100%',
                height: '100px',
                padding: '16px',
                border: '1px solid #DDDDDD',
                borderRadius: '12px',
                fontSize: '14px',
                outline: 'none',
                resize: 'none',
                fontFamily: 'Poppins, sans-serif',
              }}
            />
          </div>

          <button
            onClick={() => setScreen('home')}
            style={{
              width: '100%',
              height: '54px',
              backgroundColor: '#1B8A5A',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: '14px',
              fontSize: '16px',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Submit Request
          </button>
        </div>

        <VoiceButton />
        <BottomNav />
      </div>
    );
  }

  // PICKUP STATUS SCREEN
  if (screen === 'status') {
    return (
      <div
        style={{
          width: '390px',
          height: '844px',
          margin: '0 auto',
          backgroundColor: '#FFFFFF',
          fontFamily: 'Poppins, sans-serif',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            backgroundColor: '#1B8A5A',
            padding: '16px 20px',
            color: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <button
            onClick={() => setScreen('home')}
            style={{
              background: 'none',
              border: 'none',
              color: '#FFFFFF',
              fontSize: '24px',
              cursor: 'pointer',
            }}
          >
            ←
          </button>
          <div style={{ fontSize: '20px', fontWeight: 600 }}>Pickup Status</div>
          <div style={{ width: '24px' }}></div>
        </div>

        <div
          style={{
            padding: '24px 20px',
            paddingBottom: '90px',
            overflowY: 'auto',
            height: 'calc(100% - 122px)',
          }}
        >
          <AIVoiceAlert />

          <div
            style={{
              backgroundColor: '#FFFFFF',
              border: '1px solid #E2E8F0',
              borderRadius: '16px',
              padding: '16px',
              marginBottom: '16px',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'start',
                marginBottom: '12px',
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: '16px',
                    fontWeight: 600,
                    color: '#2D3748',
                    marginBottom: '4px',
                  }}
                >
                  General Waste
                </div>
                <div style={{ fontSize: '14px', color: '#718096' }}>
                  📍 Nov 18, 2025
                </div>
              </div>
              <span
                style={{
                  padding: '4px 12px',
                  borderRadius: '12px',
                  fontSize: '12px',
                  fontWeight: 500,
                  backgroundColor: '#FEF3C7',
                  color: '#92400E',
                }}
              >
                In Progress
              </span>
            </div>
            <div
              style={{
                fontSize: '14px',
                color: '#2D3748',
                marginBottom: '12px',
              }}
            >
              123 Main Street, City
            </div>
            <div
              style={{
                width: '100%',
                height: '8px',
                backgroundColor: '#E2E8F0',
                borderRadius: '4px',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: '60%',
                  height: '100%',
                  backgroundColor: '#1B8A5A',
                }}
              ></div>
            </div>
            <div
              style={{
                fontSize: '12px',
                color: '#718096',
                marginTop: '8px',
              }}
            >
              Truck is on the way
            </div>
          </div>

          <div
            style={{
              backgroundColor: '#FFFFFF',
              border: '1px solid #E2E8F0',
              borderRadius: '16px',
              padding: '16px',
              marginBottom: '16px',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'start',
                marginBottom: '12px',
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: '16px',
                    fontWeight: 600,
                    color: '#2D3748',
                    marginBottom: '4px',
                  }}
                >
                  Recyclable Waste
                </div>
                <div style={{ fontSize: '14px', color: '#718096' }}>
                  📍 Nov 15, 2025
                </div>
              </div>
              <span
                style={{
                  padding: '4px 12px',
                  borderRadius: '12px',
                  fontSize: '12px',
                  fontWeight: 500,
                  backgroundColor: '#D1FAE5',
                  color: '#065F46',
                }}
              >
                Completed
              </span>
            </div>
            <div
              style={{
                fontSize: '14px',
                color: '#2D3748',
                marginBottom: '12px',
              }}
            >
              123 Main Street, City
            </div>
            <div
              style={{
                width: '100%',
                height: '8px',
                backgroundColor: '#E2E8F0',
                borderRadius: '4px',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  backgroundColor: '#10B981',
                }}
              ></div>
            </div>
            <div
              style={{
                fontSize: '12px',
                color: '#718096',
                marginTop: '8px',
              }}
            >
              Pickup completed successfully
            </div>
          </div>

          <div
            style={{
              backgroundColor: '#FFFFFF',
              border: '1px solid #E2E8F0',
              borderRadius: '16px',
              padding: '16px',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'start',
                marginBottom: '12px',
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: '16px',
                    fontWeight: 600,
                    color: '#2D3748',
                    marginBottom: '4px',
                  }}
                >
                  Organic Waste
                </div>
                <div style={{ fontSize: '14px', color: '#718096' }}>
                  📍 Nov 12, 2025
                </div>
              </div>
              <span
                style={{
                  padding: '4px 12px',
                  borderRadius: '12px',
                  fontSize: '12px',
                  fontWeight: 500,
                  backgroundColor: '#D1FAE5',
                  color: '#065F46',
                }}
              >
                Completed
              </span>
            </div>
            <div
              style={{
                fontSize: '14px',
                color: '#2D3748',
                marginBottom: '12px',
              }}
            >
              123 Main Street, City
            </div>
            <div
              style={{
                width: '100%',
                height: '8px',
                backgroundColor: '#E2E8F0',
                borderRadius: '4px',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  backgroundColor: '#10B981',
                }}
              ></div>
            </div>
            <div
              style={{
                fontSize: '12px',
                color: '#718096',
                marginTop: '8px',
              }}
            >
              Pickup completed successfully
            </div>
          </div>
        </div>

        <VoiceButton />
        <BottomNav />
      </div>
    );
  }

  // BIN MONITOR SCREEN
  if (screen === 'bins') {
    return (
      <div
        style={{
          width: '390px',
          height: '844px',
          margin: '0 auto',
          backgroundColor: '#FFFFFF',
          fontFamily: 'Poppins, sans-serif',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            backgroundColor: '#1B8A5A',
            padding: '16px 20px',
            color: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <button
            onClick={() => setScreen('home')}
            style={{
              background: 'none',
              border: 'none',
              color: '#FFFFFF',
              fontSize: '24px',
              cursor: 'pointer',
            }}
          >
            ←
          </button>
          <div style={{ fontSize: '20px', fontWeight: 600 }}>Bin Monitor</div>
          <div style={{ width: '24px' }}></div>
        </div>

        <div
          style={{
            padding: '24px 20px',
            paddingBottom: '90px',
            overflowY: 'auto',
            height: 'calc(100% - 122px)',
          }}
        >
          <div
            style={{
              backgroundColor: '#F7F9FA',
              borderRadius: '16px',
              padding: '16px',
              marginBottom: '24px',
            }}
          >
            <div
              style={{
                fontSize: '16px',
                fontWeight: 600,
                color: '#2D3748',
                marginBottom: '12px',
              }}
            >
              ⚖️ Smart Weight Monitoring
            </div>
            <div
              style={{
                fontSize: '14px',
                color: '#718096',
                lineHeight: '1.5',
              }}
            >
              Track your bin capacity in real-time. Color indicators help you plan
              pickups efficiently.
            </div>
            <div
              style={{
                marginTop: '12px',
                display: 'flex',
                gap: '12px',
                fontSize: '12px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <div
                  style={{
                    width: '12px',
                    height: '12px',
                    borderRadius: '50%',
                    backgroundColor: '#1B8A5A',
                  }}
                ></div>
                <span style={{ color: '#718096' }}>≤50% Good</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <div
                  style={{
                    width: '12px',
                    height: '12px',
                    borderRadius: '50%',
                    backgroundColor: '#F59E0B',
                  }}
                ></div>
                <span style={{ color: '#718096' }}>51-94% Plan</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <div
                  style={{
                    width: '12px',
                    height: '12px',
                    borderRadius: '50%',
                    backgroundColor: '#DC2626',
                  }}
                ></div>
                <span style={{ color: '#718096' }}>≥95% Critical</span>
              </div>
            </div>
          </div>

          <div
            style={{
              fontSize: '18px',
              fontWeight: 700,
              color: '#2D3748',
              marginBottom: '16px',
            }}
          >
            All Bins
          </div>

          {bins.map((bin) => (
            <BinCapacityCard key={bin.id} bin={bin} />
          ))}

          <div
            style={{
              backgroundColor: '#E4F3EC',
              borderRadius: '12px',
              padding: '16px',
              marginTop: '16px',
            }}
          >
            <div
              style={{
                fontSize: '14px',
                fontWeight: 600,
                color: '#1B8A5A',
                marginBottom: '4px',
              }}
            >
              💡 Tip: Empty bins at 75% capacity
            </div>
            <div style={{ fontSize: '13px', color: '#065F46' }}>
              Schedule pickups when bins reach 75% to avoid overflow and maintain
              hygiene.
            </div>
          </div>
        </div>

        <VoiceButton />
        <BottomNav />
      </div>
    );
  }

  // VOICE COMMANDS SCREEN
  if (screen === 'voice') {
    return (
      <div
        style={{
          width: '390px',
          height: '844px',
          margin: '0 auto',
          backgroundColor: '#FFFFFF',
          fontFamily: 'Poppins, sans-serif',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            backgroundColor: '#1B8A5A',
            padding: '16px 20px',
            color: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <button
            onClick={() => setScreen('home')}
            style={{
              background: 'none',
              border: 'none',
              color: '#FFFFFF',
              fontSize: '24px',
              cursor: 'pointer',
            }}
          >
            ←
          </button>
          <div style={{ fontSize: '20px', fontWeight: 600 }}>Voice Commands</div>
          <div style={{ width: '24px' }}></div>
        </div>

        <div
          style={{
            padding: '24px 20px',
            paddingBottom: '90px',
            overflowY: 'auto',
            height: 'calc(100% - 122px)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <div
            style={{
              marginTop: '40px',
              marginBottom: '40px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <button
              onClick={() => setIsListening(!isListening)}
              style={{
                width: '140px',
                height: '140px',
                borderRadius: '50%',
                backgroundColor: isListening ? '#15803D' : '#1B8A5A',
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                boxShadow: isListening
                  ? '0 0 0 20px rgba(27, 138, 90, 0.2)'
                  : '0 8px 20px rgba(27, 138, 90, 0.3)',
                transition: 'all 0.3s ease',
                marginBottom: '24px',
              }}
            >
              <svg
                width="64"
                height="64"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"></path>
                <path d="M19 10v2a7 7 0 0 1-14 0v-2"></path>
                <line x1="12" y1="19" x2="12" y2="22"></line>
              </svg>
            </button>
            <div
              style={{
                fontSize: '18px',
                fontWeight: 600,
                color: '#2D3748',
                marginBottom: '8px',
              }}
            >
              {isListening ? 'Listening...' : 'Tap to Speak'}
            </div>
            <div
              style={{
                fontSize: '14px',
                color: '#718096',
                textAlign: 'center',
              }}
            >
              {isListening
                ? 'Say your command now'
                : 'Press the button and speak your command'}
            </div>
          </div>

          <div style={{ width: '100%', marginTop: '20px' }}>
            <div
              style={{
                fontSize: '16px',
                fontWeight: 600,
                color: '#2D3748',
                marginBottom: '16px',
              }}
            >
              Available Commands:
            </div>

            <div
              style={{
                backgroundColor: '#F7FAFC',
                borderRadius: '12px',
                padding: '16px',
                marginBottom: '12px',
              }}
            >
              <div
                style={{
                  fontSize: '14px',
                  fontWeight: 600,
                  color: '#1B8A5A',
                  marginBottom: '4px',
                }}
              >
                "Request pickup"
              </div>
              <div style={{ fontSize: '13px', color: '#718096' }}>
                Create a new waste pickup request
              </div>
            </div>

            <div
              style={{
                backgroundColor: '#F7FAFC',
                borderRadius: '12px',
                padding: '16px',
                marginBottom: '12px',
              }}
            >
              <div
                style={{
                  fontSize: '14px',
                  fontWeight: 600,
                  color: '#1B8A5A',
                  marginBottom: '4px',
                }}
              >
                "Check status"
              </div>
              <div style={{ fontSize: '13px', color: '#718096' }}>
                View your pickup status
              </div>
            </div>

            <div
              style={{
                backgroundColor: '#F7FAFC',
                borderRadius: '12px',
                padding: '16px',
                marginBottom: '12px',
              }}
            >
              <div
                style={{
                  fontSize: '14px',
                  fontWeight: 600,
                  color: '#1B8A5A',
                  marginBottom: '4px',
                }}
              >
                "Show schedule"
              </div>
              <div style={{ fontSize: '13px', color: '#718096' }}>
                Display your pickup schedule
              </div>
            </div>

            <div
              style={{
                backgroundColor: '#F7FAFC',
                borderRadius: '12px',
                padding: '16px',
                marginBottom: '12px',
              }}
            >
              <div
                style={{
                  fontSize: '14px',
                  fontWeight: 600,
                  color: '#1B8A5A',
                  marginBottom: '4px',
                }}
              >
                "Go home"
              </div>
              <div style={{ fontSize: '13px', color: '#718096' }}>
                Return to home screen
              </div>
            </div>
          </div>
        </div>

        <BottomNav />
      </div>
    );
  }

  // PROFILE SCREEN
  if (screen === 'profile') {
    return (
      <div
        style={{
          width: '390px',
          height: '844px',
          margin: '0 auto',
          backgroundColor: '#FFFFFF',
          fontFamily: 'Poppins, sans-serif',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            backgroundColor: '#1B8A5A',
            padding: '16px 20px',
            color: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <button
            onClick={() => setScreen('home')}
            style={{
              background: 'none',
              border: 'none',
              color: '#FFFFFF',
              fontSize: '24px',
              cursor: 'pointer',
            }}
          >
            ←
          </button>
          <div style={{ fontSize: '20px', fontWeight: 600 }}>Your Profile</div>
          <div style={{ width: '24px' }}></div>
        </div>

        <div
          style={{
            padding: '24px 20px',
            paddingBottom: '90px',
            overflowY: 'auto',
            height: 'calc(100% - 122px)',
          }}
        >
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <div
              style={{
                width: '100px',
                height: '100px',
                borderRadius: '50%',
                backgroundColor: '#1B8A5A',
                margin: '0 auto 16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '48px',
                color: '#FFFFFF',
              }}
            >
              👤
            </div>
            <div
              style={{
                fontSize: '24px',
                fontWeight: 700,
                color: '#2D3748',
                marginBottom: '4px',
              }}
            >
              Nithish
            </div>
            <div style={{ fontSize: '14px', color: '#718096' }}>Verified User</div>
          </div>

          <div style={{ marginBottom: '24px' }}>
            <div
              style={{
                fontSize: '18px',
                fontWeight: 700,
                color: '#2D3748',
                marginBottom: '16px',
              }}
            >
              Personal Information
            </div>

            <div
              style={{
                backgroundColor: '#F7FAFC',
                borderRadius: '12px',
                padding: '16px',
                marginBottom: '12px',
              }}
            >
              <div
                style={{
                  fontSize: '12px',
                  color: '#718096',
                  marginBottom: '4px',
                }}
              >
                Full Name
              </div>
              <div style={{ fontSize: '16px', fontWeight: 500, color: '#2D3748' }}>
                Nithish
              </div>
            </div>

            <div
              style={{
                backgroundColor: '#F7FAFC',
                borderRadius: '12px',
                padding: '16px',
                marginBottom: '12px',
              }}
            >
              <div
                style={{
                  fontSize: '12px',
                  color: '#718096',
                  marginBottom: '4px',
                }}
              >
                Address
              </div>
              <div style={{ fontSize: '16px', fontWeight: 500, color: '#2D3748' }}>
                Chennai
              </div>
            </div>

            <div
              style={{
                backgroundColor: '#F7FAFC',
                borderRadius: '12px',
                padding: '16px',
                marginBottom: '12px',
              }}
            >
              <div
                style={{
                  fontSize: '12px',
                  color: '#718096',
                  marginBottom: '4px',
                }}
              >
                Phone Number
              </div>
              <div style={{ fontSize: '16px', fontWeight: 500, color: '#2D3748' }}>
                +91-9876543210
              </div>
            </div>

            <div
              style={{
                backgroundColor: '#F7FAFC',
                borderRadius: '12px',
                padding: '16px',
              }}
            >
              <div
                style={{
                  fontSize: '12px',
                  color: '#718096',
                  marginBottom: '4px',
                }}
              >
                Email
              </div>
              <div style={{ fontSize: '16px', fontWeight: 500, color: '#2D3748' }}>
                nithish@example.com
              </div>
            </div>
          </div>

          <div style={{ marginBottom: '24px' }}>
            <div
              style={{
                fontSize: '18px',
                fontWeight: 700,
                color: '#2D3748',
                marginBottom: '16px',
              }}
            >
              Settings
            </div>

            <div
              style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E2E8F0',
                borderRadius: '12px',
                padding: '16px',
                marginBottom: '12px',
                cursor: 'pointer',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ fontSize: '20px' }}>🔔</div>
                  <div
                    style={{
                      fontSize: '16px',
                      fontWeight: 500,
                      color: '#2D3748',
                    }}
                  >
                    Notifications
                  </div>
                </div>
                <div style={{ fontSize: '20px', color: '#718096' }}>›</div>
              </div>
            </div>

            <div
              style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E2E8F0',
                borderRadius: '12px',
                padding: '16px',
                marginBottom: '12px',
                cursor: 'pointer',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ fontSize: '20px' }}>🔒</div>
                  <div
                    style={{
                      fontSize: '16px',
                      fontWeight: 500,
                      color: '#2D3748',
                    }}
                  >
                    Privacy & Security
                  </div>
                </div>
                <div style={{ fontSize: '20px', color: '#718096' }}>›</div>
              </div>
            </div>

            <div
              style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E2E8F0',
                borderRadius: '12px',
                padding: '16px',
                cursor: 'pointer',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ fontSize: '20px' }}>❓</div>
                  <div
                    style={{
                      fontSize: '16px',
                      fontWeight: 500,
                      color: '#2D3748',
                    }}
                  >
                    Help & Support
                  </div>
                </div>
                <div style={{ fontSize: '20px', color: '#718096' }}>›</div>
              </div>
            </div>
          </div>

          <button
            onClick={() => setScreen('login')}
            style={{
              width: '100%',
              height: '54px',
              backgroundColor: '#FFFFFF',
              color: '#DC2626',
              border: '2px solid #DC2626',
              borderRadius: '14px',
              fontSize: '16px',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Logout
          </button>
        </div>

        <VoiceButton />
        <BottomNav />
      </div>
    );
  }

  // DEFAULT/LOADING SCREEN
  return (
    <div
      style={{
        width: '390px',
        height: '844px',
        margin: '0 auto',
        backgroundColor: '#FFFFFF',
      }}
    >
      <div style={{ padding: '20px' }}>Loading...</div>
    </div>
  );
}
