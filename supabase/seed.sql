-- Seed data for development

-- Create test creator user (password: testpass123)
-- Note: In real usage, users are created via Supabase Auth
-- This seed creates mock data assuming UUIDs are pre-known

-- Demo brand program (visible on explore page)
-- These will be inserted after auth users are created manually

-- Example: after creating a brand user, insert:
-- INSERT INTO affiliate_programs (brand_id, name, name_ar, description, commission_rate, cookie_days)
-- VALUES (
--   '<brand_profile_id>',
--   'Summer Collection 2025',
--   'مجموعة الصيف 2025',
--   'Promote our exclusive summer fashion line for MENA creators',
--   15.00,
--   30
-- );

SELECT 'Seed file ready. Create users via Supabase Auth then run manual inserts.' AS status;
