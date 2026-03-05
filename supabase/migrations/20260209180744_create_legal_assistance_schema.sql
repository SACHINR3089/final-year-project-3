/*
  # Smart Legal Assistance Framework - Database Schema

  ## Overview
  This migration creates the complete database schema for the Smart Legal Assistance System,
  including tables for lawyers, law updates, chat responses, and daily government updates.

  ## New Tables

  ### 1. `lawyers`
  Stores lawyer/advocate profile information
  - `id` (uuid, primary key) - Unique identifier
  - `name` (text) - Lawyer's full name
  - `specialization` (text) - Area of legal expertise
  - `description` (text) - Brief description of the lawyer
  - `cases_won` (integer) - Number of cases won
  - `phone` (text) - Contact phone number
  - `email` (text) - Contact email address
  - `profile_image` (text) - URL to profile image
  - `created_at` (timestamptz) - Record creation timestamp

  ### 2. `law_updates`
  Stores government law and regulation updates
  - `id` (uuid, primary key) - Unique identifier
  - `title` (text) - Update title
  - `description` (text) - Detailed description
  - `category` (text) - Category (e.g., Traffic, Consumer Protection, Cybercrime)
  - `update_date` (date) - Date of the update
  - `created_at` (timestamptz) - Record creation timestamp

  ### 3. `chat_responses`
  Stores predefined question-answer pairs for the chatbot
  - `id` (uuid, primary key) - Unique identifier
  - `question` (text) - Sample question
  - `answer` (text) - Predefined response
  - `category` (text) - Legal category
  - `created_at` (timestamptz) - Record creation timestamp

  ### 4. `daily_updates`
  Stores daily government law updates for the homepage carousel
  - `id` (uuid, primary key) - Unique identifier
  - `title` (text) - Update headline
  - `description` (text) - Brief description
  - `date` (date) - Update date
  - `created_at` (timestamptz) - Record creation timestamp

  ## Security
  - All tables have RLS enabled
  - Public read access is granted for all tables (no authentication required for this academic prototype)
*/

-- Create lawyers table
CREATE TABLE IF NOT EXISTS lawyers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  specialization text NOT NULL,
  description text NOT NULL,
  cases_won integer DEFAULT 0,
  phone text NOT NULL,
  email text NOT NULL,
  profile_image text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

-- Create law_updates table
CREATE TABLE IF NOT EXISTS law_updates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  category text NOT NULL,
  update_date date DEFAULT CURRENT_DATE,
  created_at timestamptz DEFAULT now()
);

-- Create chat_responses table
CREATE TABLE IF NOT EXISTS chat_responses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  question text NOT NULL,
  answer text NOT NULL,
  category text DEFAULT 'General',
  created_at timestamptz DEFAULT now()
);

-- Create daily_updates table
CREATE TABLE IF NOT EXISTS daily_updates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  date date DEFAULT CURRENT_DATE,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS on all tables
ALTER TABLE lawyers ENABLE ROW LEVEL SECURITY;
ALTER TABLE law_updates ENABLE ROW LEVEL SECURITY;
ALTER TABLE chat_responses ENABLE ROW LEVEL SECURITY;
ALTER TABLE daily_updates ENABLE ROW LEVEL SECURITY;

-- Create policies for public read access (academic prototype - no auth required)
CREATE POLICY "Allow public read access to lawyers"
  ON lawyers FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Allow public read access to law_updates"
  ON law_updates FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Allow public read access to chat_responses"
  ON chat_responses FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Allow public read access to daily_updates"
  ON daily_updates FOR SELECT
  TO anon
  USING (true);