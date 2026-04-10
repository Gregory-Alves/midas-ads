import { createClient } from "@supabase/supabase-js"

const supabaseUrl = "https://oshchanhtiwxttgwfubo.supabase.co"
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9zaGNoYW5odGl3eHR0Z3dmdWJvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzU4MTk1MTQsImV4cCI6MjA5MTM5NTUxNH0.iDjpg1wkTIzZZGxKNfzbNXhaMZJ1g83v-JvJHSKF3Cs"

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
