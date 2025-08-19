import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://zbyoiweoftjlbinclpmw.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpieW9pd2VvZnRqbGJpbmNscG13Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTU1NTYyMjUsImV4cCI6MjA3MTEzMjIyNX0.RgYXc8p7fIlr0Hp2dNX6psrk43clIAjAe6XXt-KsUwA';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
