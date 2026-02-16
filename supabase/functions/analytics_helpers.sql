
-- 1. Function to increment listing views (atomic)
CREATE OR REPLACE FUNCTION increment_listing_views(listing_id UUID)
RETURNS VOID AS $$
BEGIN
    UPDATE listings
    SET views = COALESCE(views, 0) + 1
    WHERE id = listing_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 2. Function to increment listing inquiries (atomic)
CREATE OR REPLACE FUNCTION increment_listing_inquiries(listing_id UUID)
RETURNS VOID AS $$
BEGIN
    UPDATE listings
    SET inquiries = COALESCE(inquiries, 0) + 1
    WHERE id = listing_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
