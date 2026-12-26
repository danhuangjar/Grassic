// 导航交互：手机端汉堡菜单、手机端「项目」手风琴、电脑端「项目」下拉、语言切换
// 同一时刻只允许一个弹层打开；Esc 或点击面板外部全部收起。
// 不含任何登录态逻辑，也不依赖 Supabase。

const $ = (sel, ctx = document) => ctx.querySelector(sel)
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)]
const setExpanded = (btn, open) => { if (btn) btn.setAttribute('aria-expanded', String(open)) }

const closeGroups = () => $$('.menu-group.open').forEach(g => {
    g.classList.remove('open')
    setExpanded($('.menu-group-toggle', g), false)
})
const closeDesktop = () => $$('.sidebar .dropdown.open').forEach(d => {
    d.classList.remove('open')
    setExpanded($('.dropdown-toggle', d), false)
})
const closeLang = () => $$('.lang-dropdown.show').forEach(el => el.classList.remove('show'))
export const closeAll = () => { closeGroups(); closeDesktop(); closeLang() }

const toggleMenu = () => {
    const open = $('#mobileMenu').classList.toggle('active')
    if (!open) closeAll()
}
const toggleGroup = (btn) => {
    const g = btn.parentElement
    const willOpen = !g.classList.contains('open')
    closeAll()
    if (willOpen) g.classList.add('open')
    setExpanded(btn, willOpen)
}
const toggleProject = (btn) => {
    const d = btn.closest('.dropdown')
    const willOpen = !d.classList.contains('open')
    closeAll()
    if (willOpen) d.classList.add('open')
    setExpanded(btn, willOpen)
}
const toggleLang = (trigger) => {
    const el = trigger.nextElementSibling
    const willOpen = !!el && !el.classList.contains('show')
    closeAll()
    if (willOpen) el.classList.add('show')
}

export function initNav() {
    document.addEventListener('click', (e) => {
        const t = e.target
        if (!t.closest) return
        if (t.closest('.menu-btn')) return toggleMenu()
        const lang = t.closest('.lang-trigger')
        if (lang) { e.preventDefault(); return toggleLang(lang) }
        const group = t.closest('.menu-group-toggle')
        if (group) return toggleGroup(group)
        const proj = t.closest('.dropdown-toggle')
        if (proj) return toggleProject(proj)
        // 面板内部操作（选择文字、滚动）不关闭
        if (t.closest('.lang-dropdown, .dropdown-content')) return
        closeAll()
        $('#mobileMenu').classList.remove('active')
    })
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeAll() })
}
