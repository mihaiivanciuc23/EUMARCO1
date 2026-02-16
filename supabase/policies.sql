-- Enable Row Level Security on the subscriptions table if not already enabled
ALTER TABLE subscriptions ENABLE ROW LEVEL SECURITY;

-- Policy: Users can view their own subscriptions
-- This allows the dashboard to fetch the subscription data for the logged-in user.
CREATE POLICY "Users can view own subscriptions" 
ON subscriptions 
FOR SELECT 
USING (auth.uid() = user_id);

-- Policy: Users can view their own profile (just in case)
-- CREATE POLICY "Users can view own profile" 
-- ON profiles 
-- FOR SELECT 
-- USING (auth.uid() = id);
