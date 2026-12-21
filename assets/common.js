/* 共享工具函数与页面壳 */

export const $ = (sel, el = document) => el.querySelector(sel);
export const $$ = (sel, el = document) => [...el.querySelectorAll(sel)];

export function escapeHtml(str = "") {
  return String(str).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[c]));
}

let toastTimer = null;
export function toast(msg) {
  let el = $("#toast");
  if (!el) {
    el = document.createElement("div");
    el.id = "toast";
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 1600);
}

export async function copyText(text) {
  if (text == null || text === "") {
    toast("没有可复制的内容");
    return;
  }
  try {
    await navigator.clipboard.writeText(String(text));
    toast("已复制");
  } catch {
    const ta = document.createElement("textarea");
    ta.value = String(text);
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
    toast("已复制");
  }
}

/* 暗色模式：跟随系统 + 手动切换，写入 localStorage */
function initTheme() {
  const saved = localStorage.getItem("tool-theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const theme = saved || (prefersDark ? "dark" : "light");
  applyTheme(theme);

  const btn = $("#themeBtn");
  if (btn) {
    btn.textContent = theme === "dark" ? "☀️" : "🌙";
    btn.addEventListener("click", () => {
      const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      applyTheme(next);
      localStorage.setItem("tool-theme", next);
      btn.textContent = next === "dark" ? "☀️" : "🌙";
    });
  }
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
}

/* 工具页壳：返回首页链接、主题按钮 */
export function initShell() {
  initTheme();
}

/* 绑定面板内所有 [data-copy] 元素：复制其 data-copy 或对应结果值 */
export function bindCopy(root = document) {
  $$("[data-copy]", root).forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-copy-target");
      const value = target ? $(target, root).value ?? $(target, root).textContent : btn.getAttribute("data-copy");
      copyText(value);
    });
  });
}

/* 防抖 */
export function debounce(fn, wait = 120) {
  let t;
  return function (...args) {
    clearTimeout(t);
    t = setTimeout(() => fn.apply(this, args), wait);
  };
}
