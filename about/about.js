/* Static landing-page copy; never reads or writes application storage. */
(() => {
'use strict';
const names=['English','简体中文','日本語'], languages=['en','zh-CN','ja'];
const copy=[
['.skip','Skip to content','跳到正文','本文へ移動'],
['#navDemo','See it work','看看怎么用','使い方を見る'],
["#getApp","Windows ↓","Windows ↓","Windows ↓"],
['.hero .eyebrow','A QUIET PLACE TO BEGIN','安静地开始','静かに始める場所'],
['#hero-title','A little time.<br><em>A page of your own.</em>','有点空闲。<br><em>写下自己的这一页。</em>','少しの時間を、<br><em>自分の一ページに。</em>'],
['.lead','Keep the things you want to do.<br class="mobile-break"> Choose one that fits right now.','把一直想做的事放在这里。<br class="mobile-break"> 有空时选一件，做一点。','やりたいことを、ここに。<br class="mobile-break"> 今できることを一つ選ぼう。'],
['.actions .primary','Open in browser ↗','打开网页版 ↗','ブラウザで開く ↗'],
['.actions .secondary','Watch the demo ↓','观看演示 ↓','デモを見る ↓'],
['.hero > .small','Free. No account. Your data stays on this device.','免费，无需注册。数据保存在当前设备。','無料、登録不要。データはこの端末に保存。'],
["figcaption", "The desktop web app with a 15-minute reading session ready to start.", "桌面网页版已选好读书活动，点「开始」就能读 15 分钟。", "デスクトップWeb版で読書を選んだ画面。「開始」で15分の読書を始められます。"],
['.steps-section .eyebrow','HOW IT WORKS','怎么开始','使い方'],
['#steps-title','From a free moment<br>to a first step.','从一点空闲，<br>到第一小步。','空いた時間から、<br>最初の一歩へ。'],
['.steps article:nth-child(1) h3','Keep your ideas.','记下想做的事。','やりたいことを残す。'],
['.steps article:nth-child(1) p','Add an activity and a small next step. Pin favorites and drag the grip to put tasks in your own order.','添加活动和下一小步。常做的任务可以置顶，也可以拖动把手调整顺序。','活動と次の一歩を追加。よく使う活動をピン留めし、ハンドルをドラッグして並べ替えられます。'],
['.steps article:nth-child(2) h3','Find what fits.','选一件合适的。','今できることを選ぶ。'],
[".steps article:nth-child(2) p", "On desktop, enter 5–180 minutes. Open Focus conditions to mark what you cannot do or whether you might be interrupted, then choose an activity.", "在电脑上输入 5–180 分钟，点「专注条件」标出不方便做的事，或选择「可能被打断」，再选一件合适的活动。", "デスクトップでは空き時間を5〜180分で入力。「集中条件」で今できないことや中断の可能性を選び、活動を決めます。"],
['.steps article:nth-child(3) h3','Start, then remember.','开始，也记下来。','始めて、記録する。'],
[".steps article:nth-child(3) p", "End the session to record your time. On desktop, click the note below the next suggestion to edit where to resume. Press Enter or click outside to save.", "结束活动后即可记录用时。在电脑上，点击推荐下方的便签写下下次从哪继续，按回车或点击便签外即可保存。", "活動を終了すると時間が記録されます。デスクトップではおすすめの下のメモをクリックし、次に始めるところを編集できます。Enterキーかメモの外側のクリックで保存します。"],
['.demo-section .eyebrow','A WALK THROUGH THE APP','跟着演示走一遍','アプリをひとめぐり'],
["#demo-title","NowWhat Walkthrough","NowWhat 操作演示","NowWhat 操作デモ"],
[".demo-details","59 seconds · English narration<br>English and Chinese subtitles.","59 秒 · 英文配音<br>英文字幕在上，中文字幕在下。","59秒 · 英語音声<br>字幕は上段が英語、下段が中国語です。"],
["#desktop-demo video a","Download the walkthrough","下载操作演示","操作デモをダウンロード"],
[".video-caption span","Add an activity → Choose focus conditions → Start → Record your session","添加活动 → 选择专注条件 → 开始 → 结束并记录","活動を追加 → 集中条件を選択 → 開始 → 終了して記録"],
['.video-caption a','Save video ↓','保存视频 ↓','動画を保存 ↓'],
['.journal .eyebrow','A RECORD OF YOUR TIME','留下时间的痕迹','時間の記録'],
['#journal-title','Your time,<br>in a journal.','你的时间，<br>在手账里。','あなたの時間を、<br>手帳に。'],
['.journal p:not(.eyebrow):not(.small)','See what you made time for. Open an activity, review your sessions, and pick up where you left off.','看看今天为哪些事留出了时间。打开活动，回顾记录，下次从这里继续。','何に時間を使えたかを振り返る。活動を開いて記録を見たら、また続きから。'],
['.journal .small','Light and dark themes. English, Chinese and Japanese.<br>Export a backup in Settings to keep a copy.','浅色与深色主题，支持中英日。<br>可以在设置中导出备份。','ライト・ダークテーマ、英語・中国語・日本語に対応。<br>設定からバックアップを書き出せます。'],
[".download-section .eyebrow","WINDOWS · 1.4.6","WINDOWS · 1.4.6","WINDOWS · 1.4.6"],
['#download-title','Make room for<br><em>one small thing.</em>','留一点时间，<br><em>做一件小事。</em>','小さなことを一つ、<br><em>始める余白を。</em>'],
[".text-link","Open the web app on a computer or phone ↗","在电脑或手机上打开网页版 ↗","パソコン・スマートフォンで Web 版を開く ↗"],
[".download:nth-child(1) small","Windows 10 / 11 · 64-bit · 1.4.6","Windows 10 / 11 · 64 位 · 1.4.6","Windows 10 / 11 · 64ビット · 1.4.6"],
[".download > span:last-child","Download ↓","下载 ↓","ダウンロード ↓"],
[".downloads > .small","The Windows app works offline. Setup needs internet if the WebView2 runtime is missing.","Windows 版可离线使用。如果电脑上缺少 WebView2，首次安装需要联网。","Windows 版はオフラインで使えます。WebView2 が未導入の場合、初回のセットアップにはインターネット接続が必要です。"],
['.downloads summary','Installation and updates','安装与更新','インストールと更新'],
[".downloads details p:nth-of-type(1)","Windows may show an unknown-publisher notice.","Windows 可能会提示「未知发布者」。","Windows で「不明な発行元」と表示される場合があります。"],
['.downloads details p:nth-of-type(2)','Back up before updating. Install over your existing 1.1–1.4 app to keep its data. From Windows 1.0, export first and restore in Settings.','更新前先导出备份。1.1–1.4 版本可覆盖安装，保留数据；Windows 1.0 请先导出，再到新版设置中恢复。','更新前にバックアップを。1.1〜1.4 は上書きでデータを保持できます。Windows 1.0 は先に書き出し、新版の設定で復元してください。'],
['.downloads details a','Release notes ↗','版本说明 ↗','更新内容 ↗'],
['.privacy p','No account. No automatic sync.<br>Your activities, settings and history stay on this device.','无需注册，不自动同步。<br>活动、设置和历史记录保存在当前设备。','登録不要、自動同期なし。<br>活動・設定・履歴はこの端末に保存されます。'],
['.privacy a','Open source, with care ↗','开源，也用心 ↗','オープンソース ↗'],
['footer > a:last-child','MIT License ↗','MIT 许可 ↗','MIT ライセンス ↗']
];
const titles=['Now What — A little time. A page of your own.','Now What — 有点空闲，现在就开始。','Now What — 少しの時間を、自分の一歩に。'];
const descriptions=["Use Now What in your browser on a computer or phone. A Windows installer is also available.","在电脑和手机上打开网页版，也可以在 Windows 上下载安装包。","パソコンやスマートフォンのブラウザで使えます。Windows ではインストーラーも利用できます。"];
const picker=document.querySelector('.language-picker'),trigger=picker.querySelector('.language-trigger'),options=picker.querySelector('.language-options');
function open(value){picker.classList.toggle('is-open',value);trigger.setAttribute('aria-expanded',String(value));}
function select(i){
 document.documentElement.lang=languages[i];document.title=titles[i];
 document.querySelector('meta[name="description"]').content=descriptions[i];
 document.querySelector('meta[property="og:title"]').content=titles[i];
 for(const [selector,...text] of copy) document.querySelectorAll(selector).forEach(el=>{el.innerHTML=text[i];});
 document.getElementById('languageCurrent').textContent=names[i];
 const label=['Language','语言','言語'][i];trigger.setAttribute('aria-label',label+': '+names[i]);options.setAttribute('aria-label',label);
 document.querySelector('nav').setAttribute('aria-label',['Main navigation','主导航','メインナビゲーション'][i]);
 document.querySelector('.hero-image img').src = '../docs/images/web-home-2026-11-26-' + languages[i] + '.jpg';
 document.querySelector('.journal img').src = 'assets/journal-1.4.4-' + languages[i] + '.jpg';
 document.querySelector('.hero-image img').alt=['Now What: choose time and conditions, then start.','Now What：选好时间与条件，开始活动。','Now What：時間と条件を選んで活動を始める。'][i];
 document.querySelector('.journal img').alt=['Activity sessions and time spent in the Journal.','手账日历展示活动记录和投入时间。','記録画面に活動と所要時間が表示される。'][i];
 document.querySelector('#desktop-demo video').setAttribute('aria-label',document.getElementById('demo-title').textContent);
 options.querySelectorAll('[data-lang]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.lang===languages[i])));
}
// Hover opens the pointer menu. Clicking the trigger never toggles it.
picker.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch')open(true);});
picker.addEventListener('pointerleave',()=>open(false));
// Keyboard access supplements hover, without click-to-open behavior.
trigger.addEventListener('keydown',e=>{if(['ArrowDown','Enter',' '].includes(e.key)){e.preventDefault();open(true);options.querySelector('[aria-pressed="true"]').focus();}});
picker.addEventListener('keydown',e=>{if(e.key==='Escape'){open(false);trigger.focus();}});
picker.addEventListener('focusout',e=>{if(!picker.contains(e.relatedTarget))open(false);});
options.querySelectorAll('[data-lang]').forEach(el=>el.addEventListener('click',()=>{select(languages.indexOf(el.dataset.lang));open(false);trigger.focus();}));
// The shared entry opens in English. Localized links choose their edition explicitly.
const entry = location.pathname.split('/').pop();
select(entry === 'zh-CN.html' ? 1 : entry === 'ja.html' ? 2 : 0);
})();

