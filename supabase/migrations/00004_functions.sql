-- Function: handle_new_user
-- Creates a profile row when a new user signs up via Supabase Auth
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, role, email, full_name, locale)
  VALUES (
    NEW.id,
    COALESCE((NEW.raw_user_meta_data->>'role')::user_role, 'creator'),
    NEW.email,
    NEW.raw_user_meta_data->>'full_name',
    COALESCE(NEW.raw_user_meta_data->>'locale', 'ar')
  );
  RETURN NEW;
END;
$$;

-- Trigger for new user creation
CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Function: increment_link_clicks
-- Safely increments click count for an affiliate link
CREATE OR REPLACE FUNCTION public.increment_link_clicks(p_link_id UUID)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  UPDATE affiliate_links
  SET clicks = clicks + 1
  WHERE id = p_link_id;
END;
$$;

-- Function: calculate_commission
-- Calculates commission amount for a given order value and program
CREATE OR REPLACE FUNCTION public.calculate_commission(
  p_order_value NUMERIC,
  p_program_id  UUID
)
RETURNS NUMERIC
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_rate NUMERIC;
BEGIN
  SELECT commission_rate INTO v_rate
  FROM affiliate_programs
  WHERE id = p_program_id;

  IF v_rate IS NULL THEN
    RETURN 0;
  END IF;

  RETURN ROUND((p_order_value * v_rate / 100), 2);
END;
$$;

-- Function: get_creator_earnings_summary
-- Returns aggregated earnings for a creator
CREATE OR REPLACE FUNCTION public.get_creator_earnings_summary(p_creator_id UUID)
RETURNS TABLE (
  total_earned    NUMERIC,
  pending         NUMERIC,
  confirmed       NUMERIC,
  total_clicks    BIGINT,
  total_conversions BIGINT
)
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  RETURN QUERY
  SELECT
    COALESCE(SUM(c.commission), 0) AS total_earned,
    COALESCE(SUM(CASE WHEN c.status = 'pending' THEN c.commission ELSE 0 END), 0) AS pending,
    COALESCE(SUM(CASE WHEN c.status = 'confirmed' THEN c.commission ELSE 0 END), 0) AS confirmed,
    COALESCE((SELECT SUM(al.clicks) FROM affiliate_links al WHERE al.creator_id = p_creator_id), 0) AS total_clicks,
    COUNT(c.id) AS total_conversions
  FROM conversions c
  WHERE c.creator_id = p_creator_id;
END;
$$;

-- Function: get_clicks_by_day
-- Returns daily click counts for a creator over the last N days
CREATE OR REPLACE FUNCTION public.get_clicks_by_day(
  p_creator_id UUID,
  p_days       INT DEFAULT 30
)
RETURNS TABLE (
  day    DATE,
  clicks BIGINT
)
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  RETURN QUERY
  SELECT
    DATE(ce.clicked_at) AS day,
    COUNT(ce.id) AS clicks
  FROM click_events ce
  JOIN affiliate_links al ON al.id = ce.link_id
  WHERE al.creator_id = p_creator_id
    AND ce.clicked_at >= NOW() - INTERVAL '1 day' * p_days
  GROUP BY DATE(ce.clicked_at)
  ORDER BY day ASC;
END;
$$;

-- Grant execute permissions
GRANT EXECUTE ON FUNCTION public.handle_new_user() TO authenticated;
GRANT EXECUTE ON FUNCTION public.increment_link_clicks(UUID) TO authenticated, anon;
GRANT EXECUTE ON FUNCTION public.calculate_commission(NUMERIC, UUID) TO authenticated;
GRANT EXECUTE ON FUNCTION public.get_creator_earnings_summary(UUID) TO authenticated;
GRANT EXECUTE ON FUNCTION public.get_clicks_by_day(UUID, INT) TO authenticated;
