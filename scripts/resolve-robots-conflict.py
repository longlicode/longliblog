#!/usr/bin/env python3
"""Re-apply dragonll.com's small robots.txt.js tweaks on top of upstream's version.

Used by .github/workflows/sync.yaml when the ONLY merge conflict is
lib/utils/robots.txt.js. Custom crawler rules live in lib/utils/robots.custom.js,
so the generator only needs three tiny hooks. If upstream changed the file so
much that a hook cannot be placed safely, exit 1 and leave the conflict alone.
"""
import sys

PATH = 'lib/utils/robots.txt.js'
BT = chr(96)

src = open(PATH, encoding='utf-8').read()

# Already carries our hooks -> nothing to do.
if 'robots.custom' in src and 'BLOG.LINK' in src:
    sys.exit(0)

# Hook 1: imports
if "import BLOG from '@/blog.config'" not in src:
    if "import fs from 'fs'\n" not in src:
        print('anchor for imports not found'); sys.exit(1)
    src = src.replace("import fs from 'fs'\n", "import fs from 'fs'\nimport BLOG from '@/blog.config'\nimport { CUSTOM_ROBOTS_GROUPS } from './robots.custom'\n", 1)
elif "robots.custom" not in src:
    src = src.replace("import BLOG from '@/blog.config'\n", "import BLOG from '@/blog.config'\nimport { CUSTOM_ROBOTS_GROUPS } from './robots.custom'\n", 1)

# Hook 2: never fall back to the upstream author's domain
if 'BLOG.LINK' not in src:
    if "'https://tangly1024.com'" in src:
        src = src.replace("'https://tangly1024.com'", "BLOG.LINK || 'https://dragonll.com'", 1)
    else:
        print('anchor for LINK fallback not found'); sys.exit(1)

# Hook 3: append custom rule groups before the Host line
if 'CUSTOM_ROBOTS_GROUPS.flatMap' not in src:
    lines = src.split('\n')
    idx = [i for i, l in enumerate(lines) if l.strip() in (BT + '# Host' + BT + ',', "'# Host',", '"# Host",')]
    if len(idx) != 1:
        print('anchor for Host line not found'); sys.exit(1)
    indent = lines[idx[0]][:len(lines[idx[0]]) - len(lines[idx[0]].lstrip())]
    lines[idx[0]:idx[0]] = [
        indent + '// dragonll.com custom rules, see ./robots.custom.js',
        indent + "...CUSTOM_ROBOTS_GROUPS.flatMap(group => [...group, '']),",
    ]
    src = '\n'.join(lines)

if '<<<<<<<' in src or '>>>>>>>' in src:
    print('conflict markers remain'); sys.exit(1)

open(PATH, 'w', encoding='utf-8').write(src)
print('robots.txt.js hooks re-applied')
