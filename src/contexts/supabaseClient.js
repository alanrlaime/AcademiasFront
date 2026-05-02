import { createClient } from '@supabase/supabase-js';

// IMPORTANTE: Usa import.meta.env para Vite
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Verifica que las variables existen
if (!supabaseUrl || !supabaseAnonKey) {
  console.error('Variables de entorno faltantes:', {
    url: supabaseUrl,
    key: supabaseAnonKey ? 'Presente' : 'Faltante'
  });
  throw new Error('Faltan las variables de entorno de Supabase');
}

console.log('Conectando a Supabase en:', supabaseUrl);
export const supabase = createClient(supabaseUrl, supabaseAnonKey);