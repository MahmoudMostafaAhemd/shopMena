-- Enable RLS on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE creator_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE brand_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE affiliate_programs ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE affiliate_links ENABLE ROW LEVEL SECURITY;
ALTER TABLE storefront_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE click_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE conversions ENABLE ROW LEVEL SECURITY;
ALTER TABLE program_applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE social_verifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE payout_requests ENABLE ROW LEVEL SECURITY;

-- profiles: users can read/update their own profile
CREATE POLICY "profiles_select_own" ON profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "profiles_update_own" ON profiles
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "profiles_insert_own" ON profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

-- creator_profiles: public read, owner write
CREATE POLICY "creator_profiles_public_read" ON creator_profiles
  FOR SELECT USING (true);

CREATE POLICY "creator_profiles_owner_insert" ON creator_profiles
  FOR INSERT WITH CHECK (
    auth.uid() = user_id
  );

CREATE POLICY "creator_profiles_owner_update" ON creator_profiles
  FOR UPDATE USING (
    auth.uid() = user_id
  );

-- brand_profiles: public read, owner write
CREATE POLICY "brand_profiles_public_read" ON brand_profiles
  FOR SELECT USING (true);

CREATE POLICY "brand_profiles_owner_insert" ON brand_profiles
  FOR INSERT WITH CHECK (
    auth.uid() = user_id
  );

CREATE POLICY "brand_profiles_owner_update" ON brand_profiles
  FOR UPDATE USING (
    auth.uid() = user_id
  );

-- affiliate_programs: public read (active), brand owner write
CREATE POLICY "affiliate_programs_public_read" ON affiliate_programs
  FOR SELECT USING (status = 'active');

CREATE POLICY "affiliate_programs_brand_insert" ON affiliate_programs
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM brand_profiles bp
      WHERE bp.id = brand_id AND bp.user_id = auth.uid()
    )
  );

CREATE POLICY "affiliate_programs_brand_update" ON affiliate_programs
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM brand_profiles bp
      WHERE bp.id = brand_id AND bp.user_id = auth.uid()
    )
  );

-- products: public read, brand owner write
CREATE POLICY "products_public_read" ON products
  FOR SELECT USING (true);

CREATE POLICY "products_brand_insert" ON products
  FOR INSERT WITH CHECK (
    program_id IS NULL OR
    EXISTS (
      SELECT 1 FROM affiliate_programs ap
      JOIN brand_profiles bp ON bp.id = ap.brand_id
      WHERE ap.id = program_id AND bp.user_id = auth.uid()
    )
  );

CREATE POLICY "products_brand_update" ON products
  FOR UPDATE USING (
    program_id IS NULL OR
    EXISTS (
      SELECT 1 FROM affiliate_programs ap
      JOIN brand_profiles bp ON bp.id = ap.brand_id
      WHERE ap.id = program_id AND bp.user_id = auth.uid()
    )
  );

-- affiliate_links: public read, creator owner write
CREATE POLICY "affiliate_links_public_read" ON affiliate_links
  FOR SELECT USING (true);

CREATE POLICY "affiliate_links_creator_insert" ON affiliate_links
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM creator_profiles cp
      WHERE cp.id = creator_id AND cp.user_id = auth.uid()
    )
  );

CREATE POLICY "affiliate_links_creator_update" ON affiliate_links
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM creator_profiles cp
      WHERE cp.id = creator_id AND cp.user_id = auth.uid()
    )
  );

CREATE POLICY "affiliate_links_creator_delete" ON affiliate_links
  FOR DELETE USING (
    EXISTS (
      SELECT 1 FROM creator_profiles cp
      WHERE cp.id = creator_id AND cp.user_id = auth.uid()
    )
  );

-- storefront_items: public read, creator owner write
CREATE POLICY "storefront_items_public_read" ON storefront_items
  FOR SELECT USING (true);

CREATE POLICY "storefront_items_creator_insert" ON storefront_items
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM creator_profiles cp
      WHERE cp.id = creator_id AND cp.user_id = auth.uid()
    )
  );

CREATE POLICY "storefront_items_creator_update" ON storefront_items
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM creator_profiles cp
      WHERE cp.id = creator_id AND cp.user_id = auth.uid()
    )
  );

CREATE POLICY "storefront_items_creator_delete" ON storefront_items
  FOR DELETE USING (
    EXISTS (
      SELECT 1 FROM creator_profiles cp
      WHERE cp.id = creator_id AND cp.user_id = auth.uid()
    )
  );

-- click_events: insert-only for service role (tracked server-side)
CREATE POLICY "click_events_service_insert" ON click_events
  FOR INSERT WITH CHECK (true);

CREATE POLICY "click_events_creator_read" ON click_events
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM affiliate_links al
      JOIN creator_profiles cp ON cp.id = al.creator_id
      WHERE al.id = link_id AND cp.user_id = auth.uid()
    )
  );

-- conversions: creator can read own conversions
CREATE POLICY "conversions_creator_read" ON conversions
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM creator_profiles cp
      WHERE cp.id = creator_id AND cp.user_id = auth.uid()
    )
  );

CREATE POLICY "conversions_service_insert" ON conversions
  FOR INSERT WITH CHECK (true);

-- program_applications: creator can manage own, brand can read theirs
CREATE POLICY "applications_creator_manage" ON program_applications
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM creator_profiles cp
      WHERE cp.id = creator_id AND cp.user_id = auth.uid()
    )
  );

CREATE POLICY "applications_brand_read" ON program_applications
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM affiliate_programs ap
      JOIN brand_profiles bp ON bp.id = ap.brand_id
      WHERE ap.id = program_id AND bp.user_id = auth.uid()
    )
  );

CREATE POLICY "applications_brand_update" ON program_applications
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM affiliate_programs ap
      JOIN brand_profiles bp ON bp.id = ap.brand_id
      WHERE ap.id = program_id AND bp.user_id = auth.uid()
    )
  );

-- social_verifications: creator owns
CREATE POLICY "social_verifications_creator" ON social_verifications
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM creator_profiles cp
      WHERE cp.id = creator_id AND cp.user_id = auth.uid()
    )
  );

-- payout_requests: creator owns
CREATE POLICY "payout_requests_creator" ON payout_requests
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM creator_profiles cp
      WHERE cp.id = creator_id AND cp.user_id = auth.uid()
    )
  );
