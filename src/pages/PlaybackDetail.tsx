import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { useAuth } from '../context/AuthContext';
import { Music, Download, DollarSign, Clock, Tag, AlertCircle } from 'lucide-react';

interface Playback {
  id: string;
  title: string;
  artist: string;
  genre: string;
  price: number;
  duration: string;
  image_url: string;
  description: string;
  created_at: string;
}

export default function PlaybackDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [playback, setPlayback] = useState<Playback | null>(null);
  const [loading, setLoading] = useState(true);
  const [purchasing, setPurchasing] = useState(false);
  const [hasPurchased, setHasPurchased] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchPlayback();
    if (user) {
      checkPurchase();
    }
  }, [id, user]);

  async function fetchPlayback() {
    try {
      const { data, error } = await supabase
        .from('playbacks')
        .select('*')
        .eq('id', id)
        .maybeSingle();

      if (error) throw error;
      setPlayback(data);
    } catch (error) {
      console.error('Error fetching playback:', error);
    } finally {
      setLoading(false);
    }
  }

  async function checkPurchase() {
    try {
      const { data } = await supabase
        .from('purchases')
        .select('*')
        .eq('user_id', user?.id)
        .eq('playback_id', id)
        .maybeSingle();

      if (data) {
        setHasPurchased(true);
      }
    } catch (error) {
      console.error('Error checking purchase:', error);
    }
  }

  async function handlePurchase() {
    if (!user) {
      navigate('/login');
      return;
    }

    setError('');
    setPurchasing(true);

    try {
      const { error } = await supabase
        .from('purchases')
        .insert({
          user_id: user.id,
          playback_id: id,
          price: playback?.price || 0
        });

      if (error) throw error;
      setHasPurchased(true);
    } catch (error: any) {
      setError('שגיאה בביצוע הרכישה');
      console.error('Error purchasing:', error);
    } finally {
      setPurchasing(false);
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

  if (!playback) {
    return (
      <div style={{
        textAlign: 'center',
        padding: '60px 20px',
        minHeight: 'calc(100vh - 73px)'
      }}>
        <AlertCircle size={64} style={{ margin: '0 auto 24px', color: 'var(--accent)' }} />
        <h2 style={{ fontSize: '28px', marginBottom: '16px' }}>הפלייבק לא נמצא</h2>
        <button onClick={() => navigate('/catalog')} className="btn btn-primary">
          חזור לקטלוג
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: '40px 24px', minHeight: 'calc(100vh - 73px)' }}>
      <div className="container" style={{ maxWidth: '900px' }}>
        <div className="card" style={{ padding: '40px' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 2fr',
            gap: '40px',
            marginBottom: '32px'
          }}>
            <div style={{
              width: '100%',
              aspectRatio: '1',
              background: `linear-gradient(135deg, #1a1a1a 0%, #2a2a2a 100%), url(${playback.image_url})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Music size={80} color="var(--accent)" />
            </div>

            <div>
              <h1 style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '16px' }}>
                {playback.title}
              </h1>
              <p style={{ fontSize: '22px', color: 'var(--text-secondary)', marginBottom: '24px' }}>
                {playback.artist}
              </p>

              <div style={{ display: 'flex', gap: '16px', marginBottom: '24px', flexWrap: 'wrap' }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  background: 'var(--hover)',
                  padding: '8px 16px',
                  borderRadius: '8px'
                }}>
                  <Tag size={18} />
                  {playback.genre}
                </div>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  background: 'var(--hover)',
                  padding: '8px 16px',
                  borderRadius: '8px'
                }}>
                  <Clock size={18} />
                  {playback.duration}
                </div>
              </div>

              <p style={{
                color: 'var(--text-secondary)',
                lineHeight: '1.6',
                marginBottom: '32px',
                fontSize: '16px'
              }}>
                {playback.description}
              </p>

              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '24px',
                paddingTop: '24px',
                borderTop: '1px solid var(--border)'
              }}>
                <div style={{ fontSize: '32px', fontWeight: 'bold', color: 'var(--accent)' }}>
                  <DollarSign size={28} style={{ display: 'inline', verticalAlign: 'middle' }} />
                  {playback.price}
                </div>
                {hasPurchased ? (
                  <button
                    className="btn"
                    style={{
                      background: 'var(--success)',
                      color: 'var(--primary)',
                      flex: 1,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px'
                    }}
                  >
                    <Download size={20} />
                    הורד עכשיו
                  </button>
                ) : (
                  <button
                    onClick={handlePurchase}
                    disabled={purchasing}
                    className="btn btn-primary"
                    style={{
                      flex: 1,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                      opacity: purchasing ? 0.7 : 1
                    }}
                  >
                    <DollarSign size={20} />
                    {purchasing ? 'מבצע רכישה...' : 'רכוש עכשיו'}
                  </button>
                )}
              </div>

              {error && (
                <div style={{
                  marginTop: '16px',
                  background: 'rgba(255, 0, 0, 0.1)',
                  border: '1px solid rgba(255, 0, 0, 0.3)',
                  borderRadius: '8px',
                  padding: '12px',
                  color: '#ff6b6b'
                }}>
                  {error}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
