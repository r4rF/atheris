import { createClient } from '@supabase/supabase-js'

export const supabase = createClient(
  'https://hqkphjlvjxfinaaugvjl.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imhxa3Boamx2anhmaW5hYXVndmpsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ3Mzg0OTAsImV4cCI6MjA4MDMxNDQ5MH0.2szE8ar8IR7RZnfplOuW4q3ALuo8VZcw_DnZ82iJQQA'
)
