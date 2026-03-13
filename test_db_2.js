require('dotenv').config({ path: '.env.local' });
const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
sb.from('listings').select('id, title, category, status, user_id').order('created_at', { ascending: false }).limit(10).then(r => {
    console.log(JSON.stringify(r.data, null, 2));
    fs.writeFileSync('db_latest.json', JSON.stringify(r.data, null, 2), 'utf8');
});
