# Demo

`demo.html` is a self-contained replay of one real run: a terminal that types the
inspection command and prints its actual output, then the memo with clickable
citation markers, then the verify pass over the stored bytes.

Open it in any browser — no server, no network. Reload to replay.

    node -e "import('./src/demo.mjs').then(...)"   # see src/demo.mjs
