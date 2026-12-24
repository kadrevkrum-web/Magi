const pageStyles = "\n    :root {\n      --paper: #fffaf0;\n      --paper-deep: #f4e8d2;\n      --ink: #303b31;\n      --green: #2f684d;\n      --green-dark: #214e3a;\n      --red: #bd3f45;\n      --red-dark: #91313a;\n      --gold: #d7a94f;\n      --soft-pink: #f4d8d1;\n      --line: #dfd1b9;\n      --shadow: 0 16px 42px rgba(67, 55, 37, .13);\n    }\n    * { box-sizing: border-box; }\n    body {\n      position:relative;\n      margin: 0;\n      color: var(--ink);\n      background:\n        radial-gradient(ellipse at 9% 13%, rgba(255,255,255,.82) 0 3px, transparent 4px),\n        radial-gradient(ellipse at 83% 32%, rgba(255,255,255,.72) 0 4px, transparent 5px),\n        linear-gradient(135deg, #e8eee1 0%, #f8f0e2 48%, #f3e3da 100%);\n      background-size: 47px 47px, 71px 71px, auto;\n      min-height: 100vh;\n      font-family: \"Trebuchet MS\", \"Segoe UI\", sans-serif;\n    }\n    button, input { font: inherit; }\n    button { color: inherit; }\n    .sticker-wall { position:absolute; z-index:2; top:0; left:0; width:100%; overflow:hidden; pointer-events:none; }\n    .wall-sticker { position:absolute; display:block; object-fit:contain; opacity:.14; mix-blend-mode:multiply; filter:saturate(.8); pointer-events:none; }\n    .wall-sticker.openable-sticker { padding:0; border:0; background:transparent; opacity:.64; cursor:pointer; pointer-events:auto; z-index:5; filter:drop-shadow(0 0 12px rgba(198,72,82,.35)); transition:opacity .2s,transform .2s,filter .2s; animation:sticker-bob 4.3s ease-in-out infinite; }\n    .wall-sticker.openable-sticker:hover,.wall-sticker.openable-sticker:focus-visible { opacity:.98; transform:scale(1.09) rotate(3deg); filter:drop-shadow(0 0 16px rgba(198,72,82,.7)); outline:2px dashed #c84d59; outline-offset:3px; }\n    @keyframes sticker-bob { 0%,100% { translate:0 0; } 50% { translate:0 -7px; } }\n    .page { position:relative; z-index:1; width: min(1120px, calc(100% - 32px)); margin: 0 auto; padding: 27px 0 56px; }\n    .topline { display:flex; align-items:center; justify-content:space-between; gap:16px; margin:0 6px 17px; }\n    .brand { display:flex; align-items:center; gap:10px; color:var(--green-dark); font-size:.78rem; font-weight:800; letter-spacing:.13em; text-transform:uppercase; }\n    .brand-mark { display:grid; place-items:center; width:34px; height:34px; border:1px solid #b9cbb5; border-radius:50%; background:#f7fbf2; font-size:1.15rem; transform:rotate(-9deg); }\n    .top-note { font-family:Georgia,serif; font-style:italic; color:#6f7666; font-size:.92rem; }\n    .card { position:relative; overflow:hidden; border:1px solid rgba(148,119,76,.28); border-radius:23px; background:rgba(255,250,240,.88); box-shadow:var(--shadow); backdrop-filter:blur(1px); }\n    .hero { padding: clamp(25px, 5vw, 56px); background:linear-gradient(112deg, rgba(255,250,240,.83), rgba(255,248,231,.8)); }\n    .hero:before,.hero:after { content:\"\"; position:absolute; width:135px; height:135px; border:1px dashed rgba(47,104,77,.18); border-radius:50%; pointer-events:none; }\n    .hero:before { top:-78px; left:40%; }\n    .hero:after { bottom:-91px; right:22%; }\n    .hero-grid { position:relative; z-index:1; display:grid; grid-template-columns:1.35fr .65fr; gap:25px; align-items:center; }\n    .eyebrow { color:var(--red); text-transform:uppercase; letter-spacing:.16em; font-size:.74rem; font-weight:800; }\n    h1 { margin:.42rem 0 .58rem; color:var(--green-dark); font-family:Georgia,\"Times New Roman\",serif; font-size:clamp(2.4rem, 6vw, 4.65rem); line-height:.97; font-weight:700; letter-spacing:-.055em; }\n    h1 span { color:var(--red); font-style:italic; }\n    .hero-copy { max-width:590px; margin:0; color:#596257; font-size:clamp(1rem, 1.65vw, 1.15rem); line-height:1.65; }\n    .hero-copy strong { color:var(--red-dark); }\n    .hero-art { position:relative; min-height:220px; display:grid; place-items:center; }\n    .postcard { position:relative; width:min(265px,100%); padding:22px 18px 19px; border:1px solid #e3cda9; border-radius:7px; background:#fffdf6; box-shadow:7px 10px 0 #eadcc4, 0 8px 18px #7f705033; transform:rotate(5deg); text-align:center; }\n    .postcard:before { content:\"\"; position:absolute; inset:7px; border:1px dashed #d8c6a9; border-radius:4px; pointer-events:none; }\n    .postcard-emoji { font-size:4.7rem; filter:drop-shadow(2px 3px 0 #d9c39d); }\n    .postcard-emoji img { width:118px; height:108px; object-fit:contain; vertical-align:middle; }\n    .postcard-title { position:relative; margin:5px 0 0; color:var(--red-dark); font-family:Georgia,serif; font-size:1.16rem; font-style:italic; }\n    .postcard-stamp { position:absolute; right:15px; top:13px; display:grid; place-items:center; width:33px; height:37px; border:1px solid #d5988e; color:var(--red); font-size:.7rem; transform:rotate(7deg); }\n    .floating { position:absolute; font-size:1.8rem; animation: bob 3.1s ease-in-out infinite; }\n    .float-left { left:4%; bottom:22px; transform:rotate(-12deg); }\n    .float-right { right:0; top:18px; animation-delay:.8s; }\n    @keyframes bob { 0%,100% { translate:0 0; } 50% { translate:0 -8px; } }\n    .play-area { margin-top:20px; padding:clamp(20px,4vw,36px); background:rgba(255,250,240,.87); }\n    .play-top { display:flex; justify-content:space-between; align-items:flex-start; gap:20px; padding-bottom:21px; border-bottom:1px dashed var(--line); }\n    .play-title { margin:0; color:var(--green-dark); font-family:Georgia,serif; font-size:clamp(1.55rem,3vw,2.1rem); }\n    .play-intro { margin:6px 0 0; color:#747568; font-size:.94rem; }\n    .heart-box { min-width:185px; text-align:center; padding:9px 12px 8px; border:1px solid #ead8c9; border-radius:15px; background:#fff8f4; }\n    .heart-row { display:flex; justify-content:center; gap:7px; margin:0 0 4px; }\n    .meter-heart { color:#dfc4bc; font-size:1.55rem; line-height:1; transition:transform .35s,color .35s,text-shadow .35s; }\n    .meter-heart.on { color:#c94c58; transform:scale(1.12); text-shadow:0 3px 7px #c94c583d; }\n    .heart-caption { color:#81675f; font-size:.72rem; font-weight:700; }\n    .level-tabs { display:flex; align-items:center; gap:8px; margin:19px 0 17px; }\n    .level { display:flex; align-items:center; gap:8px; padding:8px 12px; border:1px solid #e4dac9; border-radius:999px; background:#fbf8ef; color:#89897c; font-size:.78rem; font-weight:700; }\n    .level .num { display:grid; place-items:center; width:21px; height:21px; border-radius:50%; background:#e9e5d9; font-size:.72rem; }\n    .level.active { color:var(--green-dark); border-color:#a9c5ae; background:#f0f7ed; }\n    .level.active .num { color:white; background:var(--green); }\n    .level.done { color:var(--red-dark); border-color:#e4b7aa; background:#fff3ec; }\n    .level.done .num { color:white; background:var(--red); }\n    .connector { height:1px; min-width:12px; flex:1; max-width:38px; background:#ded4c2; }\n    .game-panel { min-height:280px; border:1px solid #e9ddc9; border-radius:17px; background:linear-gradient(135deg,rgba(255,253,247,.88),rgba(251,247,237,.85)); padding:clamp(17px,3vw,27px); }\n    .game-heading { display:flex; align-items:center; gap:11px; margin-bottom:8px; }\n    .game-icon { display:grid; place-items:center; width:43px; height:43px; flex:0 0 auto; border-radius:14px; background:#f4e5d5; font-size:1.55rem; transform:rotate(-4deg); }\n    .game-heading h3 { margin:0; color:var(--green-dark); font-family:Georgia,serif; font-size:1.35rem; }\n    .game-description { margin:0 0 16px; color:#707367; font-size:.9rem; line-height:1.5; }\n    .game-status { min-height:22px; margin:13px 0 0; color:var(--red-dark); font-size:.88rem; font-weight:700; }\n    .catch-scene { position:relative; height:310px; overflow:hidden; margin-top:14px; border:1px solid #d9e3d3; border-radius:15px; background:linear-gradient(180deg,rgba(219,236,231,.78),rgba(255,252,239,.86)); }\n    .catch-scene:before { content:\"\"; position:absolute; inset:0; opacity:.42; background:radial-gradient(circle at 12% 18%,#fff 0 2px,transparent 3px),radial-gradient(circle at 76% 32%,#fff 0 3px,transparent 4px),radial-gradient(circle at 48% 11%,#fff 0 2px,transparent 3px); background-size:73px 58px,91px 83px,131px 98px; pointer-events:none; }\n    .catch-tree { position:absolute; z-index:0; left:calc(50% - 93px); bottom:-47px; font-size:12rem; opacity:.23; filter:drop-shadow(0 4px 3px #405d422b); pointer-events:none; }\n    .catch-tip { position:absolute; z-index:0; right:12px; bottom:3px; color:#78856f; font-family:Georgia,serif; font-size:.75rem; font-style:italic; }\n    .ornament-field { position:absolute; z-index:1; inset:0; overflow:hidden; }\n    .falling-ornament { position:absolute; top:-65px; width:58px; height:58px; padding:3px; border:2px solid #fff9; border-radius:50%; background:var(--orb,#d66b65); box-shadow:inset -5px -7px 10px #00000017,0 4px 7px #53422b45; cursor:pointer; animation:ornament-drop var(--fall-time,4s) linear forwards; }\n    .falling-ornament:before { content:\"\"; position:absolute; z-index:2; top:-8px; left:calc(50% - 6px); width:12px; height:8px; border:2px solid #ad8d58; border-bottom:0; border-radius:7px 7px 0 0; }\n    .falling-ornament img { width:100%; height:100%; border-radius:50%; object-fit:cover; object-position:center 28%; background:#fff; }\n    .falling-ornament.decoy img { object-position:center; }\n    .falling-ornament:focus-visible { outline:3px solid #fff; outline-offset:2px; }\n    @keyframes ornament-drop { from { transform:translateY(0) rotate(-15deg); } to { transform:translateY(385px) rotate(345deg); } }\n    .memory-grid { display:grid; grid-template-columns:repeat(4, minmax(58px, 1fr)); gap:9px; max-width:470px; margin:18px auto 0; }\n    .memory-card { min-height:76px; border:1px solid #deceb2; border-radius:13px; background:rgba(245,232,210,.92); color:transparent; font-size:1.65rem; cursor:pointer; box-shadow:0 3px 0 #d6c3a5; transition:transform .16s,background .16s; }\n    .memory-card:hover { transform:translateY(-2px); }\n    .memory-card .card-back { display:grid; place-items:center; min-height:74px; font-size:1.55rem; }\n    .memory-card img { display:none; width:100%; height:74px; object-fit:contain; border-radius:11px; background:#fff; }\n    .memory-card.show,.memory-card.matched { color:var(--ink); background:#fffefa; }\n    .memory-card.show .card-back,.memory-card.matched .card-back { display:none; }\n    .memory-card.show img,.memory-card.matched img { display:block; }\n    .memory-card.matched { border-color:#a6c4a8; background:#eff7eb; cursor:default; }\n    .confession-slots { display:flex; align-items:center; flex-direction:column; gap:9px; margin:18px auto 0; }\n    .confession-word { display:flex; justify-content:center; gap:5px; }\n    .phrase-period { align-self:flex-end; padding:0 0 3px 1px; color:var(--green-dark); font-family:Georgia,serif; font-size:1.7rem; font-weight:800; }\n    .phrase-letter { display:grid; place-items:center; width:clamp(34px,8vw,46px); height:clamp(40px,9vw,52px); padding:0; border:1px dashed #cbb996; border-radius:10px; background:#fffdf6; color:var(--green-dark); font-family:Georgia,serif; font-size:1.35rem; font-weight:800; }\n    button.phrase-letter { cursor:pointer; }\n    button.phrase-letter:hover { border-color:#c85157; background:#fff5ee; }\n    .phrase-letter.filled { border-style:solid; border-color:#a8c3a9; background:#f0f7ed; }\n    .letter-bank { display:flex; justify-content:center; flex-wrap:wrap; gap:7px; max-width:475px; margin:16px auto 0; }\n    .letter-tile { width:39px; height:43px; padding:0; border:1px solid #d6bd91; border-radius:10px; background:#fffefa; color:var(--red-dark); font-family:Georgia,serif; font-size:1.22rem; font-weight:800; cursor:pointer; box-shadow:0 3px 0 #e4d4b8; transition:transform .14s,background .14s; }\n    .letter-tile:hover:not(:disabled) { transform:translateY(-2px) rotate(-3deg); background:#fff3e5; }\n    .letter-tile:disabled { opacity:.28; cursor:default; box-shadow:none; }\n    .letter-actions { display:flex; justify-content:center; gap:9px; flex-wrap:wrap; margin-top:14px; }\n    .action.secondary { border-color:#bcae93; background:#fffdf7; color:#657160; box-shadow:0 3px 0 #ded3bf; }\n    .action { border:1px solid var(--green-dark); border-radius:999px; padding:10px 17px; background:var(--green); color:#fffdf5; font-weight:800; cursor:pointer; box-shadow:0 3px 0 #214b36; transition:transform .15s,background .15s; }\n    .action:hover { transform:translateY(-1px); background:#397c5b; }\n    .action:active { transform:translateY(2px); box-shadow:0 1px 0 #214b36; }\n    .letter-wrap { margin-top:20px; }\n    .letter { position:relative; padding:clamp(21px,4vw,40px); border:1px solid #dcc9a7; border-radius:15px; background:repeating-linear-gradient(#fffdf6 0 31px,#efe6d5 32px 33px); box-shadow:0 7px 15px #594d3020; transform:rotate(-.4deg); }\n    .letter.locked { overflow:hidden; min-height:140px; background:#eee4d3; }\n    .letter.locked:after { content:\"🔒  Letter sealed until all 3 games are won\"; position:absolute; inset:0; display:grid; place-items:center; padding:20px; color:#75674f; background:repeating-linear-gradient(135deg,#f1e7d7eF 0 8px,#eee2d0eF 8px 16px); font-family:Georgia,serif; font-size:clamp(1rem,2.5vw,1.35rem); font-style:italic; text-align:center; }\n    .letter.unlocked { animation:open-letter .7s ease both; }\n    @keyframes open-letter { from { opacity:.4; transform:translateY(12px) rotate(-2deg) scale(.97); } to { opacity:1; transform:translateY(0) rotate(-.4deg) scale(1); } }\n    .letter-kicker { color:var(--red); font-size:.76rem; font-weight:800; letter-spacing:.14em; text-transform:uppercase; }\n    .letter h3 { margin:8px 0 12px; color:var(--green-dark); font-family:Georgia,serif; font-size:clamp(1.5rem,3vw,2rem); }\n    .letter p { max-width:720px; margin:0; color:#596257; line-height:1.8; }\n    .letter-illustration { display:block; width:min(220px,60%); height:auto; margin:20px auto 0; object-fit:contain; mix-blend-mode:multiply; }\n    .letter-sign { margin-top:18px !important; color:var(--red-dark) !important; font-family:Georgia,serif; font-style:italic; }\n    .footer { margin:20px 8px 0; color:#697465; font-family:Georgia,serif; font-size:.86rem; font-style:italic; text-align:center; }\n    .mistake { position:fixed; z-index:20; inset:0; display:grid; place-items:center; padding:20px; background:#18241d81; opacity:0; pointer-events:none; transition:opacity .15s; }\n    .mistake.show { opacity:1; pointer-events:auto; }\n    .mistake-card { max-width:650px; width:100%; padding:28px 20px; border:4px solid #fff; border-radius:20px; background:#fff6ee; box-shadow:0 14px 40px #0005; text-align:center; transform:scale(.9) rotate(-2deg); transition:transform .18s; }\n    .mistake.show .mistake-card { transform:scale(1) rotate(-2deg); }\n    .mistake-word { margin:0; color:#e12f34; font-family:Impact,\"Arial Black\",sans-serif; font-size:clamp(3.2rem,13vw,8rem); line-height:.93; letter-spacing:.025em; text-shadow:3px 4px 0 #6d141a; }\n    .mistake-caption { margin:13px 0 0; color:#6d413e; font-weight:800; }\n    .modal-backdrop { position:fixed; z-index:30; inset:0; display:none; place-items:center; padding:18px; background:#1b2c2285; }\n    .modal-backdrop.open { display:grid; }\n    .modal { position:relative; width:min(480px,100%); max-height:calc(100vh - 36px); overflow-y:auto; padding:28px; border:1px solid #d9c59e; border-radius:20px; background:var(--paper); box-shadow:0 18px 55px #0004; text-align:center; animation:pop .2s ease-out; }\n    .modal.gallery-modal { width:min(940px,100%); }\n    @keyframes pop { from { transform:scale(.92) translateY(8px); opacity:.5; } to { transform:scale(1); opacity:1; } }\n    .modal-close { position:absolute; top:10px; right:12px; width:34px; height:34px; border:1px solid #e4d9c6; border-radius:50%; background:#fffdf8; cursor:pointer; font-size:1rem; }\n    .modal-symbol { font-size:3.2rem; }\n    .modal-symbol:empty,.modal h2:empty,.modal p:empty { display:none; }\n    .modal h2 { margin:8px 0; color:var(--green-dark); font-family:Georgia,serif; }\n    .modal p { margin:8px 0 0; color:#707367; line-height:1.6; }\n    .modal-placeholder { margin-top:17px; padding:21px; border:1px dashed #d2bea0; border-radius:13px; background:#faf3e6; color:#85745a; font-size:.9rem; }\n    .reveal-layout { display:flex; align-items:center; flex-direction:column; gap:14px; }\n    .reveal-punch { width:min(410px,100%); height:min(400px,48vh); object-fit:contain; border:1px solid #eadbc1; border-radius:13px; background:#fff; }\n    .reveal-caption { margin:0 !important; color:var(--red-dark) !important; font-family:Georgia,serif; font-size:clamp(2rem,7vw,3.8rem); font-weight:800; font-style:italic; }\n    .reveal-girl { width:min(320px,100%); max-height:390px; object-fit:contain; border:1px solid #eadbc1; border-radius:13px; background:#fff; }\n    .message-image { display:block; width:min(340px,100%); max-height:350px; margin:0 auto; object-fit:contain; border-radius:12px; mix-blend-mode:multiply; }\n    .openable-sticker img { display:block; width:100%; height:100%; object-fit:contain; mix-blend-mode:multiply; }\n    .confetti { position:fixed; z-index:18; top:-20px; pointer-events:none; font-size:1.3rem; animation:fall 1.6s ease-in forwards; }\n    @keyframes fall { to { transform:translateY(110vh) rotate(330deg); opacity:.1; } }\n    @media (max-width:760px) {\n      .hero-grid { grid-template-columns:1fr; }\n      .hero-art { min-height:175px; }\n      .postcard { width:225px; padding:16px; }\n      .postcard-emoji { font-size:3.8rem; }\n      .float-left { left:8%; bottom:7px; }\n      .float-right { right:8%; top:0; }\n      .play-top { flex-direction:column; }\n      .heart-box { align-self:flex-start; }\n      .level-tabs { gap:5px; }\n      .level { padding:7px 9px; gap:6px; font-size:.7rem; }\n      .connector { min-width:5px; }\n      .falling-ornament { width:50px; height:50px; }\n    }\n    @media (max-width:420px) {\n      .page { width:calc(100% - 18px); padding-top:14px; }\n      .top-note { max-width:130px; text-align:right; font-size:.79rem; }\n      .memory-grid { gap:7px; }\n      .memory-card { min-height:64px; }\n      .memory-card .card-back { min-height:62px; }\n      .memory-card img { height:62px; }\n      .wall-sticker.openable-sticker { opacity:.47; }\n      .level { font-size:.64rem; padding:6px 7px; }\n    }\n    @media (prefers-reduced-motion: reduce) { *,*:before,*:after { scroll-behavior:auto !important; animation-duration:.01ms !important; transition-duration:.01ms !important; } }\n  ";
const pageMarkup = "\n  \u003cdiv class=\"sticker-wall\" id=\"sticker-wall\"\u003e\u003c/div\u003e\n  \u003cmain class=\"page\"\u003e\n    \u003cdiv class=\"topline\"\u003e\n      \u003cdiv class=\"brand\"\u003e\u003cspan class=\"brand-mark\"\u003e❄\u003c/span\u003e The North Pole Post Office\u003c/div\u003e\n      \u003cdiv class=\"top-note\"\u003ehand-delivered with a little extra sparkle ✨\u003c/div\u003e\n    \u003c/div\u003e\n\n    \u003csection class=\"card hero\" aria-labelledby=\"page-title\"\u003e\n      \u003cdiv class=\"hero-grid\"\u003e\n        \u003cdiv\u003e\n          \u003cdiv class=\"eyebrow\"\u003eA tiny festive mission\u003c/div\u003e\n          \u003ch1 id=\"page-title\"\u003eFor you, \u003cspan\u003eMagi.\u003c/span\u003e\u003c/h1\u003e\n          \u003cp class=\"hero-copy\"\u003eA little Christmas cheer, a few silly games, and one very \u003cstrong\u003eimportant\u003c/strong\u003e envelope. Win the games and the letter is yours. Try not to let it go to your head. 🎄\u003c/p\u003e\n        \u003c/div\u003e\n        \u003cdiv class=\"hero-art\" aria-hidden=\"true\"\u003e\n          \u003cspan class=\"floating float-left\"\u003e🍬\u003c/span\u003e\n          \u003cspan class=\"floating float-right\"\u003e🦌\u003c/span\u003e\n          \u003cdiv class=\"postcard\"\u003e\n            \u003cspan class=\"postcard-stamp\"\u003eN.P.\u003cbr\u003e24\u003c/span\u003e\n            \u003cdiv class=\"postcard-emoji\"\u003e\u003cimg src=\"assets/sketch-gnome.png\" alt=\"Hand-drawn Christmas gnome\"\u003e\u003c/div\u003e\n            \u003cp class=\"postcard-title\"\u003eSomebody\u0027s been\u003cbr\u003every nice this year...\u003c/p\u003e\n          \u003c/div\u003e\n        \u003c/div\u003e\n      \u003c/div\u003e\n    \u003c/section\u003e\n\n    \u003csection class=\"card play-area\" aria-labelledby=\"play-title\"\u003e\n      \u003cdiv class=\"play-top\"\u003e\n        \u003cdiv\u003e\n          \u003ch2 class=\"play-title\" id=\"play-title\"\u003eThree games. One little letter.\u003c/h2\u003e\n          \u003cp class=\"play-intro\"\u003eEvery win earns a point for my heart. Yes, I made a whole heart meter. 🎁\u003c/p\u003e\n        \u003c/div\u003e\n        \u003cdiv class=\"heart-box\" aria-label=\"Heart points\"\u003e\n          \u003cdiv class=\"heart-row\"\u003e\u003cspan class=\"meter-heart\" id=\"heart-1\"\u003e♥\u003c/span\u003e\u003cspan class=\"meter-heart\" id=\"heart-2\"\u003e♥\u003c/span\u003e\u003cspan class=\"meter-heart\" id=\"heart-3\"\u003e♥\u003c/span\u003e\u003c/div\u003e\n          \u003cdiv class=\"heart-caption\" id=\"heart-caption\"\u003e0 of 3 points for my heart\u003c/div\u003e\n        \u003c/div\u003e\n      \u003c/div\u003e\n\n      \u003cdiv class=\"level-tabs\" aria-label=\"Game progress\"\u003e\n        \u003cdiv class=\"level active\" id=\"level-1\"\u003e\u003cspan class=\"num\"\u003e1\u003c/span\u003e Bauble hunt\u003c/div\u003e\u003cspan class=\"connector\"\u003e\u003c/span\u003e\n        \u003cdiv class=\"level\" id=\"level-2\"\u003e\u003cspan class=\"num\"\u003e2\u003c/span\u003e Matchy match\u003c/div\u003e\u003cspan class=\"connector\"\u003e\u003c/span\u003e\n        \u003cdiv class=\"level\" id=\"level-3\"\u003e\u003cspan class=\"num\"\u003e3\u003c/span\u003e Tiny confession\u003c/div\u003e\n      \u003c/div\u003e\n\n      \u003cdiv class=\"game-panel\" id=\"game-panel\" aria-live=\"polite\"\u003e\u003c/div\u003e\n\n      \u003cdiv class=\"letter-wrap\"\u003e\n        \u003cdiv class=\"letter locked\" id=\"letter\" aria-label=\"Sealed letter\"\u003e\n          \u003cdiv class=\"letter-kicker\"\u003eA note, sealed with a candy cane\u003c/div\u003e\n          \u003ch3\u003eDear Magi,\u003c/h3\u003e\n          \u003cp id=\"letter-copy\"\u003eНе можеш да си представиш колко щастлив съм и ти ме правиш тези дни! Моооже и малко да прекалявам, но го правя само защото съм искрено благодарен за всичко с теб. Просто искам да видиш че всичко което казвам и правя е наистина така и е 1 000 069% естествено и истинско.❤️ Надявам се да ти е харесал сайта, това е твоя подарък за коледа от мен. (hope it\u0027s not an ick)\u003c/p\u003e\n          \u003cimg class=\"letter-illustration\" src=\"assets/letter-frog-heart.png\" alt=\"A little frog holding a pink heart\"\u003e\n        \u003c/div\u003e\n      \u003c/div\u003e\n    \u003c/section\u003e\n    \u003cp class=\"footer\"\u003eP.S. Santa says the games are easy. Santa is a show-off.\u003c/p\u003e\n  \u003c/main\u003e\n\n  \u003cdiv class=\"mistake\" id=\"mistake\" aria-hidden=\"true\"\u003e\n    \u003cdiv class=\"mistake-card\" role=\"alert\"\u003e\n      \u003cp class=\"mistake-word\"\u003eMAGDALENA\u003c/p\u003e\n      \u003cp class=\"mistake-caption\"\u003eOopsie. The elves have filed a very dramatic report. Try again, Magi! 😌\u003c/p\u003e\n    \u003c/div\u003e\n  \u003c/div\u003e\n\n  \u003cdiv class=\"modal-backdrop\" id=\"modal-backdrop\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"modal-title\"\u003e\n    \u003cdiv class=\"modal\"\u003e\n      \u003cbutton class=\"modal-close\" aria-label=\"Close\"\u003e✕\u003c/button\u003e\n      \u003cdiv class=\"modal-symbol\" id=\"modal-symbol\"\u003e🖍️\u003c/div\u003e\n      \u003ch2 id=\"modal-title\"\u003eA little surprise\u003c/h2\u003e\n      \u003cp id=\"modal-copy\"\u003e\u003c/p\u003e\n      \u003cdiv class=\"modal-placeholder\" id=\"modal-placeholder\"\u003e\u003c/div\u003e\n    \u003c/div\u003e\n  \u003c/div\u003e\n\n  ";
const styleTag = document.createElement("style");
styleTag.textContent = pageStyles;
document.head.append(styleTag);
document.body.innerHTML = pageMarkup;
(function () {

    const gamePanel = document.getElementById('game-panel');
    const mistakeOverlay = document.getElementById('mistake');
    const modalBackdrop = document.getElementById('modal-backdrop');
    const progress = { won: [false, false, false], current: 0 };
    let mistakeTimer;

    function showMistake() {
      mistakeOverlay.classList.add('show');
      mistakeOverlay.setAttribute('aria-hidden', 'false');
      clearTimeout(mistakeTimer);
      mistakeTimer = setTimeout(() => {
        mistakeOverlay.classList.remove('show');
        mistakeOverlay.setAttribute('aria-hidden', 'true');
      }, 1350);
    }

    function confetti() {
      const bits = ['❄️','✨','❤️','🍬','🎄'];
      for (let i = 0; i < 22; i++) {
        const el = document.createElement('span');
        el.className = 'confetti';
        el.textContent = bits[Math.floor(Math.random() * bits.length)];
        el.style.left = `${Math.random() * 100}vw`;
        el.style.animationDelay = `${Math.random() * .45}s`;
        document.body.append(el);
        setTimeout(() => el.remove(), 2200);
      }
    }

    function winLevel(level) {
      if (progress.won[level - 1]) return;
      progress.won[level - 1] = true;
      document.getElementById(`level-${level}`).classList.add('done');
      document.getElementById(`heart-${level}`).classList.add('on');
      const count = progress.won.filter(Boolean).length;
      document.getElementById('heart-caption').textContent = count === 3 ? 'A whole heart. Well, look what you did.' : `${count} of 3 points for my heart`;
      confetti();
      if (count === 3) {
        document.getElementById('letter').classList.remove('locked');
        document.getElementById('letter').classList.add('unlocked');
        document.getElementById('letter').setAttribute('aria-label', 'Unlocked letter');
        document.getElementById('letter').scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      progress.current = Math.min(level, 3);
      if (level < 3) setTimeout(() => { progress.current = level + 1; renderGame(level + 1); }, 1000);
      else renderGame(3, true);
    }

    function renderGame(level, completed = false) {
      document.querySelectorAll('.level').forEach(el => el.classList.remove('active'));
      document.getElementById(`level-${level}`).classList.add('active');
      if (level === 1) renderBaubleGame(completed);
      if (level === 2) renderMemoryGame(completed);
      if (level === 3) renderWordGame(completed);
      renderStickerWall();
    }

    function renderBaubleGame(completed = false) {
      const colors = ['#d76969','#e3b758','#5e9971','#cf8063','#7796a2','#d7a75d','#c7798b','#70a39b'];
      const decoys = ['assets/sketch-reindeer.png','assets/sketch-penguin.png','assets/sketch-tree-rex.png','assets/sketch-snowman.png','assets/sketch-gnome.png'];
      const layout = [...Array(8).fill(true), ...Array(10).fill(false)].sort(() => Math.random() - .5);
      let found = 0, finished = 0;
      gamePanel.innerHTML = `
        <div class="game-heading"><span class="game-icon">🔔</span><h3>Bauble hunt</h3></div>
        <p class="game-description">Catch <strong>five of my portrait baubles</strong> as they tumble from the tree. There are lots of decoys, so keep your eyes peeled, Magi. 🎯</p>
        <div class="catch-scene" id="catch-scene">
          <div class="catch-tree" aria-hidden="true">🎄</div>
          <div class="ornament-field" id="ornament-field"></div>
          <span class="catch-tip">tap a bauble to catch it</span>
        </div>
        <p class="game-status" id="game-status">Ready? The baubles are about to take a tumble...</p>
        <div id="retry-slot" style="text-align:center;margin-top:8px"></div>`;
      const field = document.getElementById('ornament-field');
      const sequence = completed ? [] : layout;
      const total = sequence.length;

      function settle(button, isPortrait, caught) {
        if (button.dataset.settled) return;
        button.dataset.settled = 'yes';
        button.disabled = true;
        finished++;
        if (caught && isPortrait) {
          found++;
          document.getElementById('game-status').textContent = `${found} portrait bauble${found === 1 ? '' : 's'} caught. My face is becoming a popular ornament. 💘`;
        } else if (caught) {
          showMistake();
          document.getElementById('game-status').textContent = 'A decoy! The elves are laughing. Catch one with my face.';
        }
        button.remove();
        if (finished === total) {
          if (found >= 5) {
            document.getElementById('game-status').textContent = 'Five portrait baubles caught! You have quick hands and excellent taste. 🎄';
            winLevel(1);
          } else {
            document.getElementById('game-status').textContent = `You caught ${found}; five unlock the heart point. The tree is ready for another round.`;
            const retry = document.createElement('button');
            retry.className = 'action';
            retry.type = 'button';
            retry.textContent = 'Try the bauble hunt again';
            retry.addEventListener('click', () => renderBaubleGame(false));
            document.getElementById('retry-slot').append(retry);
          }
        }
      }

      sequence.forEach((isPortrait, index) => {
        setTimeout(() => {
          const button = document.createElement('button');
          button.type = 'button';
          button.className = `falling-ornament${isPortrait ? '' : ' decoy'}`;
          button.style.setProperty('--orb', colors[index % colors.length]);
          button.style.left = `${8 + Math.random() * 84}%`;
          button.style.setProperty('--fall-time', `${3.4 + Math.random() * .8}s`);
          const src = isPortrait ? 'assets/portrait-heart-hands.png' : decoys[Math.floor(Math.random() * decoys.length)];
          button.innerHTML = `<img src="${src}" alt="">`;
          button.setAttribute('aria-label', isPortrait ? 'Catch the portrait bauble' : 'Christmas decoy bauble');
          button.addEventListener('click', () => settle(button, isPortrait, true));
          button.addEventListener('animationend', () => settle(button, isPortrait, false));
          field.append(button);
          if (index === total - 1) document.getElementById('game-status').textContent = 'Catch five portrait baubles before they reach the snow!';
        }, index * 560);
      });
      if (completed) document.getElementById('game-status').textContent = 'Baubles conquered. You have excellent taste. 🎄';
    }

    function renderMemoryGame(completed = false) {
      const symbols = [
        { name:'gnome', alt:'Christmas gnome', src:'assets/sketch-gnome.png' },
        { name:'reindeer', alt:'Christmas reindeer', src:'assets/sketch-reindeer.png' },
        { name:'penguin', alt:'Christmas penguin', src:'assets/sketch-penguin.png' },
        { name:'snowman', alt:'Snowman', src:'assets/sketch-snowman.png' },
        { name:'santa duck', alt:'Santa duck', src:'assets/sketch-santa-duck.png' },
        { name:'heart duck', alt:'Duck holding a heart', src:'assets/sketch-heart-duck.png' },
        { name:'tree rex', alt:'Christmas tree dinosaur', src:'assets/sketch-tree-rex.png' },
        { name:'heart penguin', alt:'Penguin holding a heart', src:'assets/sketch-heart-penguin.png' }
      ];
      const cards = [...symbols, ...symbols].sort(() => Math.random() - .5);
      let first = null, lock = true, matched = 0;
      gamePanel.innerHTML = `
        <div class="game-heading"><span class="game-icon">🧤</span><h3>Matchy match</h3></div>
        <p class="game-description">There are 16 cards and eight pairs. You get a <strong>1.2-second peek</strong> at the whole board, and mismatched cards stay up for 1.2 seconds too. Santa has made a small exception to the rules.</p>
        <div class="memory-grid" id="memory-grid"></div>
        <p class="game-status" id="game-status">Quick, memorize the little cuties...</p>`;
      const grid = document.getElementById('memory-grid');
      cards.forEach(card => {
        const button = document.createElement('button');
        button.className = 'memory-card';
        button.innerHTML = `<span class="card-back" aria-hidden="true">❄️</span><img src="${card.src}" alt="">`;
        button.classList.add('show');
        button.setAttribute('aria-label', card.alt);
        button.addEventListener('click', () => {
          if (completed || lock || button.classList.contains('matched') || button.classList.contains('show')) return;
          button.classList.add('show');
          button.setAttribute('aria-label', card.alt);
          if (!first) { first = { button, name:card.name }; return; }
          if (first.name === card.name) {
            first.button.classList.add('matched'); button.classList.add('matched');
            first.button.disabled = true; button.disabled = true;
            matched++; first = null;
            document.getElementById('game-status').textContent = `${matched} of 8 pairs. Look at you, being all clever. ✨`;
            if (matched === 8) winLevel(2);
          } else {
            showMistake();
            lock = true;
            const previous = first.button;
            first = null;
            document.getElementById('game-status').textContent = 'No match. The reindeer would like a rematch.';
            setTimeout(() => {
              previous.classList.remove('show'); button.classList.remove('show');
              previous.setAttribute('aria-label','Hidden Christmas card'); button.setAttribute('aria-label','Hidden Christmas card');
              lock = false;
            }, 1200);
          }
        });
        grid.append(button);
      });
      setTimeout(() => {
        if (completed) return;
        grid.querySelectorAll('.memory-card').forEach(button => {
          if (!button.classList.contains('matched')) {
            button.classList.remove('show');
            button.setAttribute('aria-label','Hidden Christmas card');
          }
        });
        lock = false;
        document.getElementById('game-status').textContent = 'Now find the eight pairs. You can do it, Magi. 💘';
      }, 1200);
      if (completed) document.getElementById('game-status').textContent = 'Pairs matched. You are dangerously charming and competent.';
    }

    function renderWordGame(completed = false) {
      const wordLengths = [3, 5, 2, 5];
      const answerWords = ['YOU', 'STOLE', 'MY', 'HEART'];
      const letterSet = ['Y','O','U','S','T','O','L','E','M','Y','H','E','A','R','T'];
      const letters = letterSet.map((letter, id) => ({ letter, id })).sort(() => Math.random() - .5);
      const slotsMarkup = wordLengths.map((length, index) =>
        `<div class="confession-word">${Array.from({ length }, () => '<button class="phrase-letter" type="button" aria-label="Empty letter slot"></button>').join('')}${index === wordLengths.length - 1 ? '<span class="phrase-period" aria-hidden="true">.</span>' : ''}</div>`
      ).join('');
      gamePanel.innerHTML = `
        <div class="game-heading"><span class="game-icon">💌</span><h3>Tiny confession</h3></div>
        <p class="game-description">Use each of the 15 letter tiles once to build a four-word confession. Word lengths: <strong>3 · 5 · 2 · 5</strong>. Hint: it’s a very accurate accusation from someone who has been filling up your heart meter.</p>
        <div class="confession-slots" id="confession-slots">${slotsMarkup}</div>
        <div class="letter-bank" id="letter-bank" aria-label="Letter tiles"></div>
        <div class="letter-actions" id="letter-actions">
          <button class="action" id="check-confession" type="button" disabled>Check my confession</button>
          <button class="action secondary" id="reset-confession" type="button">Reset letters</button>
        </div>
        <p class="game-status" id="game-status">Tap letters to place them. Tap a placed letter to take it back. 💗</p>`;

      const slotButtons = [...document.querySelectorAll('#confession-slots .phrase-letter')];
      const bank = document.getElementById('letter-bank');
      const checkButton = document.getElementById('check-confession');
      const resetButton = document.getElementById('reset-confession');
      const status = document.getElementById('game-status');

      letters.forEach(({ letter, id }) => {
        const tile = document.createElement('button');
        tile.type = 'button';
        tile.className = 'letter-tile';
        tile.textContent = letter;
        tile.dataset.tileId = id;
        tile.setAttribute('aria-label', `Letter ${letter}`);
        bank.append(tile);
        tile.addEventListener('click', () => {
          if (completed || tile.disabled) return;
          const nextSlot = slotButtons.find(slot => !slot.dataset.tileId);
          if (!nextSlot) return;
          nextSlot.textContent = letter;
          nextSlot.dataset.tileId = id;
          nextSlot.classList.add('filled');
          nextSlot.setAttribute('aria-label', `Letter ${letter}; tap to remove`);
          tile.disabled = true;
          checkButton.disabled = slotButtons.some(slot => !slot.dataset.tileId);
        });
      });

      slotButtons.forEach(slot => slot.addEventListener('click', () => {
        if (completed || !slot.dataset.tileId) return;
        const tile = bank.querySelector(`[data-tile-id="${slot.dataset.tileId}"]`);
        if (tile) tile.disabled = false;
        slot.textContent = '';
        delete slot.dataset.tileId;
        slot.classList.remove('filled');
        slot.setAttribute('aria-label', 'Empty letter slot');
        checkButton.disabled = true;
      }));

      resetButton.addEventListener('click', () => {
        if (completed) return;
        slotButtons.forEach(slot => {
          slot.textContent = '';
          delete slot.dataset.tileId;
          slot.classList.remove('filled');
          slot.setAttribute('aria-label', 'Empty letter slot');
        });
        bank.querySelectorAll('.letter-tile').forEach(tile => { tile.disabled = false; });
        checkButton.disabled = true;
        status.textContent = 'Fresh snow, fresh start. Put those letters in order.';
      });

      checkButton.addEventListener('click', () => {
        if (completed || slotButtons.some(slot => !slot.dataset.tileId)) return;
        const builtWords = [];
        let cursor = 0;
        wordLengths.forEach(length => {
          builtWords.push(slotButtons.slice(cursor, cursor + length).map(slot => slot.textContent).join(''));
          cursor += length;
        });
        if (builtWords.join(' ') === answerWords.join(' ')) {
          status.textContent = 'You stole my heart. And now you have the final point. 💘';
          winLevel(3);
        } else {
          showMistake();
          status.textContent = 'Not quite the confession. Rearrange the tiles and try again, Magi.';
        }
      });

      if (completed) {
        let cursor = 0;
        answerWords.forEach(word => {
          [...word].forEach(letter => {
            const slot = slotButtons[cursor++];
            slot.textContent = letter;
            slot.classList.add('filled');
            slot.disabled = true;
          });
        });
        bank.hidden = true;
        document.getElementById('letter-actions').hidden = true;
        status.textContent = 'You stole my heart. 💘';
      }
    }

    const modalElement = document.querySelector('.modal');
    const modalPlaceholder = document.getElementById('modal-placeholder');
    const stickerWall = document.getElementById('sticker-wall');
    const stickerAssets = [
      { src:'assets/portrait-mall.png', label:'Magi on a shopping mission' },
      { src:'assets/portrait-hike.png', label:'Magi on a little adventure' },
      { src:'assets/portrait-heart-hands.png', label:'Magi sending a heart' },
      { src:'assets/sketch-gnome.png', label:'Christmas gnome' },
      { src:'assets/sketch-reindeer.png', label:'Christmas reindeer' },
      { src:'assets/sketch-penguin.png', label:'Christmas penguin' },
      { src:'assets/sketch-snowman.png', label:'Snowman' },
      { src:'assets/sketch-tree-rex.png', label:'Tree Rex' },
      { src:'assets/sketch-santa-duck.png', label:'Santa duck' },
      { src:'assets/sketch-heart-duck.png', label:'Duck holding a heart' },
      { src:'assets/sketch-dino-flower.png', label:'Dinosaur with a flower' },
      { src:'assets/sketch-frog-balloons.png', label:'Frog with heart balloons' },
      { src:'assets/sketch-heart-penguin.png', label:'Penguin holding a heart' },
      { src:'assets/sketch-flowers.png', label:'A tiny flower delivery' },
      { src:'assets/sketch-heart-balloon.png', label:'Heart balloon' },
      { src:'assets/sketch-heart-card.png', label:'A little heart card' },
      { src:'assets/sketch-heart-light.png', label:'Heart-shaped lightbulb' },
      { src:'assets/sketch-kawaii-heart.png', label:'Cute heart' },
      { src:'assets/sketch-kitty-heart.png', label:'Blushing heart' },
      { src:'assets/sketch-flirty-doodle.png', label:'A flirty doodle' },
      { src:'assets/sketch-dino-you.png', label:'Dinosaur says you, you, you' },
      { src:'assets/sketch-floor-punch.png', label:'Dramatic floor-punch sketch' },
      { src:'assets/girl-reel-still.png', label:'Girl from the reel' },
      { src:'assets/sketch-smug-heart.png', label:'The last little heart' }
    ];

    const openableStickers = [
      { src:'assets/sketch-dino-you.png', label:'Open the dinosaur note', message:'FR', side:'left', offset:225 },
      { src:'assets/sketch-flirty-doodle.png', label:'Open the rose doodle', message:'Kak se chuvstvam rn', side:'right', offset:620 },
      { src:'assets/sketch-smug-heart.png', label:'Open the last heart', reveal:true, side:'right', last:true }
    ];

    function renderStickerWall() {
      if (!stickerWall) return;
      stickerWall.replaceChildren();
      const page = document.querySelector('.page');
      const pageRect = page.getBoundingClientRect();
      const pageTop = window.scrollY + pageRect.top;
      const pageHeight = page.offsetHeight;
      const wallHeight = Math.max(document.documentElement.scrollHeight, pageTop + pageHeight + 20);
      stickerWall.style.height = `${wallHeight}px`;

      stickerAssets.forEach((item, index) => {
        const image = document.createElement('img');
        image.className = 'wall-sticker';
        image.src = item.src;
        image.alt = '';
        const lanes = [3, 83, 13, 75, 5, 88];
        image.style.left = `${lanes[index % lanes.length]}%`;
        image.style.top = `${Math.round(45 + (index / stickerAssets.length) * (wallHeight - 130))}px`;
        image.style.width = `${58 + (index % 4) * 13}px`;
        image.style.height = `${58 + (index % 4) * 13}px`;
        image.style.transform = `rotate(${(index % 7 - 3) * 5}deg)`;
        stickerWall.append(image);
      });

      const sideSize = Math.min(94, Math.max(56, window.innerWidth * .075));
      const heartSize = Math.min(158, Math.max(82, window.innerWidth * .125));
      const leftX = Math.max(3, Math.min(pageRect.left - sideSize - 8, window.innerWidth - sideSize - 3));
      const rightX = Math.max(3, Math.min(window.innerWidth - sideSize - 3, pageRect.right + 8));
      openableStickers.forEach(item => {
        const size = item.last ? heartSize : sideSize;
        const button = document.createElement('button');
        button.type = 'button';
        button.className = `wall-sticker openable-sticker${item.last ? ' last-heart-sticker' : ''}`;
        button.setAttribute('aria-label', item.label);
        const top = item.last
          ? pageTop + Math.max(800, pageHeight - size - 175)
          : pageTop + item.offset;
        button.style.left = `${item.side === 'left' ? leftX : Math.max(3, Math.min(window.innerWidth - size - 3, pageRect.right + 8))}px`;
        button.style.top = `${top}px`;
        button.style.width = `${size}px`;
        button.style.height = `${size}px`;
        button.innerHTML = `<img src="${item.src}" alt="">`;
        button.addEventListener('click', () => item.reveal ? showSpecialReveal() : showStickerMessage(item));
        stickerWall.append(button);
      });
    }

    function showStickerMessage(item) {
      modalElement.classList.remove('gallery-modal');
      document.getElementById('modal-symbol').textContent = '';
      document.getElementById('modal-title').textContent = item.message;
      document.getElementById('modal-copy').textContent = '';
      modalPlaceholder.innerHTML = `<img class="message-image" src="${item.src}" alt="">`;
      modalBackdrop.classList.add('open');
      modalElement.scrollTop = 0;
    }

    function showSpecialReveal() {
      modalElement.classList.add('gallery-modal');
      document.getElementById('modal-symbol').textContent = '';
      document.getElementById('modal-title').textContent = '';
      document.getElementById('modal-copy').textContent = '';
      modalPlaceholder.innerHTML = `
        <div class="reveal-layout">
          <img class="reveal-punch" src="assets/sketch-floor-punch.png" alt="A doodle of a guy dramatically punching the floor">
          <p class="reveal-caption">Az kogato:</p>
          <img class="reveal-girl" src="assets/girl-reel-still.png" alt="Girl from the reel">
        </div>`;
      modalBackdrop.classList.add('open');
      modalElement.scrollTop = 0;
    }

    function closeModal() {
      modalBackdrop.classList.remove('open');
      modalElement.classList.remove('gallery-modal');
    }
    window.addEventListener('resize', renderStickerWall);
    document.querySelector('.modal-close').addEventListener('click', closeModal);
    modalBackdrop.addEventListener('click', event => { if (event.target === modalBackdrop) closeModal(); });
    document.addEventListener('keydown', event => { if (event.key === 'Escape') closeModal(); });

    renderGame(1);
  
})();

