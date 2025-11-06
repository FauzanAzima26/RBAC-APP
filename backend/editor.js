import { supabase } from './supabase.js' // atau db.js sesuai setup

const { data, error } = await supabase.auth.admin.createUser({
  email: 'editor@example.com',
  password: 'editor123',
  email_confirm: true, // langsung dianggap verified
  user_metadata: { role: 'editor' }
})

if (error) console.error('Failed to create editor:', error)
else console.log('Editor user created:', data)
