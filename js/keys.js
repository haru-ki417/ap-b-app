// パソコンのキーボードで操作する
//  問題を開いているとき：← → で「問題・解答用紙・解説」を切り替える、Esc で一覧に戻る
//  （入力欄で文字を打っているときは何もしない）
(function(){
  "use strict";
  if (typeof document === "undefined") return;  // テスト（node）で読み込まれたときは何もしない
  const typing = t => t && (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable);
  document.addEventListener("keydown", e => {
    if (e.metaKey || e.ctrlKey || e.altKey || e.isComposing || typing(e.target)) return;
    const view = document.getElementById("view");
    if (!view || view.classList.contains("hidden")) return;
    if (e.key === "Escape") { const b = document.getElementById("backBtn"); if (b) { b.click(); e.preventDefault(); } return; }
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    const tabs = [...view.querySelectorAll(".tab")].filter(t => t.getClientRects().length);
    const cur = tabs.findIndex(t => t.classList.contains("on"));
    const nxt = tabs[cur + (e.key === "ArrowRight" ? 1 : -1)];
    if (nxt) { nxt.click(); e.preventDefault(); }
  });
})();
