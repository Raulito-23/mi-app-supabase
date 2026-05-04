import { createClient } from '@supabase/supabase-js'
const supabaseUrl = 'https://gtsefxvyungmrgrtwpfw.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imd0c2VmeHZ5dW5nbXJncnR3cGZ3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc4NTQ1NjAsImV4cCI6MjA5MzQzMDU2MH0.DGtrQ-MAbWVvbkfgiQ9MqtKNkEoMTNhb9rsMxzZLF38'
const supabase = createClient(supabaseUrl, supabaseKey)
async function obtenerEstudiantes() {
 const { data, error } = await supabase
 .from('Estudiantes')
 .select('*')
 if (error) {
 console.log('Error:', error)
 } else {
 console.log('Datos:', data)
 }
}
obtenerEstudiantes()
