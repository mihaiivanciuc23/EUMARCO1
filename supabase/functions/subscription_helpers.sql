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
    active_pkg TEXT;
    has_addon BOOLEAN;
BEGIN
    -- Get the most powerful active subscription
    SELECT package_id, has_seller_addon INTO active_pkg, has_addon
    FROM subscriptions
    WHERE user_id = user_uuid
      AND status = 'active'
      AND end_date > NOW()
    ORDER BY 
        CASE 
            WHEN package_id = 'franchise-premium' THEN 1
            WHEN package_id = 'franchise-standard' THEN 2
            WHEN package_id LIKE 'seller-%' THEN 3
            WHEN has_seller_addon = TRUE THEN 4 -- Buyer with seller addon
            ELSE 5
        END ASC
    LIMIT 1;

    -- Return limit based on package and addon
    IF active_pkg = 'franchise-premium' THEN
        RETURN 5;
    ELSIF active_pkg IS NOT NULL THEN
        -- If it's a dedicated seller package OR a buyer package with the addon
        IF active_pkg LIKE 'seller-%' OR active_pkg LIKE 'franchise-%' OR has_addon = TRUE THEN
            RETURN 1;
        END IF;
    END IF;
    
    RETURN 0; -- Default: no publishing rights
END;
$$;
