// 登录态界面：未登录显示「注册 / 登录」，已登录换成邮箱 + 退出
// 同时接管 [data-auth]（跳本语言账号页）与 [data-signout]（退出）两类动作按钮。
import { supabase, locale } from '/supabase.js'

const PAIRS = [['pc-auth-buttons', 'pc-user-info', 'pc-user-email'],
               ['mobile-auth-buttons', 'mobile-user-info', 'mobile-user-email']]

async function refreshSession() {
    const { data: { session } } = await supabase.auth.getSession()
    const logged = !!session
    for (const [buttonsId, infoId, mailId] of PAIRS) {
        document.getElementById(buttonsId).style.display = logged ? 'none' : 'block'
        const box = document.getElementById(infoId)
        box.style.display = logged ? 'flex' : 'none'
        if (logged) document.getElementById(mailId).textContent = session.user.email
    }
}

async function signOut() {
    await supabase.auth.signOut()
    await refreshSession()
}

export function initSession() {
    document.addEventListener('click', (e) => {
        const t = e.target
        if (!t.closest) return
        if (t.closest('[data-auth]')) {
            e.preventDefault()
            location.href = '/' + locale + '/auth.html'
        } else if (t.closest('[data-signout]')) {
            e.preventDefault()
            signOut()
        }
    })
    refreshSession()
}
