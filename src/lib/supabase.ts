import { createClient } from '@supabase/supabase-js';


// Initialize database client
const supabaseUrl = 'https://ggbwoqxvkqryjndittmi.databasepad.com';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImU1NzRhMGIwLTRhMDQtNDI3ZC1hNjA2LTgwYTBkMjUyNjg4NyJ9.eyJwcm9qZWN0SWQiOiJnZ2J3b3F4dmtxcnlqbmRpdHRtaSIsInJvbGUiOiJhbm9uIiwiaWF0IjoxNzczMTIxNzYzLCJleHAiOjIwODg0ODE3NjMsImlzcyI6ImZhbW91cy5kYXRhYmFzZXBhZCIsImF1ZCI6ImZhbW91cy5jbGllbnRzIn0.Gwm428TjCfYxei-vVPr5Ar9DzAfoCIegiWv16V_RIKs';
const supabase = createClient(supabaseUrl, supabaseKey);


export { supabase };