import AsyncStorage from '@react-native-async-storage/async-storage'
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = "https://vkplgkciqbfezlrfqrgb.supabase.co"
const supabasePublishableKey = "sb_publishable_o58Z6pzHYk6oSRu0tI3DXA_wdwTM5aa"

export const supabase = createClient(supabaseUrl, supabasePublishableKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
})