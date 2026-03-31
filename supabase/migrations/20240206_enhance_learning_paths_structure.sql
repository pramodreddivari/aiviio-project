-- Add explicit columns for better manual management and querying
-- This makes the 'learning_paths_cache' table more collaborative and less dependent on opaque hashes.

-- 1. Add new columns if they don't exist
ALTER TABLE learning_paths_cache 
ADD COLUMN IF NOT EXISTS learning_style text,
ADD COLUMN IF NOT EXISTS time_commitment numeric,
ADD COLUMN IF NOT EXISTS category text; -- Stores 'goal', 'experience_level' or 'challenge' depending on persona

-- 2. Create index for faster manual filtering in dashboard
CREATE INDEX IF NOT EXISTS idx_learning_paths_manual_filter 
ON learning_paths_cache (persona, category, learning_style);

-- 3. Comment explaining the 'category' column polymorphism
COMMENT ON COLUMN learning_paths_cache.category IS 'Stores the primary differentiator for the persona, e.g., goals_working_pros ID, experience_college ID, or challenges_school_students ID.';
