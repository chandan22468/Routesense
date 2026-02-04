import { supabase } from './server/db.js';

async function testConnection() {
    console.log('Testing Supabase connection...');
    const { data, error } = await supabase.from('users').select('*').limit(1);

    if (error) {
        if (error.code === 'PGRST116' || error.message.includes('relation "public.users" does not exist')) {
            console.log('✅ Connection successful! (But "users" table might be missing, which is expected before running schema.sql)');
        } else {
            console.error('❌ Connection failed:', error.message);
        }
    } else {
        console.log('✅ Connection successful!', data);
    }
}

testConnection();
