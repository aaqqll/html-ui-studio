(()=>{var H=[{id:"claude",label:"Claude",tag:"\u6696\u767D\u7EB8\u611F \xB7 \u7CBE\u8BB2\u9996\u9009",desc:"\u4F4E\u7729\u5149\u6696\u7EB8\u8868\u9762 + \u9676\u571F\u70B9\u7F00\uFF0C\u957F\u65F6\u95F4\u9605\u8BFB\u5237\u9898\u6781\u8212\u9002"},{id:"mintlify",label:"Mintlify",tag:"\u73B0\u4EE3\u6587\u6863 \xB7 \u6E05\u723D\u76EE\u5F55",desc:"\u9876\u7EA7\u6280\u672F\u6587\u6863\u8D28\u611F\uFF0C\u4FA7\u8FB9\u680F\u5C42\u7EA7\u4E0E\u9605\u8BFB\u5BF9\u6BD4\u6781\u4F73"},{id:"notion",label:"Notion",tag:"\u6E29\u548C\u6781\u7B80 \xB7 \u77E5\u8BC6\u5E93",desc:"\u67D4\u548C\u4E2D\u6027\u7EB8\u9762\u4E0E\u6E05\u6670\u6807\u9898\u9636\u68AF\uFF0C\u4E13\u6CE8\u5185\u5BB9\u672C\u8EAB"},{id:"linear.app",label:"Linear",tag:"\u51B7\u5CFB\u7CBE\u5BC6 \xB7 \u6697\u9ED1\u6781\u4F73",desc:"\u9AD8\u4FE1\u606F\u5BC6\u5EA6\u5DE5\u7A0B\u5BA1\u7F8E\uFF0C\u5FAE\u8FB9\u6846\u4E0E\u6DF1\u8272\u8868\u9762\u6781\u9AD8\u7EA7"},{id:"stripe",label:"Stripe",tag:"\u7EC6\u817B\u5C42\u6B21 \xB7 \u5361\u7247\u6E05\u6670",desc:"\u7CBE\u81F4\u6E10\u53D8\u4E0E\u6E05\u6670\u5361\u7247\u5206\u533A\uFF0C\u9002\u5408\u590D\u5408\u77E5\u8BC6/\u9898\u5361"},{id:"vercel",label:"Vercel",tag:"\u9ED1\u767D\u9510\u5229 \xB7 \u96F6\u5E72\u6270",desc:"\u6781\u81F4\u9ED1\u767D\u5BF9\u6BD4\u4E0E\u4EE3\u7801\u5448\u73B0\uFF0C\u6781\u7B80\u6280\u672F\u6781\u5BA2\u98CE"},{id:"oura",label:"Oura",tag:"\u6696\u7EB8\u886C\u7EBF \xB7 \u51FA\u7248\u611F",desc:"\u4E66\u672C\u6742\u5FD7\u5F0F\u4F18\u96C5\u6696\u7C73\u7EB8\u8272\u4E0E\u5927\u5730\u8272\u8C03"},{id:"apple",label:"Apple",tag:"\u5145\u88D5\u7559\u767D \xB7 \u7EC6\u817B\u6392\u7248",desc:"\u514B\u5236\u4E2D\u6027\u8868\u9762\u4E0E\u5927\u547C\u5438\u611F\u7248\u5F0F\u8282\u594F"}],O=[{id:"critique",label:"critique \u6311\u523A\u8BCA\u65AD",hint:"\u50CF\u8BBE\u8BA1\u603B\u76D1\u6253\u5206\u627E\u524D5\u5927\u95EE\u9898",group:"core"},{id:"polish",label:"polish \u7EFC\u5408\u7CBE\u4FEE",hint:"\u8FB9\u6846\u3001\u5706\u89D2\u3001\u9634\u5F71\u3001\u5BF9\u9F50\u4E0E\u5FAE\u8FC7\u6E21",group:"core"},{id:"typeset",label:"typeset \u5B57\u4F53\u6392\u7248",hint:"\u4E2D\u82F1\u6587\u6DF7\u6392\u3001\u5B57\u53F7\u5C42\u7EA7\u3001\u884C\u5BBD\u4E0E\u884C\u8DDD",group:"core"},{id:"layout",label:"layout \u95F4\u8DDD\u5E03\u5C40",hint:"\u7559\u767D\u3001\u5361\u7247\u8282\u594F\u3001\u76EE\u5F55\u4E0E\u6B63\u6587\u6BD4\u4F8B",group:"core"},{id:"quieter",label:"quieter \u66F4\u514B\u5236",hint:"\u6536\u6389\u82B1\u54E8\u88C5\u9970\uFF0C\u63D0\u5347\u8010\u770B\u5EA6",group:"tone"},{id:"bolder",label:"bolder \u66F4\u6709\u5F20\u529B",hint:"\u6253\u7834\u5E73\u5EB8\u767D\u677F\uFF0C\u5F3A\u5316\u89C6\u89C9\u7126\u70B9",group:"tone"},{id:"adapt",label:"adapt \u624B\u673A\u9002\u914D",hint:"\u4E13\u9879\u4FEE\u590D\u7A84\u5C4F\u4E0E\u79FB\u52A8\u7AEF\u5BFC\u822A",group:"fix"},{id:"harden",label:"harden \u9632\u6EA2\u51FA\u52A0\u56FA",hint:"\u957F\u4EE3\u7801\u5757\u3001\u957F\u516C\u5F0F\u4E0E\u6781\u7AEF\u5185\u5BB9\u9632\u6491\u7834",group:"fix"},{id:"audit",label:"audit \u5BF9\u6BD4\u5EA6\u5BA1\u8BA1",hint:"\u6DF1\u6D45\u6A21\u5F0F\u5BF9\u6BD4\u5EA6\u3001\u65E0\u969C\u788D\u4E0E\u6027\u80FD",group:"fix"},{id:"detect",label:"detect \u672C\u5730AI\u5473\u626B\u63CF",hint:"\u8FD0\u884C\u672C\u5730\u5F15\u64CE\u630962\u6761\u89C4\u5219\u626B\u63CF AI slop",group:"fix"},{id:"colorize",label:"colorize \u8272\u5F69\u5C42\u6B21",hint:"\u4E30\u5BCC\u8FC7\u7D20\u754C\u9762\u7684\u8BED\u4E49\u8272\u5F69\u70B9\u7F00",group:"more"},{id:"animate",label:"animate \u514B\u5236\u52A8\u6548",hint:"\u4E3A\u6298\u53E0\u89E3\u6790\u3001\u5207\u9875\u548C\u5F39\u7A97\u52A0\u81EA\u7136\u8FC7\u6E21",group:"more"},{id:"distill",label:"distill \u51CF\u6CD5\u63D0\u7EAF",hint:"\u5220\u6389\u591A\u4F59\u89C6\u89C9\u566A\u97F3\uFF0C\u805A\u7126\u6838\u5FC3\u4FE1\u606F",group:"more"},{id:"clarify",label:"clarify \u6587\u6848\u6807\u7B7E",hint:"\u4F18\u5316\u6309\u94AE\u3001\u7A7A\u72B6\u6001\u548C\u63D0\u793A\u6587\u6848",group:"more"}],j=[{id:"desktop",label:"\u684C\u9762\u7AEF 1440px"},{id:"mobile",label:"\u624B\u673A\u7AEF 390px"},{id:"themes",label:"\u6D45\u8272 + \u6DF1\u8272\u53CC\u4E3B\u9898"},{id:"overflow",label:"\u6EA2\u51FA\u4E0E\u63A7\u5236\u53F0\u62A5\u9519"}],R={all:"\u5168\u90E8 (84)",reading:"\u9605\u8BFB/\u6587\u6863\u63A8\u8350",ai:"AI & LLM",devtools:"\u5F00\u53D1\u5DE5\u5177",docs:"\u6548\u7387\u4E0E\u6587\u6863",backend:"\u6570\u636E/\u57FA\u7840\u8BBE\u65BD",design:"\u8BBE\u8BA1\u521B\u610F",fintech:"\u91D1\u878D\u6570\u636E",media:"\u5A92\u4F53/\u79D1\u6280",commerce:"\u6D88\u8D39/\u5176\u4ED6"},_=`
:host, :root {
  --bg: var(--color-background-primary, var(--card, #ffffff));
  --bg-2: var(--color-background-secondary, var(--secondary, #f6f6f7));
  --bg-3: var(--color-background-tertiary, #ededf0);
  --text: var(--color-text-primary, var(--foreground, #18181b));
  --text-2: var(--color-text-secondary, var(--muted-foreground, #52525b));
  --text-3: var(--color-text-tertiary, var(--muted-foreground, #71717a));
  --border: var(--color-border-primary, rgba(128, 128, 138, 0.24));
  --border-2: var(--color-border-secondary, rgba(128, 128, 138, 0.14));
  --accent: var(--color-ring-primary, #cc785c);
  --accent-bg: color-mix(in srgb, var(--accent) 14%, transparent);
  --accent-border: color-mix(in srgb, var(--accent) 48%, var(--border));
  --font: var(--font-sans, "PingFang SC", "Microsoft YaHei", system-ui, -apple-system, sans-serif);
  --radius: 10px;
}
:host([data-theme="dark"]), [data-theme="dark"] {
  --bg: var(--color-background-primary, #18181b);
  --bg-2: var(--color-background-secondary, #222227);
  --bg-3: var(--color-background-tertiary, #2b2b33);
  --text: var(--color-text-primary, #f4f4f5);
  --text-2: var(--color-text-secondary, #a1a1aa);
  --text-3: var(--color-text-tertiary, #71717a);
  --border: var(--color-border-primary, rgba(255, 255, 255, 0.14));
  --border-2: var(--color-border-secondary, rgba(255, 255, 255, 0.08));
}
* { box-sizing: border-box; }
button, input { font-family: inherit; }
.shell {
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 0;
  width: 100%;
  max-width: 960px;
  margin: 0 auto;
  background: var(--bg);
  color: var(--text);
  font-family: var(--font);
  font-size: 13px;
  line-height: 1.45;
}
.shell.floating-card {
  max-width: none;
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid var(--border);
  box-shadow: 0 20px 56px rgba(0, 0, 0, 0.36);
}
.topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 10px 12px 9px;
  border-bottom: 1px solid var(--border-2);
  flex-shrink: 0;
}
.topbar.draggable { cursor: move; user-select: none; }
.brand { display: flex; align-items: center; gap: 9px; min-width: 0; }
.brand-mark {
  width: 26px; height: 26px; border-radius: 8px; flex-shrink: 0;
  display: inline-flex; align-items: center; justify-content: center;
  font-weight: 700; font-size: 11.5px; letter-spacing: 0.02em;
  background: var(--accent-bg); color: var(--accent);
  border: 1px solid var(--accent-border);
}
.brand-name { font-weight: 650; font-size: 13.5px; letter-spacing: -0.01em; }
.brand-sub { font-size: 11px; color: var(--text-3); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.top-controls { display: flex; align-items: center; gap: 5px; flex-shrink: 0; }
.status-pill {
  font-size: 11px; padding: 2px 8px; border-radius: 999px;
  background: var(--bg-2); color: var(--text-2); border: 1px solid var(--border-2);
  white-space: nowrap;
}
.status-pill.ok {
  color: var(--color-text-success, #16a34a);
  border-color: color-mix(in srgb, var(--color-text-success, #16a34a) 35%, transparent);
}
.win-btn {
  border: 1px solid var(--border-2);
  background: var(--bg-2);
  color: var(--text-2);
  border-radius: 7px;
  padding: 3px 8px;
  font-size: 11.5px;
  line-height: 1.3;
  cursor: pointer;
}
.win-btn:hover { color: var(--text); background: var(--bg-3); border-color: var(--border); }
.tabs {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 4px;
  padding: 7px 12px;
  background: var(--bg);
  border-bottom: 1px solid var(--border-2);
  flex-shrink: 0;
}
.tab {
  border: 1px solid transparent;
  background: var(--bg-2);
  color: var(--text-2);
  border-radius: 8px;
  padding: 6px 5px;
  font-size: 11.5px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.14s ease;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.tab:hover { color: var(--text); background: var(--bg-3); }
.tab.active {
  background: var(--accent-bg);
  color: var(--text);
  border-color: var(--accent-border);
  font-weight: 600;
}
.content {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 10px 12px 14px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.section { display: flex; flex-direction: column; gap: 7px; }
.section.compact { gap: 4px; }
.section-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.section-title { font-weight: 600; font-size: 12px; color: var(--text); display: inline-flex; align-items: center; gap: 6px; }
.badge {
  font-size: 10.5px; font-weight: 500; padding: 1px 6px; border-radius: 999px;
  background: var(--bg-2); color: var(--text-2); border: 1px solid var(--border-2);
}
.link-btn {
  background: none; border: none; color: var(--accent); font-size: 11.5px;
  cursor: pointer; padding: 2px 4px; border-radius: 6px;
}
.link-btn:hover { background: var(--accent-bg); }
.input {
  width: 100%;
  background: var(--bg-2);
  color: var(--text);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 7px 10px;
  font-family: inherit;
  font-size: 12px;
  outline: none;
}
.input-sm { padding: 6px 9px; font-size: 11.5px; }
.input:focus { border-color: var(--accent); box-shadow: 0 0 0 2px var(--accent-bg); }
.target-dropzone {
  position: relative;
  border-radius: 10px;
  padding: 3px;
  border: 1.5px dashed transparent;
  transition: border-color 0.14s ease, background 0.14s ease;
}
.target-dropzone.drag-active { border-color: var(--accent); background: var(--accent-bg); }
.target-row { display: flex; align-items: stretch; gap: 6px; }
.target-input { flex: 1; min-width: 0; }
.btn-pick {
  flex-shrink: 0;
  display: inline-flex; align-items: center; gap: 4px;
  padding: 0 10px;
  border-radius: 8px;
  border: 1px solid var(--border);
  background: var(--bg-2);
  color: var(--text);
  font-size: 11.5px;
  font-weight: 550;
  cursor: pointer;
  white-space: nowrap;
  transition: all 0.14s ease;
}
.btn-pick:hover:not(:disabled) { border-color: var(--accent-border); background: var(--accent-bg); }
.btn-pick:disabled { opacity: 0.6; cursor: wait; }
.file-chip {
  margin-top: 5px;
  display: flex; align-items: center; justify-content: space-between; gap: 8px;
  padding: 5px 8px; border-radius: 7px;
  background: var(--bg-2); border: 1px solid var(--border-2); font-size: 11px;
}
.file-chip-main {
  display: inline-flex; align-items: center; gap: 6px;
  min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}
.file-meta { color: var(--text-3); font-size: 10.5px; }
.file-tag {
  font-size: 10px; padding: 1px 6px; border-radius: 999px;
  background: var(--accent-bg); color: var(--accent); border: 1px solid var(--accent-border);
  flex-shrink: 0;
}
.file-clear {
  border: none; background: transparent; color: var(--text-3);
  font-size: 15px; line-height: 1; cursor: pointer; padding: 2px 5px; border-radius: 5px; flex-shrink: 0;
}
.file-clear:hover { background: var(--bg-3); color: var(--text); }
.drop-overlay {
  display: none; position: absolute; inset: 0; border-radius: 9px;
  background: color-mix(in srgb, var(--bg) 82%, var(--accent) 18%);
  color: var(--text); font-weight: 600; font-size: 12px;
  align-items: center; justify-content: center; pointer-events: none; backdrop-filter: blur(2px);
}
.target-dropzone.drag-active .drop-overlay { display: flex; }
.cat-pills, .check-pills { display: flex; flex-wrap: wrap; gap: 4px; }
.pill {
  border: 1px solid var(--border-2);
  background: var(--bg-2); color: var(--text-2);
  border-radius: 999px; padding: 2px 8px; font-size: 11px; cursor: pointer;
  transition: all 0.12s ease;
}
.pill:hover { color: var(--text); border-color: var(--border); }
.pill.active {
  background: var(--accent-bg); color: var(--text);
  border-color: var(--accent-border); font-weight: 600;
}
.preset-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(156px, 1fr));
  gap: 7px;
  max-height: 230px;
  overflow-y: auto;
  padding-right: 2px;
}
.preset-card {
  text-align: left;
  background: var(--bg-2); border: 1px solid var(--border-2); border-radius: var(--radius);
  padding: 8px 9px; cursor: pointer;
  display: flex; flex-direction: column; gap: 3px; color: var(--text);
  transition: border-color 0.14s ease, background 0.14s ease;
}
.preset-card:hover { border-color: var(--border); background: var(--bg-3); }
.preset-card.selected {
  border-color: var(--accent); background: var(--accent-bg);
  box-shadow: 0 0 0 1px var(--accent-border);
}
.preset-top { display: flex; align-items: center; justify-content: space-between; gap: 5px; }
.preset-name { font-weight: 650; font-size: 12px; }
.preset-tag { font-size: 10.5px; color: var(--accent); font-weight: 500; }
.preset-desc {
  font-size: 10.5px; color: var(--text-2);
  display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
}
.swatches { display: inline-flex; gap: 3px; align-items: center; }
.dot {
  width: 9px; height: 9px; border-radius: 50%;
  border: 1px solid rgba(128,128,128,0.35); display: inline-block; flex-shrink: 0;
}
.preview-drawer {
  background: var(--bg-2); border: 1px solid var(--border); border-radius: var(--radius);
  padding: 9px; display: flex; flex-direction: column; gap: 7px;
}
.preview-head { display: flex; justify-content: space-between; align-items: center; font-size: 11.5px; }
.icon-close {
  background: none; border: none; color: var(--text-2); font-size: 16px;
  cursor: pointer; line-height: 1; padding: 2px 6px; border-radius: 6px;
}
.icon-close:hover { background: var(--bg-3); color: var(--text); }
.preview-swatches { display: flex; flex-wrap: wrap; gap: 5px; }
.swatch-chip {
  display: inline-flex; align-items: center; gap: 4px;
  padding: 2px 6px; border-radius: 6px; background: var(--bg);
  border: 1px solid var(--border-2); font-size: 10.5px;
}
.preview-text {
  margin: 0; white-space: pre-wrap; font-size: 10.5px; color: var(--text-2);
  max-height: 120px; overflow-y: auto; font-family: ui-monospace, Consolas, monospace;
}
.chip-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(156px, 1fr));
  gap: 6px;
}
.cmd-chip {
  text-align: left;
  background: var(--bg-2); border: 1px solid var(--border-2); border-radius: 8px;
  padding: 6px 8px; cursor: pointer; display: flex; flex-direction: column; gap: 2px; color: var(--text);
}
.cmd-chip:hover { border-color: var(--border); }
.cmd-chip.active { border-color: var(--accent); background: var(--accent-bg); }
.cmd-name { font-size: 11.5px; font-weight: 600; }
.cmd-hint { font-size: 10px; color: var(--text-2); }
.tool-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 7px; }
.tool-card {
  text-align: left;
  background: var(--bg-2); border: 1px solid var(--border-2);
  border-radius: var(--radius); padding: 8px 10px; cursor: pointer; color: var(--text);
}
.tool-card:hover { border-color: var(--border); }
.tool-card.selected { border-color: var(--accent); background: var(--accent-bg); }
.tool-title { font-weight: 650; font-size: 12px; }
.tool-sub { font-size: 10.5px; color: var(--text-2); margin-top: 2px; }
.toggle-list { display: flex; flex-direction: column; gap: 5px; }
.toggle-item {
  display: flex; align-items: flex-start; gap: 7px;
  padding: 6px 8px; border-radius: 8px; background: var(--bg-2);
  border: 1px solid var(--border-2); cursor: pointer; font-size: 11.5px;
}
.toggle-item input { margin-top: 2px; accent-color: var(--accent); }
.info-box {
  padding: 9px 11px; border-radius: 8px; background: var(--bg-2);
  border: 1px solid var(--border-2); color: var(--text-2); font-size: 11.5px;
}
.empty { padding: 16px; text-align: center; color: var(--text-3); grid-column: 1 / -1; }
.footer {
  border-top: 1px solid var(--border-2);
  padding: 9px 12px 10px;
  background: var(--bg);
  display: flex; flex-direction: column; gap: 7px;
  flex-shrink: 0;
}
.prompt-preview summary {
  font-size: 11px; color: var(--text-3); cursor: pointer; user-select: none;
}
.prompt-preview pre {
  margin: 5px 0 0; padding: 7px 9px; border-radius: 8px;
  background: var(--bg-2); border: 1px solid var(--border-2);
  white-space: pre-wrap; font-size: 11px; color: var(--text-2);
  max-height: 96px; overflow-y: auto; font-family: inherit;
}
.actions { display: flex; flex-wrap: wrap; gap: 6px; }
.btn {
  border-radius: 8px; padding: 7px 11px; font-size: 12px; font-weight: 600;
  cursor: pointer; border: 1px solid transparent; transition: all 0.14s ease;
}
.btn-primary { flex: 1; background: var(--accent); color: #ffffff; }
.btn-primary:hover { filter: brightness(1.06); }
.btn-secondary { background: var(--bg-2); color: var(--text); border-color: var(--border); }
.btn-secondary:hover { background: var(--bg-3); }
.btn-ghost { background: transparent; color: var(--text-2); border-color: var(--border-2); }
.btn-ghost:hover { color: var(--text); background: var(--bg-2); }
.toast {
  position: absolute; bottom: 58px; left: 50%; transform: translateX(-50%) translateY(10px);
  background: #18181b; color: #fafafa; padding: 6px 13px; border-radius: 999px;
  font-size: 11.5px; opacity: 0; pointer-events: none; transition: all 0.2s ease;
  box-shadow: 0 6px 20px rgba(0,0,0,0.28); z-index: 99; white-space: nowrap;
}
.toast.show { opacity: 1; transform: translateX(-50%) translateY(0); }
@media (max-width: 400px) {
  .tabs { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .preset-grid { grid-template-columns: 1fr; }
}
`;function N(s){let a=Number(s||0);return a?a<1024?`${a} B`:a<1024*1024?`${(a/1024).toFixed(1)} KB`:`${(a/(1024*1024)).toFixed(2)} MB`:""}function f(s){return String(s||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function V(s=[]){return`<span class="swatches">${s.slice(0,4).map(e=>`<span class="dot" style="background:${f(e)}" title="${f(e)}"></span>`).join("")}</span>`}function U(s,a={}){let e={mode:a.initialMode||"create",manualTool:"presets",target:a.initialTarget||"",importedFile:null,dragActive:!1,pickingFile:!1,selectedPreset:"claude",presetSearch:"",presetCat:"reading",selectedCmds:new Set(["critique","polish"]),chromeChecks:new Set(["desktop","mobile","themes","overflow"]),useChrome:!0,useImpeccableRead:!0,useVercel:!0,catalog:Array.isArray(a.initialCatalog)?a.initialCatalog:[],previewData:null,previewLoading:!1,capabilities:a.capabilities||{},connected:!!a.connected,wide:!!a.wide,toast:""},v=null;function t(o){e.toast=o;let i=s.querySelector("#toast");i&&(i.textContent=o,i.classList.add("show")),clearTimeout(v),v=setTimeout(()=>{e.toast="",i&&i.classList.remove("show")},2400)}function x(o){return e.catalog.find(i=>i.id===o)||{id:o,label:o,swatches:["#cc785c","#faf9f5","#141413"],desc:""}}function d(){let o=e.target.trim(),i=o?`\u300C${o}\u300D`:"\u5F53\u524D\u9875\u9762/\u76EE\u6807 HTML",l=e.selectedPreset,n=[...e.selectedCmds],r=j.filter(c=>e.chromeChecks.has(c.id)).map(c=>c.label).join("\u3001");if(e.mode==="create"){let c=[`\u8BF7\u4F7F\u7528 html-ui-studio \u6280\u80FD\uFF0C\u6309\u300C\u4E00\u6761\u9F99\u65B0\u5EFA\u300D\u6D41\u7A0B\u5236\u4F5C\u9AD8\u989C\u503C\u5355\u6587\u4EF6 HTML${o?`\uFF08\u4E3B\u9898/\u6587\u4EF6\uFF1A${o}\uFF09`:""}\uFF1A`,`1. \u8BBE\u8BA1\u76AE\u80A4\uFF1A\u52A0\u8F7D design-presets/${l}/DESIGN.md\uFF0C\u5C06\u914D\u8272\u3001\u8868\u9762\u5C42\u7EA7\u3001\u5B57\u4F53\u9636\u68AF\u4E0E\u6DF1\u6D45\u53CC\u8272\u6A21\u5F0F\u8F6C\u4E3A\u8BED\u4E49\u5316 CSS \u53D8\u91CF\uFF08\u517C\u987E\u4E2D\u6587\u9605\u8BFB\u6392\u7248\uFF09\u3002`,e.useImpeccableRead?"2. \u8BBE\u8BA1\u5DE5\u827A\uFF1A\u9075\u5FAA impeccable \u7684 Read \u9605\u8BFB\u6A21\u5F0F\uFF08mode-read.md\uFF09\u4E0E craft-floor.md\uFF0C\u907F\u514D AI \u6A21\u677F\u5473\uFF0C\u6CE8\u91CD\u4FE1\u606F\u5BC6\u5EA6\u4E0E\u9605\u8BFB\u8212\u9002\u5EA6\u3002":"2. \u8BBE\u8BA1\u5DE5\u827A\uFF1A\u9075\u5FAA impeccable \u7684 craft-floor.md\uFF0C\u4FDD\u8BC1\u7CBE\u81F4\u6392\u7248\u4E0E\u96F6 AI \u5473\u3002"],p=3;return e.useChrome&&c.push(`${p++}. \u89C6\u89C9\u4F53\u68C0\uFF1A\u7528 Chrome DevTools MCP \u6253\u5F00\u751F\u6210\u7684 HTML\uFF0C\u68C0\u67E5${r||"\u684C\u9762/\u624B\u673A\u4E0E\u6DF1\u6D45\u6A21\u5F0F"}\u5E76\u622A\u56FE\u9A8C\u6536\uFF0C\u53D1\u73B0\u95EE\u9898\u76F4\u63A5\u4FEE\u590D\u3002`),e.useVercel&&c.push(`${p++}. \u4F53\u9A8C\u7EC8\u5BA1\uFF1A\u5BF9\u7167 Vercel Web Design Guidelines \u68C0\u67E5\u4EA4\u4E92\u7EC6\u8282\u3001\u7126\u70B9\u6001\u3001\u5BF9\u6BD4\u5EA6\u4E0E\u54CD\u5E94\u5F0F\u5E76\u6536\u53E3\u3002`),c.join(`
`)}if(e.mode==="refine"){let c=n.length?n.join("\u3001"):"critique\u3001polish",p=[`\u8BF7\u4F7F\u7528 html-ui-studio \u6280\u80FD\uFF0C\u4FDD\u7559${i}\u7684\u6574\u4F53\u98CE\u683C\u4E0E\u5168\u90E8\u529F\u80FD\uFF0C\u5BF9\u5176\u8FDB\u884C\u6DF1\u5EA6 UI \u5347\u7EA7\u7CBE\u4FEE\uFF1A`,`1. \u8FD0\u884C Impeccable \u4E13\u9879\u7CBE\u4FEE\uFF1A${c}\uFF08\u7F16\u8F91\u524D\u8BFB\u53D6 craft-floor.md \u53CA\u5BF9\u5E94\u5267\u672C\uFF09\u3002`],b=2;return e.useChrome&&p.push(`${b++}. \u7528 Chrome DevTools MCP \u6253\u5F00\u9875\u9762\uFF0C\u68C0\u67E5${r||"\u684C\u9762/\u624B\u673A\u4E0E\u6DF1\u6D45\u6A21\u5F0F"}\u5E76\u622A\u56FE\u9A8C\u8BC1\u6539\u52A8\u6548\u679C\u3002`),e.useVercel&&p.push(`${b++}. \u5BF9\u7167 Vercel Web Design Guidelines \u505A\u6700\u7EC8\u4F53\u9A8C\u4E0E\u65E0\u969C\u788D\u8D28\u68C0\u3002`),p.join(`
`)}if(e.mode==="reskin"){let c=[`\u8BF7\u4F7F\u7528 html-ui-studio \u6280\u80FD\uFF0C\u4FDD\u7559${i}\u7684\u5168\u90E8\u5185\u5BB9\u3001DOM \u7ED3\u6784\u4E0E\u4EA4\u4E92\u529F\u80FD\uFF0C\u5C06\u5176\u89C6\u89C9\u98CE\u683C\u5B8C\u6574\u5207\u6362\u4E3A design-presets/${l}/DESIGN.md\uFF08\u540C\u65F6\u505A\u597D\u6D45\u8272/\u6DF1\u8272\u6A21\u5F0F\u4E0E\u4E2D\u6587\u9605\u8BFB\u6392\u7248\u9002\u914D\uFF09\u3002`];return e.useChrome&&c.push(`\u6362\u80A4\u5B8C\u6210\u540E\uFF0C\u7528 Chrome DevTools MCP \u68C0\u67E5${r||"\u684C\u9762/\u624B\u673A\u4E0E\u6DF1\u6D45\u6A21\u5F0F"}\u5E76\u622A\u56FE\u9A8C\u6536\u3002`),e.useVercel&&c.push("\u6700\u540E\u6309 Vercel Web Design Guidelines \u68C0\u67E5\u4E00\u904D\u5BF9\u6BD4\u5EA6\u4E0E\u4EA4\u4E92\u7EC6\u8282\u3002"),c.join(`
`)}if(e.manualTool==="presets")return`\u8BF7\u4F7F\u7528 html-ui-studio \u6280\u80FD\u7684\u76AE\u80A4\u5E93\uFF0C\u8BFB\u53D6 design-presets/${l}/DESIGN.md\uFF0C\u5C06\u8FD9\u5957\u8BBE\u8BA1\u8BED\u8A00\uFF08\u914D\u8272 Token\u3001\u5B57\u4F53\u5C42\u7EA7\u3001\u8FB9\u6846\u4E0E\u8868\u9762\u5BF9\u6BD4\u5EA6\uFF09\u5E94\u7528\u5230${i}\u3002`;if(e.manualTool==="impeccable"){let c=n.length?n.join("\u3001"):"critique";return`\u8BF7\u4F7F\u7528 html-ui-studio \u6280\u80FD\u4E2D\u7684 Impeccable \u6A21\u5757\uFF0C\u5BF9${i}\u6267\u884C\u4EE5\u4E0B\u4E13\u9879\u8BBE\u8BA1\u6307\u4EE4\uFF1A${c}\u3002`}return e.manualTool==="chrome"?`\u8BF7\u4F7F\u7528 Chrome DevTools MCP\uFF08html-ui-studio_devtools\uFF09\u6253\u5F00${i}\uFF0C\u91CD\u70B9\u68C0\u67E5\uFF1A${r||"\u684C\u9762\u7AEF 1440px\u3001\u624B\u673A\u7AEF 390px\u3001\u6D45\u8272+\u6DF1\u8272\u6A21\u5F0F\u3001\u6EA2\u51FA\u4E0E\u63A7\u5236\u53F0\u62A5\u9519"}\uFF0C\u622A\u56FE\u53CD\u9988\u53D1\u73B0\u7684\u95EE\u9898\u5E76\u76F4\u63A5\u4FEE\u590D\u3002`:`\u8BF7\u4F7F\u7528 html-ui-studio \u6280\u80FD\u4E2D\u7684 Vercel Web Design Guidelines\uFF08guidelines/references/command.md\uFF09\uFF0C\u5BF9${i}\u505A\u5168\u9762\u7684\u4EA4\u4E92\u3001\u952E\u76D8\u5FEB\u6377\u952E\u3001\u7126\u70B9\u6001\u3001\u6697\u9ED1\u6A21\u5F0F\u5BF9\u6BD4\u5EA6\u4E0E\u65E0\u969C\u788D\u8D28\u68C0\uFF0C\u5E76\u6309 file:line \u8F93\u51FA\u95EE\u9898\u5217\u8868\u53CA\u4FEE\u590D\u5EFA\u8BAE\u3002`}function w(){let o=e.presetSearch.trim().toLowerCase(),i=new Set(H.map(r=>r.id)),l=[];e.presetCat==="reading"&&!o?l=H.map(r=>{let c=x(r.id);return{id:r.id,label:r.label,tag:r.tag,desc:r.desc,swatches:c.swatches||[]}}):l=e.catalog.filter(r=>o?r.id.toLowerCase().includes(o)||(r.label||"").toLowerCase().includes(o)||(r.desc||"").toLowerCase().includes(o)||(r.category||"").toLowerCase().includes(o):e.presetCat==="all"?!0:e.presetCat==="reading"?i.has(r.id):r.category===e.presetCat).map(r=>{let c=H.find(p=>p.id===r.id);return{id:r.id,label:c?c.label:r.label,tag:c?c.tag:R[r.category]||r.category,desc:c?c.desc:r.desc,swatches:r.swatches||[]}});let n=x(e.selectedPreset);return`
      <div class="section">
        <div class="section-head">
          <span class="section-title">\u9009\u62E9\u8BBE\u8BA1\u76AE\u80A4 <span class="badge">${e.catalog.length||84} \u5957</span></span>
          <button class="link-btn" data-action="preview-preset" data-brand="${f(e.selectedPreset)}">
            ${e.previewLoading?"\u8BFB\u53D6\u4E2D...":`\u9884\u89C8 ${f(n.label||e.selectedPreset)} \u8BE6\u60C5`}
          </button>
        </div>
        <div class="search-row">
          <input id="preset-search" class="input input-sm" type="text" placeholder="\u641C\u7D22 84 \u5957\u54C1\u724C\u76AE\u80A4\uFF08\u5982 claude\u3001notion\u3001stripe\u3001apple...\uFF09" value="${f(e.presetSearch)}" />
        </div>
        <div class="cat-pills">
          ${Object.entries(R).map(([r,c])=>`<button class="pill ${e.presetCat===r?"active":""}" data-action="set-cat" data-cat="${r}">${f(c)}</button>`).join("")}
        </div>
        <div class="preset-grid">
          ${l.length?l.map(r=>`
                <button class="preset-card ${e.selectedPreset===r.id?"selected":""}" data-action="select-preset" data-brand="${f(r.id)}">
                  <div class="preset-top">
                    <span class="preset-name">${f(r.label)}</span>
                    ${V(r.swatches)}
                  </div>
                  <div class="preset-tag">${f(r.tag)}</div>
                  <div class="preset-desc">${f(r.desc)}</div>
                </button>`).join(""):'<div class="empty">\u6CA1\u6709\u5339\u914D\u7684\u76AE\u80A4\uFF0C\u6362\u4E2A\u5173\u952E\u8BCD\u8BD5\u8BD5</div>'}
        </div>
        ${e.previewData&&e.previewData.id===e.selectedPreset?`<div class="preview-drawer">
                 <div class="preview-head">
                   <strong>${f(e.previewData.label)} DESIGN.md \u6458\u8981</strong>
                   <button class="icon-close" data-action="close-preview">\xD7</button>
                 </div>
                 <div class="preview-swatches">
                   ${(e.previewData.swatches||[]).map(r=>`<span class="swatch-chip"><span class="dot" style="background:${f(r)}"></span><code>${f(r)}</code></span>`).join("")}
                 </div>
                 <pre class="preview-text">${f(e.previewData.excerpt||"")}</pre>
               </div>`:""}
      </div>
    `}function y(){return`
      <div class="section">
        <div class="section-head">
          <span class="section-title">Impeccable \u7CBE\u4FEE\u6307\u4EE4 <span class="badge">\u53EF\u591A\u9009</span></span>
          <button class="link-btn" data-action="preset-cmds">\u63A8\u8350\u7EC4\u5408</button>
        </div>
        <div class="chip-grid">
          ${O.map(o=>`
              <button class="cmd-chip ${e.selectedCmds.has(o.id)?"active":""}" data-action="toggle-cmd" data-cmd="${o.id}" title="${f(o.hint)}">
                <span class="cmd-name">${f(o.label)}</span>
                <span class="cmd-hint">${f(o.hint)}</span>
              </button>`).join("")}
        </div>
      </div>
    `}function h(){return`
      <div class="section">
        <div class="section-head"><span class="section-title">Chrome DevTools MCP \u68C0\u67E5\u9879</span></div>
        <div class="check-pills">
          ${j.map(o=>{let i=e.chromeChecks.has(o.id);return`<button class="pill ${i?"active":""}" data-action="toggle-chrome-check" data-check="${o.id}">${i?"\u2713 ":""}${f(o.label)}</button>`}).join("")}
        </div>
      </div>
    `}function u(o){return`
      <div class="section">
        <div class="section-head"><span class="section-title">\u8054\u52A8\u6D41\u7A0B\u5F00\u5173</span></div>
        <div class="toggle-list">
          ${o?`<label class="toggle-item">
                   <input type="checkbox" data-toggle="useImpeccableRead" ${e.useImpeccableRead?"checked":""} />
                   <span><strong>Impeccable Read \u9605\u8BFB\u6A21\u5F0F</strong> \u2014 \u4E13\u6CE8\u957F\u6587\u6392\u7248\u3001\u6807\u9898\u9636\u68AF\u4E0E\u514B\u5236\u8D28\u611F</span>
                 </label>`:""}
          <label class="toggle-item">
            <input type="checkbox" data-toggle="useChrome" ${e.useChrome?"checked":""} />
            <span><strong>Chrome DevTools \u622A\u56FE\u9A8C\u6536</strong> \u2014 \u81EA\u52A8\u67E5\u684C\u9762/\u624B\u673A\u3001\u6D45\u8272/\u6DF1\u8272\u4E0E\u5E03\u5C40\u6EA2\u51FA</span>
          </label>
          <label class="toggle-item">
            <input type="checkbox" data-toggle="useVercel" ${e.useVercel?"checked":""} />
            <span><strong>Vercel Web Design Guidelines \u7EC8\u5BA1</strong> \u2014 100+ \u9879\u4EA4\u4E92\u3001\u5FEB\u6377\u952E\u4E0E\u65E0\u969C\u788D\u68C0\u67E5</span>
          </label>
        </div>
      </div>
    `}function g(){let o=s.querySelector(".content")?.scrollTop||0,i=!!s.querySelector("details.prompt-preview")?.open,l=!!(e.capabilities?.message&&a.sendMessage),n=!!(e.capabilities?.updateModelContext&&a.updateModelContext),r=!!a.insertPrompt,c=d(),p=e.mode==="create"?"\u8F93\u5165\u4E3B\u9898/\u6587\u4EF6\u540D\uFF0C\u6216\u76F4\u63A5\u62D6\u5165\u53C2\u8003\u6587\u4EF6 / \u70B9\u51FB\u53F3\u4FA7\u9009\u62E9\u6587\u4EF6":"\u8F93\u5165\u8DEF\u5F84\uFF0C\u6216\u76F4\u63A5\u62D6\u5165 HTML/MD \u6587\u4EF6 / \u70B9\u51FB\u53F3\u4FA7\u9009\u62E9\u6587\u4EF6",b={original:"\u539F\u8DEF\u5F84",matched:"\u5DF2\u5339\u914D\u539F\u8DEF\u5F84",imported:"\u5DF2\u5BFC\u5165\u526F\u672C","name-only":"\u4EC5\u6587\u4EF6\u540D"},P=e.importedFile?`<div class="file-chip">
           <span class="file-chip-main" title="${f(e.importedFile.path)}">
             \u{1F4C4} <strong>${f(e.importedFile.name)}</strong>
             ${e.importedFile.size?`<span class="file-meta">${f(N(e.importedFile.size))}</span>`:""}
             <span class="file-tag">${f(b[e.importedFile.source]||"\u5DF2\u9009\u62E9")}</span>
           </span>
           <button class="file-clear" data-action="clear-file" title="\u79FB\u9664\u6587\u4EF6">\xD7</button>
         </div>`:"",C="";e.mode==="create"?C=w()+u(!0):e.mode==="refine"?C=y()+u(!1):e.mode==="reskin"?C=w()+u(!1):C=`
        <div class="section">
          <div class="section-head"><span class="section-title">\u9009\u62E9\u8981\u5355\u72EC\u8C03\u7528\u7684\u5DE5\u5177</span></div>
          <div class="tool-grid">
            <button class="tool-card ${e.manualTool==="presets"?"selected":""}" data-action="set-manual" data-tool="presets">
              <div class="tool-title">\u{1F3A8} \u76AE\u80A4\u5E93</div>
              <div class="tool-sub">84 \u5957 DESIGN.md</div>
            </button>
            <button class="tool-card ${e.manualTool==="impeccable"?"selected":""}" data-action="set-manual" data-tool="impeccable">
              <div class="tool-title">\u2728 Impeccable</div>
              <div class="tool-sub">\u4E13\u9879\u7CBE\u4FEE / AI\u5473\u68C0\u6D4B</div>
            </button>
            <button class="tool-card ${e.manualTool==="chrome"?"selected":""}" data-action="set-manual" data-tool="chrome">
              <div class="tool-title">\u{1F5A5}\uFE0F Chrome \u4F53\u68C0</div>
              <div class="tool-sub">\u591A\u7AEF\u6DF1\u6D45\u622A\u56FE\u81EA\u67E5</div>
            </button>
            <button class="tool-card ${e.manualTool==="vercel"?"selected":""}" data-action="set-manual" data-tool="vercel">
              <div class="tool-title">\u2705 Vercel \u8D28\u68C0</div>
              <div class="tool-sub">100+ \u4F53\u9A8C\u65E0\u969C\u788D\u7EC6\u5219</div>
            </button>
          </div>
        </div>
        ${e.manualTool==="presets"?w():""}
        ${e.manualTool==="impeccable"?y():""}
        ${e.manualTool==="chrome"?h():""}
        ${e.manualTool==="vercel"?'<div class="section"><div class="info-box">\u5C06\u8BFB\u53D6\u672C\u5730\u6253\u5305\u7684 Vercel Web Interface Guidelines\uFF08100+ \u6761\u89C4\u5219\uFF09\uFF0C\u5BF9\u76EE\u6807 HTML \u7684\u952E\u76D8\u5BFC\u822A\u3001\u7126\u70B9\u6001\u3001\u6697\u9ED1\u5BF9\u6BD4\u5EA6\u3001\u8868\u5355\u3001\u52A8\u6548\u4E0E\u65E0\u969C\u788D\u505A\u9010\u884C\u5BA1\u8BA1\u3002</div></div>':""}
      `;let F=a.floating?`<div class="top-controls">
           ${a.onToggleSize?`<button class="win-btn" data-action="toggle-size" title="\u5207\u6362\u7A97\u53E3\u5927\u5C0F">${e.wide?"\u7D27\u51D1":"\u52A0\u5BBD"}</button>`:""}
           <button class="win-btn" data-action="close-window" title="\u6536\u8D77\u5230\u53F3\u4E0B\u89D2">\xD7</button>
         </div>`:`<span class="status-pill ${e.connected?"ok":""}">${e.connected?"\u5DF2\u8FDE\u63A5\u4F1A\u8BDD":"\u5C31\u7EEA"}</span>`;s.innerHTML=`
      <div class="shell ${a.floating?"floating-card":""}">
        <header class="topbar ${a.floating?"draggable":""}" data-drag-handle>
          <div class="brand">
            <span class="brand-mark">UI</span>
            <div>
              <div class="brand-name">HTML UI Studio</div>
              <div class="brand-sub">${a.floating?"\u7F6E\u9876\u60AC\u6D6E\u7A97 \xB7 \u9009\u597D\u4E00\u952E\u590D\u5236/\u586B\u5165":"\u70B9\u9009\u5373\u7528 \xB7 84\u76AE\u80A4 \xB7 Impeccable \xB7 Chrome \xB7 Vercel"}</div>
            </div>
          </div>
          ${F}
        </header>

        <nav class="tabs" role="tablist">
          <button class="tab ${e.mode==="create"?"active":""}" data-action="set-mode" data-mode="create">\u2728 \u4E00\u6761\u9F99\u65B0\u5EFA</button>
          <button class="tab ${e.mode==="refine"?"active":""}" data-action="set-mode" data-mode="refine">\u{1FA84} \u73B0\u6709\u9875\u7CBE\u4FEE</button>
          <button class="tab ${e.mode==="reskin"?"active":""}" data-action="set-mode" data-mode="reskin">\u{1F3A8} \u6362\u5927\u5382\u76AE\u80A4</button>
          <button class="tab ${e.mode==="manual"?"active":""}" data-action="set-mode" data-mode="manual">\u{1F9F0} \u5355\u7528\u5DE5\u5177</button>
        </nav>

        <main class="content">
          <div class="section compact">
            <div id="file-dropzone" class="target-dropzone ${e.dragActive?"drag-active":""}">
              <div class="target-row">
                <input id="target-input" class="input target-input" type="text" placeholder="${f(p)}" value="${f(e.target)}" />
                <button class="btn-pick" data-action="pick-file" ${e.pickingFile?"disabled":""} title="\u6253\u5F00\u672C\u5730\u6587\u4EF6\u9009\u62E9\u6846">
                  ${e.pickingFile?"\u9009\u62E9\u4E2D...":"\u{1F4C2} \u9009\u62E9\u6587\u4EF6"}
                </button>
                <input id="fallback-file-input" type="file" accept=".html,.htm,.md,.css,.js,.txt" style="display:none" />
              </div>
              ${P}
              <div class="drop-overlay">\u677E\u624B\u5BFC\u5165 HTML / Markdown \u6587\u4EF6</div>
            </div>
          </div>
          ${C}
        </main>

        <footer class="footer">
          <details class="prompt-preview" ${i?"open":""}>
            <summary>\u67E5\u770B\u751F\u6210\u7684\u63D0\u793A\u8BCD</summary>
            <pre id="prompt-box">${f(c)}</pre>
          </details>
          <div class="actions">
            ${r?'<button class="btn btn-primary" data-action="insert">\u26A1 \u586B\u5165\u4F1A\u8BDD\u8F93\u5165\u6846</button>':""}
            ${l?'<button class="btn btn-primary" data-action="send">\u26A1 \u53D1\u9001\u5230\u5F53\u524D\u4F1A\u8BDD\u6267\u884C</button>':""}
            ${n?'<button class="btn btn-secondary" data-action="attach">\u{1F4CE} \u9644\u52A0\u5230\u4E0B\u6761\u6D88\u606F</button>':""}
            <button class="btn ${l||r?"btn-secondary":"btn-primary"}" data-action="copy">\u{1F4CB} \u590D\u5236\u63D0\u793A\u8BCD</button>
          </div>
        </footer>
        <div id="toast" class="toast ${e.toast?"show":""}">${f(e.toast)}</div>
      </div>
    `;let M=s.querySelector(".content");M&&o&&(M.scrollTop=o);let z=s.querySelector("#target-input");z&&z.addEventListener("input",m=>{e.target=m.target.value,e.target.trim()||(e.importedFile=null);let $=s.querySelector("#prompt-box");$&&($.textContent=d())});let L=s.querySelector("#fallback-file-input");L&&L.addEventListener("change",async m=>{let $=m.target.files?.[0];$&&await T($,""),m.target.value=""});let k=s.querySelector("#file-dropzone");k&&(k.addEventListener("dragenter",m=>{m.preventDefault(),m.stopPropagation(),e.dragActive||(e.dragActive=!0,k.classList.add("drag-active"))}),k.addEventListener("dragover",m=>{m.preventDefault(),m.stopPropagation(),m.dataTransfer&&(m.dataTransfer.dropEffect="copy"),e.dragActive||(e.dragActive=!0,k.classList.add("drag-active"))}),k.addEventListener("dragleave",m=>{m.preventDefault(),m.stopPropagation(),k.contains(m.relatedTarget)||(e.dragActive=!1,k.classList.remove("drag-active"))}),k.addEventListener("drop",async m=>{m.preventDefault(),m.stopPropagation(),e.dragActive=!1,k.classList.remove("drag-active"),await D(m)}));let I=s.querySelector("#preset-search");I&&I.addEventListener("input",m=>{let $=m.target.selectionStart;e.presetSearch=m.target.value,g();let A=s.querySelector("#preset-search");A&&(A.focus(),A.setSelectionRange($,$))});let E=s.querySelector("[data-drag-handle]");E&&a.onStartDrag&&E.addEventListener("mousedown",m=>{m.target.closest("button")||a.onStartDrag(m)})}async function T(o,i){let l=o?.name||(i?i.split(/[\\/]/).pop():"file.html"),n=o?.size??void 0,r=i||(typeof o?.path=="string"?o.path:""),c;if(o&&o.size<=4*1024*1024)try{c=await o.text()}catch{}if(a.resolveDroppedFile)try{let b=await a.resolveDroppedFile({name:l,...n!==void 0?{size:n}:{},...r?{rawPath:r}:{},...c!==void 0?{content:c}:{}});if(b?.path){e.target=b.path,e.importedFile={path:b.path,name:b.name||l,size:b.size??n??0,source:b.source||"imported"},g(),t(b.source==="original"||b.source==="matched"?`\u5DF2\u5BFC\u5165\u6587\u4EF6\uFF1A${b.name}\uFF08\u5DF2\u5B9A\u4F4D\u539F\u8DEF\u5F84\uFF09`:`\u5DF2\u5BFC\u5165\u6587\u4EF6\u526F\u672C\uFF1A${b.name}`);return}}catch(b){t("\u6587\u4EF6\u89E3\u6790\u5931\u8D25\uFF0C\u5DF2\u586B\u5165\u6587\u4EF6\u540D\uFF1A"+(b?.message||b))}let p=r||l;e.target=p,e.importedFile={path:p,name:l,size:n||0,source:r?"original":"name-only"},g(),t(`\u5DF2\u5BFC\u5165\uFF1A${l}`)}async function D(o){let i=o.dataTransfer;if(!i)return;let l=(i.getData("text/uri-list")||"").split(/\r?\n/).find(b=>b&&!b.startsWith("#"))||"",n=(i.getData("text/plain")||"").trim(),r=/^([a-zA-Z]:[\\/]|file:\/\/\/|\\\\|\/)/.test(n)?n:"",c=l||r,p=i.files?.[0]||null;if(!p&&!c){n&&(e.target=n,e.importedFile=null,g(),t("\u5DF2\u586B\u5165\u62D6\u5165\u6587\u672C"));return}await T(p,c)}async function S(o){if(a.copyText){await a.copyText(o);return}try{await navigator.clipboard.writeText(o)}catch{let i=document.createElement("textarea");i.value=o,i.style.cssText="position:fixed;left:-9999px;top:-9999px;",s.appendChild(i),i.select(),document.execCommand("copy"),i.remove()}}return s.addEventListener("click",async o=>{let i=o.target.closest("[data-action]");if(!i)return;let l=i.dataset.action;if(l==="close-window")a.onClose?.();else if(l==="toggle-size")e.wide=!e.wide,a.onToggleSize?.(e.wide),g();else if(l==="clear-file")e.target="",e.importedFile=null,g();else if(l==="pick-file")if(a.pickFile){e.pickingFile=!0,g();try{let n=await a.pickFile();n&&!n.cancelled&&n.path?(e.target=n.path,e.importedFile={path:n.path,name:n.name||n.path.split(/[\\/]/).pop(),size:n.size||0,source:n.source||"original"},t(`\u5DF2\u9009\u62E9\u6587\u4EF6\uFF1A${e.importedFile.name}`)):n?.error&&s.querySelector("#fallback-file-input")?.click()}catch{s.querySelector("#fallback-file-input")?.click()}finally{e.pickingFile=!1,g()}}else s.querySelector("#fallback-file-input")?.click();else if(l==="set-mode")e.mode=i.dataset.mode,g();else if(l==="set-manual")e.manualTool=i.dataset.tool,g();else if(l==="set-cat")e.presetCat=i.dataset.cat,g();else if(l==="select-preset")e.selectedPreset=i.dataset.brand,g();else if(l==="toggle-cmd"){let n=i.dataset.cmd;e.selectedCmds.has(n)?e.selectedCmds.delete(n):e.selectedCmds.add(n),g()}else if(l==="preset-cmds")e.selectedCmds=new Set(["critique","typeset","layout","polish"]),g();else if(l==="toggle-chrome-check"){let n=i.dataset.check;e.chromeChecks.has(n)?e.chromeChecks.delete(n):e.chromeChecks.add(n),g()}else if(l==="close-preview")e.previewData=null,g();else if(l==="preview-preset"){let n=i.dataset.brand;if(!a.previewPreset)return;e.previewLoading=!0,g();try{e.previewData=await a.previewPreset(n)}catch(r){t("\u9884\u89C8\u52A0\u8F7D\u5931\u8D25\uFF1A"+(r?.message||r))}finally{e.previewLoading=!1,g()}}else if(l==="insert"){let n=d(),r=a.insertPrompt?await a.insertPrompt(n):!1;await S(n),t(r?"\u5DF2\u586B\u5165\u4F1A\u8BDD\u8F93\u5165\u6846\uFF08\u5E76\u590D\u5236\u5230\u526A\u8D34\u677F\uFF09":"\u672A\u627E\u5230\u8F93\u5165\u6846\uFF0C\u5DF2\u590D\u5236\u5230\u526A\u8D34\u677F")}else if(l==="send"){let n=d();try{await a.sendMessage(n),t("\u5DF2\u53D1\u9001\u5230\u5F53\u524D\u4F1A\u8BDD\uFF0CAI \u5F00\u59CB\u6267\u884C\uFF01")}catch(r){t("\u53D1\u9001\u5931\u8D25\uFF0C\u8BF7\u6539\u7528\u590D\u5236\u63D0\u793A\u8BCD\uFF1A"+(r?.message||r))}}else if(l==="attach"){let n=d();try{await a.updateModelContext(n),t("\u5DF2\u9644\u52A0\u5230\u4E0B\u6761\u6D88\u606F\uFF01\u53BB\u8F93\u5165\u6846\u8865\u5145\u9700\u6C42\u5373\u53EF")}catch(r){t("\u9644\u52A0\u5931\u8D25\uFF1A"+(r?.message||r))}}else if(l==="copy"){let n=d();await S(n),t("\u5DF2\u590D\u5236\u63D0\u793A\u8BCD\u5230\u526A\u8D34\u677F")}}),s.addEventListener("change",o=>{let i=o.target?.dataset?.toggle;i&&(e[i]=!!o.target.checked,g())}),g(),{render:g,setState(o){Object.assign(e,o),g()},getPrompt:d}}var q="1.3.0-1";function W(){try{let s=document.documentElement,a=document.body,e=s.getAttribute("data-theme")||a?.getAttribute("data-theme")||"";if(/dark/i.test(e))return!0;if(/light/i.test(e))return!1;if(s.classList.contains("dark")||a?.classList.contains("dark"))return!0;if(a){let v=getComputedStyle(a).backgroundColor,t=v&&v.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);if(t){let x=.2126*Number(t[1])+.7152*Number(t[2])+.0722*Number(t[3]);if(x<128)return!0;if(x>180)return!1}}return window.matchMedia?.("(prefers-color-scheme: dark)").matches??!0}catch{return!0}}function G(){let s=0,a=new Map;return globalThis.__agyUiStudioResolve=(e,v)=>{let t=a.get(e);t&&(a.delete(e),v?.error?t.reject(new Error(v.error)):t.resolve(v?.result??null))},(e,v={})=>new Promise((t,x)=>{if(typeof globalThis.__agyUiStudioBridge!="function"){x(new Error("Host bridge unavailable"));return}let d=`rpc_${++s}_${Date.now()}`,w=setTimeout(()=>{a.has(d)&&(a.delete(d),x(new Error(`${e} timeout`)))},125e3);a.set(d,{resolve:y=>{clearTimeout(w),t(y)},reject:y=>{clearTimeout(w),x(y)}}),globalThis.__agyUiStudioBridge(JSON.stringify({id:d,method:e,args:v}))})}function B(s,a,e){if(!s)return;let v=document.createTreeWalker(s,NodeFilter.SHOW_ELEMENT),t=v.currentNode;for(;t;){if(t===e){t=v.nextSibling();continue}t.shadowRoot&&B(t.shadowRoot,a,e);let d=t.tagName==="TEXTAREA"&&!t.disabled&&!t.readOnly,w=t.isContentEditable&&t.getAttribute("contenteditable")!=="false"&&(t.getAttribute("role")==="textbox"||t.classList?.contains("ProseMirror")||t.tagName==="DIV"||t.tagName==="P");if(d||w){let y=t.getBoundingClientRect();y.width>=160&&y.height>=18&&y.bottom>0&&y.top<window.innerHeight&&a.push({el:t,rect:y,isTextarea:d})}t=v.nextNode()}}function Y(s,a){let e=[];if(B(document.body,e,a),!e.length)return!1;e.sort((x,d)=>d.rect.bottom-x.rect.bottom||d.rect.width-x.rect.width);let v=e[0],t=v.el;if(t.focus(),v.isTextarea){let x=Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,"value")?.set,d=t.value||"",w=d?`${d}
${s}`:s;return x?x.call(t,w):t.value=w,t.dispatchEvent(new Event("input",{bubbles:!0})),t.dispatchEvent(new Event("change",{bubbles:!0})),!0}try{let x=window.getSelection(),d=document.createRange();d.selectNodeContents(t),d.collapse(!1),x.removeAllRanges(),x.addRange(d);let y=(t.textContent||"").trim()?`
${s}`:s;if(document.execCommand("insertText",!1,y))return!0}catch{}return t.textContent=(t.textContent||"").trim()?`${t.textContent}
${s}`:s,t.dispatchEvent(new InputEvent("input",{bubbles:!0,inputType:"insertText",data:s})),!0}function X(s={}){let a=String(s.version||"1.3.0");if(globalThis.__agyHtmlUiStudio?.version===a&&globalThis.__agyHtmlUiStudio?.rev===q)return!0;let e=!!globalThis.__agyHtmlUiStudio?.getStatus?.()?.panelOpen;globalThis.__agyHtmlUiStudio?.dispose?.();let v=!1,t=!1,x=!1,d=null,w=null,y=G(),h=document.createElement("button");h.type="button",h.id="agy-html-ui-studio-button",h.textContent="UI Studio",h.title="HTML UI Studio\uFF0884 \u5957\u5927\u5382\u76AE\u80A4 \xB7 Impeccable \xB7 Chrome \xB7 Vercel\uFF09",h.setAttribute("aria-label","\u6253\u5F00 HTML UI Studio \u60AC\u6D6E\u7A97"),h.style.cssText="position:fixed;right:16px;bottom:116px;z-index:2147483645;border:1px solid var(--border,rgba(128,128,128,.3));border-radius:999px;padding:8px 13px;background:var(--card,#242424);color:var(--foreground,#eee);box-shadow:0 8px 28px rgba(0,0,0,.22);font:600 12px/1.2 system-ui,-apple-system,'Microsoft YaHei',sans-serif;cursor:pointer;opacity:.76;transition:opacity .15s,transform .15s;",h.onmouseenter=()=>{h.style.opacity="1",h.style.transform="translateY(-1px)"},h.onmouseleave=()=>{t||(h.style.opacity=".76"),h.style.transform=""},document.documentElement.appendChild(h);let u=document.createElement("div");u.id="agy-html-ui-studio-panel";let g=()=>{let p=x?540:420,b=x?600:520;u.style.position="fixed",u.style.zIndex="2147483646",u.style.width=`${p}px`,u.style.height=`${b}px`,u.style.maxWidth="calc(100vw - 32px)",u.style.maxHeight="calc(100vh - 140px)",u.style.display=t?"block":"none",d?(u.style.left=`${d.left}px`,u.style.top=`${d.top}px`,u.style.right="auto",u.style.bottom="auto"):(u.style.right="16px",u.style.bottom="156px",u.style.left="auto",u.style.top="auto")};g();let T=()=>{u.setAttribute("data-theme",W()?"dark":"light")};T();let D=u.attachShadow({mode:"open"}),S=document.createElement("style");S.textContent=_,D.appendChild(S);let o=document.createElement("div");o.style.cssText="height:100%;width:100%;",D.appendChild(o),document.documentElement.appendChild(u);let i=p=>{let b=u.getBoundingClientRect(),P=p.clientX,C=p.clientY,F=b.left,M=b.top,z=k=>{let I=k.clientX-P,E=k.clientY-C,m=Math.max(8,window.innerWidth-b.width-8),$=Math.max(8,window.innerHeight-b.height-8);d={left:Math.min(m,Math.max(8,F+I)),top:Math.min($,Math.max(8,M+E))},g()},L=()=>{window.removeEventListener("mousemove",z),window.removeEventListener("mouseup",L)};window.addEventListener("mousemove",z),window.addEventListener("mouseup",L)},l=()=>{w||(w=U(o,{floating:!0,wide:x,initialCatalog:Array.isArray(s.catalog)?s.catalog:[],previewPreset:p=>y("previewPreset",{brand:p}),pickFile:()=>y("pickFile",{}),resolveDroppedFile:p=>y("resolveDroppedFile",p),insertPrompt:p=>Y(p,u),onStartDrag:i,onToggleSize:p=>{x=!!p,g()},onClose:()=>{t=!1,h.style.opacity=".76",g()}}))};h.onclick=()=>{t=!t,h.style.opacity=t?"1":".76",T(),t&&l(),g()};let n=new MutationObserver(()=>{h.isConnected||document.documentElement.appendChild(h),u.isConnected||document.documentElement.appendChild(u)});n.observe(document.documentElement,{childList:!0,subtree:!1});let r=new MutationObserver(T);r.observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]});let c={version:a,rev:q,getStatus:()=>({healthy:!0,version:a,rev:q,mounted:!0,panelOpen:t}),open(){t||h.click()},dispose(){v||(v=!0,n.disconnect(),r.disconnect(),h.remove(),u.remove(),delete globalThis.__agyUiStudioResolve,globalThis.__agyHtmlUiStudio===c&&delete globalThis.__agyHtmlUiStudio)}};return globalThis.__agyHtmlUiStudio=c,e&&c.open(),!0}function K(s,{catalog:a=[],apiCall:e}){let v=document.createElement("style");return v.textContent=_+`
html,body{margin:0;height:100%;}`,document.head.appendChild(v),U(s,{floating:!1,connected:!0,initialCatalog:a,previewPreset:t=>e("/api/preview",{brand:t}),pickFile:()=>e("/api/pick-file",{}),resolveDroppedFile:t=>e("/api/resolve-drop",t)})}globalThis.installHtmlUiStudio=X;globalThis.mountSidecarWebUi=K;})();
