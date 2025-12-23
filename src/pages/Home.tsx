import { Link } from 'react-router-dom';
import { Music, Download, Star, TrendingUp } from 'lucide-react';

export default function Home() {
  return (
    <div>
      <section style={{
        background: 'linear-gradient(135deg, #1a1a1a 0%, #000000 100%)',
        padding: '80px 24px',
        textAlign: 'center'
      }}>
        <div className="container">
          <h1 style={{
            fontSize: '56px',
            fontWeight: 'bold',
            marginBottom: '24px',
            background: 'linear-gradient(135deg, #ffffff 0%, #ff0000 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            lineHeight: '1.2'
          }}>
            ברוכים הבאים ל-BlackLine
          </h1>
          <p style={{
            fontSize: '24px',
            color: 'var(--text-secondary)',
            marginBottom: '40px',
            maxWidth: '700px',
            margin: '0 auto 40px'
          }}>
            הפלטפורמה המובילה להורדת פלייבקים איכותיים לקריוקי
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/catalog" className="btn btn-primary" style={{
              fontSize: '18px',
              padding: '16px 40px'
            }}>
              עבור לקטלוג
            </Link>
            <Link to="/subscription" className="btn btn-secondary" style={{
              fontSize: '18px',
              padding: '16px 40px'
            }}>
              מנויים ומחירים
            </Link>
          </div>
        </div>
      </section>

      <section style={{ padding: '80px 24px' }}>
        <div className="container">
          <h2 style={{
            fontSize: '36px',
            fontWeight: 'bold',
            textAlign: 'center',
            marginBottom: '60px',
            color: 'var(--text)'
          }}>
            למה לבחור ב-BlackLine?
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '32px'
          }}>
            <div className="card" style={{ textAlign: 'center' }}>
              <div style={{
                width: '64px',
                height: '64px',
                background: 'var(--accent)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 24px'
              }}>
                <Music size={32} color="white" />
              </div>
              <h3 style={{ fontSize: '24px', marginBottom: '16px', fontWeight: 'bold' }}>
                איכות מעולה
              </h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                כל הפלייבקים באיכות HD ועם מיקס מקצועי
              </p>
            </div>

            <div className="card" style={{ textAlign: 'center' }}>
              <div style={{
                width: '64px',
                height: '64px',
                background: 'var(--accent)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 24px'
              }}>
                <Download size={32} color="white" />
              </div>
              <h3 style={{ fontSize: '24px', marginBottom: '16px', fontWeight: 'bold' }}>
                הורדה מהירה
              </h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                הורד את הפלייבקים שלך במהירות וללא הגבלות
              </p>
            </div>

            <div className="card" style={{ textAlign: 'center' }}>
              <div style={{
                width: '64px',
                height: '64px',
                background: 'var(--accent)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 24px'
              }}>
                <Star size={32} color="white" />
              </div>
              <h3 style={{ fontSize: '24px', marginBottom: '16px', fontWeight: 'bold' }}>
                מגוון ענק
              </h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                אלפי פלייבקים בכל הסגנונות והשפות
              </p>
            </div>

            <div className="card" style={{ textAlign: 'center' }}>
              <div style={{
                width: '64px',
                height: '64px',
                background: 'var(--accent)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 24px'
              }}>
                <TrendingUp size={32} color="white" />
              </div>
              <h3 style={{ fontSize: '24px', marginBottom: '16px', fontWeight: 'bold' }}>
                עדכונים שוטפים
              </h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                פלייבקים חדשים מתווספים כל שבוע
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
