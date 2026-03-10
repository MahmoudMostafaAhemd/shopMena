-- ENUMs
CREATE TYPE user_role AS ENUM ('creator', 'brand', 'admin');
CREATE TYPE payout_method AS ENUM ('fawry', 'stc_pay', 'payoneer', 'bank_transfer');
CREATE TYPE application_status AS ENUM ('pending', 'approved', 'rejected');
CREATE TYPE conversion_status AS ENUM ('pending', 'confirmed', 'rejected');

-- profiles (extends auth.users)
CREATE TABLE profiles (
  id            UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  role          user_role NOT NULL,
  email         TEXT NOT NULL,
  full_name     TEXT,
  full_name_ar  TEXT,
  avatar_url    TEXT,
  locale        TEXT DEFAULT 'ar',
  country_code  TEXT,
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

-- creator_profiles
CREATE TABLE creator_profiles (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id           UUID REFERENCES profiles(id) ON DELETE CASCADE,
  handle            TEXT UNIQUE NOT NULL,
  bio               TEXT,
  bio_ar            TEXT,
  cover_image_url   TEXT,
  niche             TEXT[],
  storefront_theme  JSONB DEFAULT '{}',
  is_featured       BOOLEAN DEFAULT FALSE,
  created_at        TIMESTAMPTZ DEFAULT NOW()
);

-- brand_profiles
CREATE TABLE brand_profiles (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         UUID REFERENCES profiles(id) ON DELETE CASCADE,
  brand_name      TEXT NOT NULL,
  brand_name_ar   TEXT,
  logo_url        TEXT,
  website         TEXT,
  category        TEXT,
  country_code    TEXT,
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

-- affiliate_programs (created by brands)
CREATE TABLE affiliate_programs (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  brand_id          UUID REFERENCES brand_profiles(id) ON DELETE CASCADE,
  name              TEXT NOT NULL,
  name_ar           TEXT,
  description       TEXT,
  description_ar    TEXT,
  commission_rate   NUMERIC(5,2) NOT NULL,
  cookie_days       INT DEFAULT 30,
  status            TEXT DEFAULT 'active',
  approved_creators UUID[],
  created_at        TIMESTAMPTZ DEFAULT NOW()
);

-- products
CREATE TABLE products (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  program_id    UUID REFERENCES affiliate_programs(id) ON DELETE SET NULL,
  name          TEXT NOT NULL,
  name_ar       TEXT,
  image_url     TEXT,
  price         NUMERIC(10,2),
  currency      TEXT DEFAULT 'USD',
  original_url  TEXT NOT NULL,
  category      TEXT,
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

-- affiliate_links (creator-generated links)
CREATE TABLE affiliate_links (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  creator_id    UUID REFERENCES creator_profiles(id) ON DELETE CASCADE,
  product_id    UUID REFERENCES products(id) ON DELETE SET NULL,
  program_id    UUID REFERENCES affiliate_programs(id) ON DELETE SET NULL,
  link_code     TEXT UNIQUE NOT NULL,
  original_url  TEXT NOT NULL,
  geo_rules     JSONB DEFAULT '[]',
  title         TEXT,
  image_url     TEXT,
  clicks        INT DEFAULT 0,
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

-- storefront_items (creator's curated product grid)
CREATE TABLE storefront_items (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  creator_id      UUID REFERENCES creator_profiles(id) ON DELETE CASCADE,
  link_id         UUID REFERENCES affiliate_links(id) ON DELETE CASCADE,
  collection      TEXT,
  display_order   INT DEFAULT 0,
  is_featured     BOOLEAN DEFAULT FALSE,
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

-- click_events
CREATE TABLE click_events (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  link_id           UUID REFERENCES affiliate_links(id) ON DELETE CASCADE,
  visitor_country   TEXT,
  visitor_ip        TEXT,
  user_agent        TEXT,
  referer           TEXT,
  clicked_at        TIMESTAMPTZ DEFAULT NOW()
);

-- conversions
CREATE TABLE conversions (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  link_id       UUID REFERENCES affiliate_links(id) ON DELETE SET NULL,
  creator_id    UUID REFERENCES creator_profiles(id) ON DELETE SET NULL,
  order_value   NUMERIC(10,2),
  commission    NUMERIC(10,2),
  currency      TEXT DEFAULT 'USD',
  status        conversion_status DEFAULT 'pending',
  confirmed_at  TIMESTAMPTZ,
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

-- program_applications
CREATE TABLE program_applications (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  creator_id    UUID REFERENCES creator_profiles(id) ON DELETE CASCADE,
  program_id    UUID REFERENCES affiliate_programs(id) ON DELETE CASCADE,
  status        application_status DEFAULT 'pending',
  message       TEXT,
  applied_at    TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(creator_id, program_id)
);

-- social_verifications
CREATE TABLE social_verifications (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  creator_id  UUID REFERENCES creator_profiles(id) ON DELETE CASCADE,
  platform    TEXT NOT NULL,
  handle      TEXT,
  followers   INT,
  verified_at TIMESTAMPTZ
);

-- payout_requests
CREATE TABLE payout_requests (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  creator_id      UUID REFERENCES creator_profiles(id) ON DELETE CASCADE,
  amount          NUMERIC(10,2) NOT NULL,
  currency        TEXT DEFAULT 'USD',
  method          payout_method NOT NULL,
  method_details  JSONB,
  status          TEXT DEFAULT 'pending',
  processed_at    TIMESTAMPTZ,
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_creator_profiles_handle ON creator_profiles(handle);
CREATE INDEX idx_affiliate_links_link_code ON affiliate_links(link_code);
CREATE INDEX idx_affiliate_links_creator ON affiliate_links(creator_id);
CREATE INDEX idx_click_events_link_id ON click_events(link_id);
CREATE INDEX idx_click_events_clicked_at ON click_events(clicked_at);
CREATE INDEX idx_conversions_creator ON conversions(creator_id);
CREATE INDEX idx_storefront_items_creator ON storefront_items(creator_id);
CREATE INDEX idx_program_applications_creator ON program_applications(creator_id);
CREATE INDEX idx_program_applications_program ON program_applications(program_id);
