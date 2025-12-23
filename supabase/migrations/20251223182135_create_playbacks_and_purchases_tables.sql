/*
  # BlackLine Karaoke Database Schema

  ## Description
  This migration creates the core tables for the BlackLine karaoke playback platform.

  ## New Tables

  ### `playbacks`
  - `id` (uuid, primary key) - Unique identifier for each playback
  - `title` (text) - The song title
  - `artist` (text) - The artist name
  - `genre` (text) - Music genre (e.g., Pop, Rock, Jazz)
  - `price` (numeric) - Price in USD
  - `duration` (text) - Song duration (e.g., "3:45")
  - `image_url` (text) - URL to playback cover image
  - `description` (text) - Detailed description of the playback
  - `created_at` (timestamptz) - Timestamp when playback was added

  ### `purchases`
  - `id` (uuid, primary key) - Unique identifier for each purchase
  - `user_id` (uuid) - Reference to auth.users
  - `playback_id` (uuid) - Reference to playbacks table
  - `price` (numeric) - Price paid at time of purchase
  - `created_at` (timestamptz) - Timestamp when purchase was made

  ## Security
  - Enable Row Level Security (RLS) on all tables
  - `playbacks` table: Public read access, no write access for users
  - `purchases` table: Users can only view and create their own purchases
*/

-- Create playbacks table
CREATE TABLE IF NOT EXISTS playbacks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  artist text NOT NULL,
  genre text NOT NULL,
  price numeric NOT NULL DEFAULT 0,
  duration text DEFAULT '0:00',
  image_url text DEFAULT '',
  description text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

-- Create purchases table
CREATE TABLE IF NOT EXISTS purchases (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  playback_id uuid NOT NULL REFERENCES playbacks(id) ON DELETE CASCADE,
  price numeric NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE playbacks ENABLE ROW LEVEL SECURITY;
ALTER TABLE purchases ENABLE ROW LEVEL SECURITY;

-- Playbacks policies: Anyone can view playbacks
CREATE POLICY "Anyone can view playbacks"
  ON playbacks
  FOR SELECT
  USING (true);

-- Purchases policies: Users can view their own purchases
CREATE POLICY "Users can view own purchases"
  ON purchases
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- Purchases policies: Users can create their own purchases
CREATE POLICY "Users can create own purchases"
  ON purchases
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_playbacks_title ON playbacks(title);
CREATE INDEX IF NOT EXISTS idx_playbacks_artist ON playbacks(artist);
CREATE INDEX IF NOT EXISTS idx_playbacks_genre ON playbacks(genre);
CREATE INDEX IF NOT EXISTS idx_purchases_user_id ON purchases(user_id);
CREATE INDEX IF NOT EXISTS idx_purchases_playback_id ON purchases(playback_id);

-- Insert sample playback data
INSERT INTO playbacks (title, artist, genre, price, duration, description) VALUES
  ('שיר של חיים', 'אריק איינשטיין', 'פופ ישראלי', 9.99, '3:45', 'אחד הקלאסיקות של המוזיקה הישראלית. פלייבק באיכות HD עם כל הכלים.'),
  ('יושב על הגדר', 'אביב גפן', 'רוק', 8.99, '4:12', 'שיר רוק ישראלי אייקוני. פלייבק מקצועי עם גיטרות חשמליות וקצב חזק.'),
  ('בואי', 'אביב גפן', 'פופ רוק', 8.99, '3:58', 'שיר אהבה קלאסי. פלייבק עם הרמוניות עשירות ואיכות מעולה.'),
  ('לילה לילה', 'עברי לידר', 'מזרחי', 7.99, '4:23', 'שיר מזרחי פופולרי עם קצב מדבק. פלייבק באיכות HD עם כלי נגינה מסורתיים.'),
  ('בא לי לשיר', 'משינה', 'פופ', 9.99, '3:30', 'שיר פופ אופטימי ומרים מצב רוח. פלייבק עם הפקה מודרנית.'),
  ('מילים יפות מאלה', 'נעמי שמר', 'קלאסי ישראלי', 8.99, '3:52', 'שיר קלאסי של נעמי שמר. פלייבק אקוסטי עם גיטרה ותזמורת קלה.'),
  ('צעקה', 'ברי סחרוף', 'רוק', 9.99, '4:45', 'שיר רוק חזק ואנרגטי. פלייבק עם סאונד גראנג׳ אותנטי.'),
  ('אישה יפה', 'שלמה ארצי', 'פופ רוק', 8.99, '4:05', 'אחד השירים המוכרים של שלמה ארצי. פלייבק איכותי עם סאונד רוק קלאסי.'),
  ('יפה נוף', 'דודו טסה', 'מזרחי', 7.99, '3:48', 'שיר מזרחי פופולרי. פלייבק עם כלי הקשה וכינור מזרחי.'),
  ('שיר לשלום', 'הלהקה הצבאית', 'קלאסי ישראלי', 9.99, '3:20', 'שיר השלום המפורסם. פלייבק עם תזמורת מלאה.'),
  ('ג׳וליה', 'עידן רייכל', 'פופ', 8.99, '4:15', 'שיר אהבה רגש. פלייבק עם פסנתר ותזמורת עשירה.'),
  ('אני ואתה', 'ארקדי דוכין', 'קלאסי ישראלי', 7.99, '2:58', 'שיר ילדים קלאסי שהפך לסמל. פלייבק פשוט ונעים.')
ON CONFLICT DO NOTHING;
