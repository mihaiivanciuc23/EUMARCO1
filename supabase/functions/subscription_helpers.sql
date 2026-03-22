-- 1. Add column to subscriptions table (Run this first in SQL Editor)
-- ALTER TABLE subscriptions ADD COLUMN IF NOT EXISTS has_seller_addon BOOLEAN DEFAULT FALSE;

-- 2. Function to get the active subscription for a user
CREATE OR REPLACE FUNCTION get_active_subscription(user_uuid UUID)
RETURNS TABLE (
    id UUID,
    package_id TEXT,
    status TEXT,
    start_date TIMESTAMPTZ,
    end_date TIMESTAMPTZ,
    days_left INTEGER,
    has_seller_addon BOOLEAN
) LANGUAGE plpgsql AS $$
BEGIN
    RETURN QUERY
    SELECT 
        s.id,
        s.package_id,
        s.status,
        s.start_date,
        s.end_date,
        EXTRACT(DAY FROM (s.end_date - NOW()))::INTEGER as days_left,
        s.has_seller_addon
    FROM subscriptions s
    WHERE s.user_id = user_uuid
      AND s.status = 'active'
      AND s.end_date > NOW()
    ORDER BY s.end_date DESC
    LIMIT 1;
END;
$$;

-- 3. Function to get the listing limit for a user based on their active package and addons
CREATE OR REPLACE FUNCTION get_user_listing_limit(user_uuid UUID)
RETURNS INTEGER LANGUAGE plpgsql AS $$
DECLARE
    total_limit INTEGER := 0;
    sub RECORD;
BEGIN
    FOR sub IN 
        SELECT package_id, has_seller_addon 
        FROM subscriptions 
        WHERE user_id = user_uuid 
          AND status = 'active' 
          AND end_date > NOW()
    LOOP
        IF sub.package_id = 'franchise-premium' THEN
            total_limit := total_limit + 5;
        ELSIF sub.package_id = 'franchise-standard' OR sub.package_id LIKE 'seller-%' OR sub.has_seller_addon = TRUE THEN
            total_limit := total_limit + 1;
        ELSIF sub.package_id LIKE 'buyer-%' THEN
            -- Basic buyer (no addon) gets 0 seller listings but 1 investor listing?
            -- Actually, let's just make it 1 for investor listings.
            -- This function is slightly ambiguous because it doesn't know the category.
            -- But for now, let's make it return the SELLER limit specifically,
            -- and the frontend handles the investor one.
            NULL;
        END IF;
    END LOOP;

    RETURN total_limit;
END;
$$;
