import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import SearchBar from '../components/SearchBar';
import { supabase } from '../lib/supabase';
import { Music, DollarSign } from 'lucide-react';

interface Playback {
  id: string;
  title: string;
  artist: string;
  genre: string;
  price: number;
  image_url: string;
  created_at: string;
}

export default function Catalog() {
  const [searchQuery, setSearchQuery] = useState('');
  const [playbacks, setPlaybacks] = useState<Playback[]>([]);
  const [filteredPlaybacks, setFilteredPlaybacks] = useState<Playback[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPlaybacks();
  }, []);

  useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredPlaybacks(playbacks);
    } else {
      const filtered = playbacks.filter(
        (playback) =>
          playback.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          playback.artist.toLowerCase().includes(searchQuery.toLowerCase()) ||
          playback.genre.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredPlaybacks(filtered);
    }
  }, [searchQuery, playbacks]);

  async function fetchPlaybacks() {
    try {
      const { data, error } = await supabase
        .from('playbacks')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setPlaybacks(data || []);
      setFilteredPlaybacks(data || []);
    } catch (error) {
      console.error('Error fetching playbacks:', error);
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
        <div style={{ marginBottom: '48px' }}>
          <h1 style={{
            fontSize: '42px',
            fontWeight: 'bold',
            textAlign: 'center',
            marginBottom: '16px'
          }}>
            קטלוג הפלייבקים
          </h1>
          <p style={{
            textAlign: 'center',
            color: 'var(--text-secondary)',
            fontSize: '18px',
            marginBottom: '32px'
          }}>
            {filteredPlaybacks.length} פלייבקים זמינים
          </p>
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
        </div>

        {filteredPlaybacks.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '60px 20px',
            color: 'var(--text-secondary)'
          }}>
            <Music size={64} style={{ margin: '0 auto 24px', opacity: 0.3 }} />
            <p style={{ fontSize: '20px' }}>
              {searchQuery ? 'לא נמצאו תוצאות חיפוש' : 'אין פלייבקים זמינים כרגע'}
            </p>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '24px'
          }}>
            {filteredPlaybacks.map((playback) => (
              <Link
                key={playback.id}
                to={`/playback/${playback.id}`}
                className="card"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  height: '100%',
                  textDecoration: 'none'
                }}
              >
                <div style={{
                  width: '100%',
                  height: '200px',
                  background: `linear-gradient(135deg, #1a1a1a 0%, #2a2a2a 100%), url(${playback.image_url})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  borderRadius: '8px',
                  marginBottom: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <Music size={48} color="var(--accent)" />
                </div>
                <h3 style={{
                  fontSize: '20px',
                  fontWeight: 'bold',
                  marginBottom: '8px',
                  color: 'var(--text)'
                }}>
                  {playback.title}
                </h3>
                <p style={{
                  color: 'var(--text-secondary)',
                  marginBottom: '8px'
                }}>
                  {playback.artist}
                </p>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginTop: 'auto',
                  paddingTop: '16px',
                  borderTop: '1px solid var(--border)'
                }}>
                  <span style={{
                    background: 'var(--hover)',
                    padding: '4px 12px',
                    borderRadius: '6px',
                    fontSize: '14px',
                    color: 'var(--text-secondary)'
                  }}>
                    {playback.genre}
                  </span>
                  <span style={{
                    fontSize: '20px',
                    fontWeight: 'bold',
                    color: 'var(--accent)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}>
                    <DollarSign size={20} />
                    {playback.price}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
