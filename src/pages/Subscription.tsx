import { Check } from 'lucide-react';

const plans = [
  {
    name: 'Basic',
    price: 9.99,
    features: [
      '5 הורדות לחודש',
      'איכות סטנדרטית',
      'גישה לקטלוג הבסיסי',
      'תמיכה בסיסית'
    ]
  },
  {
    name: 'Pro',
    price: 19.99,
    popular: true,
    features: [
      '20 הורדות לחודש',
      'איכות HD',
      'גישה לכל הקטלוג',
      'תמיכה מהירה',
      'עדכונים מוקדמים'
    ]
  },
  {
    name: 'Premium',
    price: 39.99,
    features: [
      'הורדות ללא הגבלה',
      'איכות HD מקסימלית',
      'גישה בלעדית לשירים חדשים',
      'תמיכה עדיפה 24/7',
      'עדכונים מוקדמים',
      'מסלולים מותאמים אישית'
    ]
  }
];

export default function Subscription() {
  const handleSubscribe = (planName: string) => {
    alert(`תכונה זו תהיה זמינה בקרוב עבור ${planName}. אנא הוסף את מפתח ה-Stripe שלך.\n\nhttps://bolt.new/setup/stripe`);
  };

  return (
    <div style={{
      padding: '60px 24px',
      minHeight: 'calc(100vh - 73px)',
      background: 'linear-gradient(135deg, #000000 0%, #1a1a1a 100%)'
    }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h1 style={{
            fontSize: '48px',
            fontWeight: 'bold',
            marginBottom: '16px',
            background: 'linear-gradient(135deg, #ffffff 0%, #ff0000 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            בחר את המנוי שלך
          </h1>
          <p style={{
            fontSize: '20px',
            color: 'var(--text-secondary)',
            maxWidth: '600px',
            margin: '0 auto'
          }}>
            גישה בלתי מוגבלת לאלפי פלייבקים איכותיים
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '32px',
          maxWidth: '1100px',
          margin: '0 auto'
        }}>
          {plans.map((plan) => (
            <div
              key={plan.name}
              className="card"
              style={{
                position: 'relative',
                padding: '40px',
                border: plan.popular ? '2px solid var(--accent)' : '1px solid var(--border)',
                transform: plan.popular ? 'scale(1.05)' : 'scale(1)',
                boxShadow: plan.popular ? '0 12px 32px rgba(255, 0, 0, 0.2)' : 'none'
              }}
            >
              {plan.popular && (
                <div style={{
                  position: 'absolute',
                  top: '-12px',
                  right: '50%',
                  transform: 'translateX(50%)',
                  background: 'var(--accent)',
                  padding: '4px 20px',
                  borderRadius: '20px',
                  fontSize: '14px',
                  fontWeight: 'bold'
                }}>
                  הכי פופולרי
                </div>
              )}

              <h3 style={{
                fontSize: '28px',
                fontWeight: 'bold',
                marginBottom: '16px',
                textAlign: 'center'
              }}>
                {plan.name}
              </h3>

              <div style={{
                textAlign: 'center',
                marginBottom: '32px',
                paddingBottom: '32px',
                borderBottom: '1px solid var(--border)'
              }}>
                <span style={{
                  fontSize: '48px',
                  fontWeight: 'bold',
                  color: 'var(--accent)'
                }}>
                  ${plan.price}
                </span>
                <span style={{
                  fontSize: '18px',
                  color: 'var(--text-secondary)',
                  marginRight: '8px'
                }}>
                  לחודש
                </span>
              </div>

              <ul style={{
                listStyle: 'none',
                marginBottom: '32px',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px'
              }}>
                {plan.features.map((feature, index) => (
                  <li
                    key={index}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      color: 'var(--text-secondary)'
                    }}
                  >
                    <Check size={20} color="#00ff00" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => handleSubscribe(plan.name)}
                className="btn"
                style={{
                  width: '100%',
                  background: plan.popular ? 'var(--accent)' : 'var(--secondary)',
                  color: 'var(--text)',
                  border: plan.popular ? 'none' : '1px solid var(--border)'
                }}
              >
                {plan.popular ? 'התחל עכשיו' : 'בחר תוכנית'}
              </button>
            </div>
          ))}
        </div>

        <div style={{
          marginTop: '60px',
          textAlign: 'center',
          padding: '40px',
          background: 'var(--secondary)',
          borderRadius: '12px',
          border: '1px solid var(--border)'
        }}>
          <h3 style={{ fontSize: '24px', marginBottom: '16px' }}>
            צריך עזרה לבחור?
          </h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>
            אנחנו כאן לעזור לך למצוא את התוכנית המושלמת לצרכים שלך
          </p>
          <button className="btn btn-secondary">
            צור קשר
          </button>
        </div>
      </div>
    </div>
  );
}
