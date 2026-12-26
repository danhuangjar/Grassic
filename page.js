// Grassic —— 内容页入口（9 个页面共用）
// 具体逻辑分在 /nav.js（导航弹层）与 /session.js（登录态），本文件只负责装配。
import { initNav } from '/nav.js'
import { initSession } from '/session.js'

initNav()
initSession()
