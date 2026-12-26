// Grassic —— Supabase 客户端与当前语言
// 由 /app.js（内容页）与 /auth.js（账号页）共用，避免 URL / key 在各页重复硬编码。
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const SUPABASE_URL = 'https://eilhhwsbawpvfjmtjwbi.supabase.co'
const SUPABASE_ANON_KEY = 'sb_publishable_b6M1Xyi2aTEH67iH20IcGw_DqLdwbEn'

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

// 页面都挂在 /zh/ /en/ /ru/ 之下，第一段路径即当前语言
export const locale = location.pathname.split('/')[1]
