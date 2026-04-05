import { createClient } from '@supabase/supabase-js';

/*
  Estas variables vienen del archivo .env
  React solo permite variables que comiencen con REACT_APP_
*/

const supabaseUrl = process.env.REACT_APP_SUPABASE_URL;
const supabaseAnonKey = process.env.REACT_APP_SUPABASE_ANON_KEY;

/*
  Cliente principal de Supabase que usará toda tu aplicación
*/

export const supabase = createClient(
  supabaseUrl,
  supabaseAnonKey
);