# Fee Gaps: browser pass

Programmes still without an international tuition fee after the automated research of 11 Dec 2026: **111 institutions, 3,537 programmes** (`remaining.json`).
They stay empty because the official sites block automated fetchers, show fees only on each course page or after choosing a country, or price per credit without stating the full-time load.

How to finish:
1. On the Mac, open a Claude Code session in this repository (branch `claude/check-system-availability-WOEF3`) with the Claude in Chrome extension connected.
2. Tell it: "content/fee-gaps/spec.txt'yi oku ve uygula". It writes one file per institution to `content/fee-gaps/out/` and pushes them.
3. Back in the cloud session, say "fee gaps browser sonuçlarını uygula": the files are applied with the same checks as before (only empty fees, plausible range, year + source note per programme).

Per-credit US prices are converted only where the university states the full-time load; otherwise those programmes stay empty.
