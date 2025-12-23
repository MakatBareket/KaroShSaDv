import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../lib/supabase';
import { Download, Calendar, DollarSign, Music, Package } from 'lucide-react';

interface Purchase {
  id: string;
  created_at: string;
  price: number;
  playback_id: string;
  playbacks: {
    title: string;
    artist: string;
    genre: string;
  };
}

export default function Dashboard() {
  const { user } = useAuth();
  const [purchases, setPurchases] = useState<Purchase[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalPurchases: 0,
    totalSpent: 0
  });

  useEffect(() => {
    fetchPurchases();
  }, []);

  async function fetchPurchases() {
    try {
      const { data, error } = await supabase
        .from('purchases')
        .select(`
          *,
          playbacks (
            title,
            artist,
            genre
          )
        `)
        .eq('user_id', user?.id)
        .order('created_at', { ascending: false });

      if (error) throw error;

      setPurchases(data || []);

      const totalSpent = (data || []).reduce((sum, p) => sum + p.price, 0);
      setStats({
        totalPurchases: (data || []).length,
        totalSpent
      });
    } catch (error) {
      console.error('Error fetching purchases:', error);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '60vh'
      }}>
        <div style={{
          width: '48px',
          height: '48px',
          border: '4px solid var(--border)',
          borderTop: '4px solid var(--accent)',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite'
        }} />
      </div>
    );
  }

  return (
    <div style={{ padding: '40px 24px', minHeight: 'calc(100vh - 73px)' }}>
      <div className="container">
        <div style={{ marginBottom: '40px' }}>
          <h1 style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '8px' }}>
            הדשבורד שלי
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '18px' }}>
            {user?.email}
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '24px',
          marginBottom: '48px'
        }}>
          <div className="card" style={{
            background: 'linear-gradient(135deg, #ff0000 0%, #cc0000 100%)',
            border: 'none'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{
                width: '56px',
                height: '56px',
                background: 'rgba(255, 255, 255, 0.2)',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Package size={28} />
              </div>
              <div>
                <p style={{ fontSize: '14px', opacity: 0.9, marginBottom: '4px' }}>
                  סך רכישות
                </p>
                <p style={{ fontSize: '32px', fontWeight: 'bold' }}>
                  {stats.totalPurchases}
                </p>
              </div>
            </div>
          </div>

          <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{
                width: '56px',
                height: '56px',
                background: 'var(--hover)',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <DollarSign size={28} color="var(--accent)" />
              </div>
              <div>
                <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '4px' }}>
                  סכום כולל
                </p>
                <p style={{ fontSize: '32px', fontWeight: 'bold' }}>
                  ${stats.totalSpent.toFixed(2)}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <h2 style={{
            fontSize: '24px',
            fontWeight: 'bold',
            marginBottom: '24px',
            display: 'flex',
            alignItems: 'center',
            gap: '12px'
          }}>
            <Music size={24} color="var(--accent)" />
            הרכישות שלי
          </h2>

          {purchases.length === 0 ? (
            <div style={{
              textAlign: 'center',
              padding: '60px 20px',
              color: 'var(--text-secondary)'
            }}>
              <Download size={64} style={{ margin: '0 auto 24px', opacity: 0.3 }} />
              <p style={{ fontSize: '18px' }}>עדיין לא ביצעת רכישות</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {purchases.map((purchase) => (
                <div
                  key={purchase.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '20px',
                    background: 'var(--hover)',
                    borderRadius: '8px',
                    border: '1px solid var(--border)',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'var(--accent)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'var(--border)';
                  }}
                >
                  <div style={{ flex: 1 }}>
                    <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '4px' }}>
                      {purchase.playbacks.title}
                    </h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
                      {purchase.playbacks.artist} • {purchase.playbacks.genre}
                    </p>
                  </div>

                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '24px'
                  }}>
                    <div style={{ textAlign: 'left' }}>
                      <p style={{
                        fontSize: '20px',
                        fontWeight: 'bold',
                        color: 'var(--accent)',
                        marginBottom: '4px'
                      }}>
                        ${purchase.price}
                      </p>
                      <p style={{
                        fontSize: '14px',
                        color: 'var(--text-secondary)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px'
                      }}>
                        <Calendar size={14} />
                        {new Date(purchase.created_at).toLocaleDateString('he-IL')}
                      </p>
                    </div>

                    <button
                      className="btn"
                      style={{
                        background: 'var(--success)',
                        color: 'var(--primary)',
                        padding: '10px 20px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px'
                      }}
                    >
                      <Download size={18} />
                      הורד
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
