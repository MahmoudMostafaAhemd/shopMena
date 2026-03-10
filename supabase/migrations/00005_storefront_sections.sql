-- ============================================================
-- 00005_storefront_sections.sql
-- Adds structured section/shelf/post system to storefronts
-- ============================================================

-- New ENUMs
CREATE TYPE section_type AS ENUM ('shelves', 'social', 'custom');
CREATE TYPE post_type    AS ENUM ('instagram', 'tiktok', 'youtube', 'manual');

-- ============================================================
-- Tables
-- ============================================================

CREATE TABLE storefront_sections (
  id            UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  creator_id    UUID        NOT NULL REFERENCES creator_profiles(id) ON DELETE CASCADE,
  name          TEXT        NOT NULL,
  type          section_type NOT NULL DEFAULT 'custom',
  display_order INT         NOT NULL DEFAULT 0,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE shelves (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  creator_id    UUID NOT NULL REFERENCES creator_profiles(id) ON DELETE CASCADE,
  section_id    UUID NOT NULL REFERENCES storefront_sections(id) ON DELETE CASCADE,
  name          TEXT NOT NULL,
  display_order INT  NOT NULL DEFAULT 0,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE shelf_items (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  shelf_id      UUID NOT NULL REFERENCES shelves(id) ON DELETE CASCADE,
  link_id       UUID NOT NULL REFERENCES affiliate_links(id) ON DELETE CASCADE,
  display_order INT  NOT NULL DEFAULT 0,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (shelf_id, link_id)
);

CREATE TABLE posts (
  id            UUID      PRIMARY KEY DEFAULT gen_random_uuid(),
  creator_id    UUID      NOT NULL REFERENCES creator_profiles(id) ON DELETE CASCADE,
  section_id    UUID      NOT NULL REFERENCES storefront_sections(id) ON DELETE CASCADE,
  type          post_type NOT NULL DEFAULT 'manual',
  source_url    TEXT,
  image_url     TEXT,
  display_order INT       NOT NULL DEFAULT 0,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE post_products (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id       UUID NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
  link_id       UUID NOT NULL REFERENCES affiliate_links(id) ON DELETE CASCADE,
  display_order INT  NOT NULL DEFAULT 0,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (post_id, link_id)
);

-- ============================================================
-- Indexes
-- ============================================================

CREATE INDEX idx_storefront_sections_creator ON storefront_sections(creator_id);
CREATE INDEX idx_shelves_section             ON shelves(section_id);
CREATE INDEX idx_shelves_creator             ON shelves(creator_id);
CREATE INDEX idx_shelf_items_shelf           ON shelf_items(shelf_id);
CREATE INDEX idx_posts_section               ON posts(section_id);
CREATE INDEX idx_posts_creator               ON posts(creator_id);
CREATE INDEX idx_post_products_post          ON post_products(post_id);

-- ============================================================
-- Row Level Security
-- ============================================================

ALTER TABLE storefront_sections ENABLE ROW LEVEL SECURITY;
ALTER TABLE shelves             ENABLE ROW LEVEL SECURITY;
ALTER TABLE shelf_items         ENABLE ROW LEVEL SECURITY;
ALTER TABLE posts               ENABLE ROW LEVEL SECURITY;
ALTER TABLE post_products       ENABLE ROW LEVEL SECURITY;

-- storefront_sections
CREATE POLICY "storefront_sections_public_read" ON storefront_sections
  FOR SELECT USING (true);

CREATE POLICY "storefront_sections_owner_insert" ON storefront_sections
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM creator_profiles cp
      WHERE cp.id = creator_id AND cp.user_id = auth.uid()
    )
  );

CREATE POLICY "storefront_sections_owner_update" ON storefront_sections
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM creator_profiles cp
      WHERE cp.id = creator_id AND cp.user_id = auth.uid()
    )
  );

CREATE POLICY "storefront_sections_owner_delete" ON storefront_sections
  FOR DELETE USING (
    EXISTS (
      SELECT 1 FROM creator_profiles cp
      WHERE cp.id = creator_id AND cp.user_id = auth.uid()
    )
  );

-- shelves
CREATE POLICY "shelves_public_read" ON shelves
  FOR SELECT USING (true);

CREATE POLICY "shelves_owner_insert" ON shelves
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM creator_profiles cp
      WHERE cp.id = creator_id AND cp.user_id = auth.uid()
    )
  );

CREATE POLICY "shelves_owner_update" ON shelves
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM creator_profiles cp
      WHERE cp.id = creator_id AND cp.user_id = auth.uid()
    )
  );

CREATE POLICY "shelves_owner_delete" ON shelves
  FOR DELETE USING (
    EXISTS (
      SELECT 1 FROM creator_profiles cp
      WHERE cp.id = creator_id AND cp.user_id = auth.uid()
    )
  );

-- shelf_items
CREATE POLICY "shelf_items_public_read" ON shelf_items
  FOR SELECT USING (true);

CREATE POLICY "shelf_items_owner_insert" ON shelf_items
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM shelves s
      JOIN creator_profiles cp ON cp.id = s.creator_id
      WHERE s.id = shelf_id AND cp.user_id = auth.uid()
    )
  );

CREATE POLICY "shelf_items_owner_update" ON shelf_items
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM shelves s
      JOIN creator_profiles cp ON cp.id = s.creator_id
      WHERE s.id = shelf_id AND cp.user_id = auth.uid()
    )
  );

CREATE POLICY "shelf_items_owner_delete" ON shelf_items
  FOR DELETE USING (
    EXISTS (
      SELECT 1 FROM shelves s
      JOIN creator_profiles cp ON cp.id = s.creator_id
      WHERE s.id = shelf_id AND cp.user_id = auth.uid()
    )
  );

-- posts
CREATE POLICY "posts_public_read" ON posts
  FOR SELECT USING (true);

CREATE POLICY "posts_owner_insert" ON posts
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM creator_profiles cp
      WHERE cp.id = creator_id AND cp.user_id = auth.uid()
    )
  );

CREATE POLICY "posts_owner_update" ON posts
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM creator_profiles cp
      WHERE cp.id = creator_id AND cp.user_id = auth.uid()
    )
  );

CREATE POLICY "posts_owner_delete" ON posts
  FOR DELETE USING (
    EXISTS (
      SELECT 1 FROM creator_profiles cp
      WHERE cp.id = creator_id AND cp.user_id = auth.uid()
    )
  );

-- post_products
CREATE POLICY "post_products_public_read" ON post_products
  FOR SELECT USING (true);

CREATE POLICY "post_products_owner_insert" ON post_products
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM posts p
      JOIN creator_profiles cp ON cp.id = p.creator_id
      WHERE p.id = post_id AND cp.user_id = auth.uid()
    )
  );

CREATE POLICY "post_products_owner_update" ON post_products
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM posts p
      JOIN creator_profiles cp ON cp.id = p.creator_id
      WHERE p.id = post_id AND cp.user_id = auth.uid()
    )
  );

CREATE POLICY "post_products_owner_delete" ON post_products
  FOR DELETE USING (
    EXISTS (
      SELECT 1 FROM posts p
      JOIN creator_profiles cp ON cp.id = p.creator_id
      WHERE p.id = post_id AND cp.user_id = auth.uid()
    )
  );

-- ============================================================
-- Data migration: existing storefront_items → shelves
-- For each creator with storefront_items, create a default
-- "Shelves" section + "منتجاتي" shelf and migrate items.
-- ============================================================

DO $$
DECLARE
  rec          RECORD;
  new_section  UUID;
  new_shelf    UUID;
BEGIN
  FOR rec IN
    SELECT DISTINCT creator_id FROM storefront_items
  LOOP
    -- Create a Shelves section for this creator
    INSERT INTO storefront_sections (creator_id, name, type, display_order)
    VALUES (rec.creator_id, 'Shelves', 'shelves', 0)
    RETURNING id INTO new_section;

    -- Create the default shelf
    INSERT INTO shelves (creator_id, section_id, name, display_order)
    VALUES (rec.creator_id, new_section, 'منتجاتي', 0)
    RETURNING id INTO new_shelf;

    -- Migrate storefront_items into shelf_items
    INSERT INTO shelf_items (shelf_id, link_id, display_order)
    SELECT new_shelf, link_id, display_order
    FROM   storefront_items
    WHERE  creator_id = rec.creator_id
    ON CONFLICT (shelf_id, link_id) DO NOTHING;
  END LOOP;
END $$;
