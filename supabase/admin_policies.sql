-- Allow Admins to view ALL subscriptions
-- This is necessary for the User Management dashboard to show plan details for all users.

CREATE POLICY "Admins can view all subscriptions"
ON subscriptions
FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM profiles
    WHERE profiles.id = auth.uid()
    AND profiles.role = 'admin'
  )
);
