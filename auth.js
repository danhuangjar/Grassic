// Grassic —— 账号页（/zh/auth.html 等）的登录与注册
// 三个语言版本共用本文件，界面文案按 locale 取表。
import { supabase, locale } from '/supabase.js'

const TEXT = {
    zh: {
        fill: '请填写邮箱和密码。',
        short: '密码至少需要 6 个字符。',
        loginFail: '登录失败: ',
        registerFail: '注册失败: ',
        sent: '验证邮件已发送至您的邮箱，请查收。',
    },
    en: {
        fill: 'Please fill in email and password.',
        short: 'Password must be at least 6 characters.',
        loginFail: 'Login Failed: ',
        registerFail: 'Registration Failed: ',
        sent: 'Verification email sent. Please check your inbox.',
    },
    ru: {
        fill: 'Заполните все поля.',
        short: 'Пароль должен быть не менее 6 символов.',
        loginFail: 'Ошибка входа: ',
        registerFail: 'Ошибка регистрации: ',
        sent: 'Письмо с подтверждением отправлено. Проверьте почту.',
    },
}
const t = TEXT[locale] || TEXT.en

const emailInput = document.getElementById('auth-email')
const passwordInput = document.getElementById('auth-password')
const msg = document.getElementById('email-msg')

const credentials = () => ({ email: emailInput.value, password: passwordInput.value })

async function logIn() {
    const { email, password } = credentials()
    if (!email || !password) return alert(t.fill)
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) alert(t.loginFail + error.message)
    else location.href = '/' + locale + '/'
}

async function register() {
    const { email, password } = credentials()
    if (!email || !password) return alert(t.fill)
    if (password.length < 6) return alert(t.short)
    const { error } = await supabase.auth.signUp({ email, password })
    if (error) {
        msg.style.display = 'none'
        msg.innerText = ''
        return alert(t.registerFail + error.message)
    }
    msg.innerText = t.sent
    msg.style.display = 'block'
}

document.addEventListener('click', (e) => {
    const btn = e.target.closest && e.target.closest('[data-do]')
    if (!btn) return
    e.preventDefault()
    if (btn.dataset.do === 'login') logIn()
    else register()
})
