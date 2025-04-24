import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://tuqimhkvexturxfcpips.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InR1cWltaGt2ZXh0dXJ4ZmNwaXBzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MTQyNTY5ODQsImV4cCI6MjAyOTgzMjk4NH0.ppbz5M_jpdLhcrhoOcteC3APnpsQ6ap3ryEiTweMkH4';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
