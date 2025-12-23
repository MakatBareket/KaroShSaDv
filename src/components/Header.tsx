import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Music2, User, LogOut } from 'lucide-react';

export default function Header() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  return (
    <header style={{
      background: 'linear-gradient(135deg, #000000 0%, #1a1a1a 100%)',
      borderBottom: '1px solid var(--border)',
      position: 'sticky',
      top: 0,
      zIndex: 100,
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.5)'
    }}>
      <div className="container" style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '16px 24px'
      }}>
        <Link to="/" style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          fontSize: '24px',
          fontWeight: 'bold',
          color: 'var(--text)',
          transition: 'all 0.3s ease'
        }}>
          <Music2 size={32} color="#ff0000" />
          <span style={{
            background: 'linear-gradient(135deg, #ffffff 0%, #ff0000 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>BlackLine</span>
        </Link>

        <nav style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
          <Link to="/catalog" style={{
            padding: '8px 16px',
            borderRadius: '6px',
            transition: 'all 0.3s ease',
            fontWeight: 500
          }}
          onMouseEnter={(e) => e.currentTarget.style.background = 'var(--hover)'}
          onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}>
            קטלוג פלייבקים
          </Link>

          {user ? (
            <>
              <Link to="/dashboard" style={{
                padding: '8px 16px',
                borderRadius: '6px',
                transition: 'all 0.3s ease',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontWeight: 500
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = 'var(--hover)'}
              onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}>
                <User size={18} />
                הפרופיל שלי
              </Link>
              <button onClick={handleSignOut} style={{
                padding: '8px 16px',
                borderRadius: '6px',
                background: 'var(--accent)',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontWeight: 500
              }}>
                <LogOut size={18} />
                התנתק
              </button>
            </>
          ) : (
            <>
              <Link to="/login" style={{
                padding: '8px 16px',
                borderRadius: '6px',
                transition: 'all 0.3s ease',
                fontWeight: 500
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = 'var(--hover)'}
              onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}>
                התחברות
              </Link>
              <Link to="/register" className="btn btn-primary" style={{
                padding: '8px 20px',
                fontSize: '14px'
              }}>
                הרשמה
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
