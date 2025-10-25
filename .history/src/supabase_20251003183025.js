import { createClient } from "@supabase/supabase-js";
const supabaseUrl = "https://bmmpyfpshzyrufktckpd.supabase.cox";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJtbXB5ZnBzaHp5cnVma3Rja3BkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTI5OTU4OTQsImV4cCI6MjA2ODU3MTg5NH0.GPbasWj_ts2lxIL5LL6FYPZqG6rQSAZLaoxCn4Oh1x4";
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
