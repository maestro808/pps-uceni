#!/usr/bin/env python3
"""
Generuje data/questions_all.js ze zdrojového testy/testy_komplet.md
a zkopíruje všechny odkazované obrázky do uceni/images/.
"""
import json, os, re, shutil

SRC_MD = '/home/maestro/skola/site/testy/testy_komplet.md'
SRC_IMG_ROOT = '/home/maestro/skola/site/testy'
OUT_DIR = '/home/maestro/skola/site/uceni'
OUT_IMG_DIR = os.path.join(OUT_DIR, 'images')
OUT_JS = os.path.join(OUT_DIR, 'data', 'questions_all.js')

os.makedirs(OUT_IMG_DIR, exist_ok=True)
os.makedirs(os.path.dirname(OUT_JS), exist_ok=True)

SECTION_MAP = {
    '1. Pristupove metody': 'multiplex',
    '2. Agregace': 'multiplex',
    '3. DSL': 'dsl',
    '5. CATV': 'catv-plc',
    '6. GSM': 'gsm',
    '7. LTE': 'lte-5g',
    '9. Ethernet': 'catv-plc',
    '10. DNS': 'dns',
    '11. DNS': 'dns',
    '12. DNS': 'dns',
    '14. DHCP': 'dhcp',
    '15. Elektronicka': 'mail',
    '16. NAT': 'nat',
    '17. VLAN': 'vlan',
    '18. VPN': 'vpn',
    '19. Firewally': 'firewall',
    '20. UPS': 'ups-cmd',
    '21. Zakladni prikazy': 'ups-cmd',
    '22-32. Smerovani': 'routing',
    '37. RIP': 'routing-proto',
    '38. OSPF': 'routing-proto',
    '40. BGP': 'routing-proto',
    'DOPLNEK: UMTS': 'umts-wimax-isdn',
    'DOPLNEK: WiMax': 'umts-wimax-isdn',
    'DOPLNEK: Dial-up': 'umts-wimax-isdn',
    'Ostatní': 'ostatni',
}

OVERRIDES = {
    214: 'ups-cmd',
    217: 'gsm',
    218: 'mail',
    219: 'vpn',
    220: 'mail',
    225: 'umts-wimax-isdn',
    230: 'routing',
    232: 'routing',
    235: 'dns',
    250: 'netware',
    254: 'routing',
    264: 'umts-wimax-isdn',
    275: 'multiplex',
    277: 'dsl',
    279: 'umts-wimax-isdn',
    303: 'gsm',
    305: 'lte-5g',
    306: 'lte-5g',
    307: 'umts-wimax-isdn',
    308: 'umts-wimax-isdn',
    309: 'umts-wimax-isdn',
    315: 'dns',
    321: 'routing-proto',
    327: 'dhcp',
    329: 'netware',
    354: 'gsm',
    356: 'gsm',
    357: 'routing',
    358: 'routing',
    360: 'routing',
    361: 'routing',
    362: 'dns',
    363: 'routing',
    368: 'routing',
    376: 'routing',
    378: 'gsm',
    379: 'lte-5g',
    383: 'dhcp',
    385: 'routing',
}

def has_any(text, patterns):
    return any(re.search(p, text, re.I) for p in patterns)

def classify_ostatni(num, qtext):
    if num in OVERRIDES:
        return OVERRIDES[num]
    if has_any(qtext, [r'\bnetware\b', r'\bnovell\w*\b', r'\bnds\b', r'\bndps\b', r'\bldap\b', r'\bodi\b', r'\bturbo fat\b', r'nss souborov']):
        return 'netware'
    if has_any(qtext, [r'\bosfp\b', r'\brip\w*\b', r'\bbgp\b', r'\bis-is\b', r'distance vector', r'link[- ]state', r'dijkstra', r'bellman', r'split horizon', r'\blsa\b', r'\bigp\b', r'\begp\b']):
        return 'routing-proto'
    if has_any(qtext, [r'\bdhcp\b', r'\bbootp\b', r'\bslaac\b', r'\bdora\b', r'dhcpv6']):
        return 'dhcp'
    if has_any(qtext, [r'\bdns\b', r'\bbind\w*\b', r'\bnamed\b', r'\bsoa\b', r'\bcname\b', r'\bptr\b', r'\bmx\b', r'resolv\.conf', r'host\.conf', r'order bind', r'\bddns\b', r'doménov', r'zónov', r'rekurzivn', r'iterativn']):
        return 'dns'
    if has_any(qtext, [r'\bsmtp\b', r'\bpop3\b', r'\bimap\w*\b', r'poštovn', r'e-?mail', r'\bmua\b', r'\bmta\b', r'\bmda\b']):
        return 'mail'
    if has_any(qtext, [r'\bnat\b', r'\bpat\b', r'\bsnat\b', r'\bdnat\b', r'překlad adres']):
        return 'nat'
    if has_any(qtext, [r'\bvlan\b', r'802\.1q', r'\btrunk\b', r'tagov']):
        return 'vlan'
    if has_any(qtext, [r'\bvpn\b', r'\bipsec\b', r'\bpptp\b', r'\bl2tp\b', r'tunel']):
        return 'vpn'
    if has_any(qtext, [r'\bfirewall', r'\bdmz\b', r'paketov\w+ filtr', r'stavov\w+ filtr']):
        return 'firewall'
    if has_any(qtext, [r'\bups\b', r'line-interactive', r'akumulátor', r'\bping\b', r'\btracert\b', r'\btraceroute\b', r'\bipconfig\b', r'\bifconfig\b', r'\bnetstat\b', r'\barp\b']):
        return 'ups-cmd'
    if has_any(qtext, [r'\blte\b', r'\b5g\b', r'\b3gpp\b', r'\bvolte\b', r'\bofdma\b', r'\bsc-fdma\b']):
        return 'lte-5g'
    if has_any(qtext, [r'\bumts\b', r'\bhsdpa\b', r'\bhsupa\b', r'\bhspa\b', r'\bwimax\w*\b', r'\bisdn\b', r'\bdial-up\b', r'\bcdma\w*\b', r'\bnode b\b', r'\brnc\b', r'\butran\b', r'\bwcdma\b', r'\b3g\b', r'\b3 1/2\b', r'\b3 3/4\b', r'analogov\w+ telefon']):
        return 'umts-wimax-isdn'
    if has_any(qtext, [r'\bcatv\b', r'kabelov\w+ modem', r'230\s*v', r'\bplc\b', r'homeplug', r'elektrick\w+ rozvod']):
        return 'catv-plc'
    if has_any(qtext, [r'\b(a|v|s)?dsl\w*\b', r'\bdslam\b', r'\bsplitter\b']):
        return 'dsl'
    if has_any(qtext, [r'\bgsm\b', r'\bgprs\b', r'\bedge\b', r'\bgmsk\b', r'\b8-?psk\b', r'\bhscsd\b', r'\bmultislot\b', r'\bmulticlass\b', r'\bburst\w*\b', r'\bsacch\b', r'halfrate', r'fullrate', r'\bbts\b', r'\bbsc\b', r'\bsgsn\b', r'\bggsn\b', r'time slot', r'\bts0\b', r'\btdma\b', r'nulové bity', r'tréninkov', r'synchronizační sekven']):
        return 'gsm'
    if has_any(qtext, [r'směrov', r'routov', r'\bcidr\b', r'autonomn', r'doručován', r'peering', r'implicitní cest', r'výchozí brán', r'ip adres']):
        return 'routing'
    if has_any(qtext, [r'\btdm\b', r'\bfdm\b', r'\bcdm\b', r'\bfdd\b', r'\btdd\b', r'multiplex', r'\bfup\b', r'\bqos\b', r'agregac']):
        return 'multiplex'
    return 'routing'

def clean_option_text(s):
    # Remove bold wrappers, pencil icons, leading a./b. labels
    s = s.strip()
    note = ''
    # Extract trailing *(...)* or (AI: ...) notes
    m_note = re.search(r'\s*(\*\([^)]+\)\*|\(AI[^)]*\))\s*$', s)
    if m_note:
        note = m_note.group(1).strip('* ')
        s = s[:m_note.start()].strip()
    s = re.sub(r'^\*\*(.*)\*\*$', r'\1', s).strip()
    s = s.replace('✎', '').replace('\\*', '').strip()
    s = re.sub(r'^[a-zA-Z]\.\s+', '', s).strip()
    return s, note

def copy_image(rel_path):
    src = os.path.join(SRC_IMG_ROOT, rel_path)
    if not os.path.isfile(src):
        return None
    # Preserve subpath under images/ to avoid filename collisions
    sub = rel_path[len('images/'):] if rel_path.startswith('images/') else rel_path
    dst = os.path.join(OUT_IMG_DIR, sub)
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    if not os.path.exists(dst):
        shutil.copy2(src, dst)
    return 'images/' + sub

with open(SRC_MD) as f:
    text = f.read()

parts = re.split(r'\n(?=## )', text)
by_mod = {}
total = 0
img_count = 0

for p in parts:
    m = re.match(r'^## (.*)', p)
    if not m:
        continue
    sec_title = m.group(1).strip()
    if sec_title == 'Obsah':
        continue
    base_mod = next((mid for pref, mid in SECTION_MAP.items() if sec_title.startswith(pref)), None)
    qs = re.split(r'\n(?=### \d+\.)', p)
    for q in qs[1:]:
        qm = re.match(r'### (\d+)\.\s*(.*)', q)
        if not qm:
            continue
        num = int(qm.group(1))
        q_title = qm.group(2).strip()
        q_clean = re.split(r'\n---\n', q)[0].strip()
        mod_id = classify_ostatni(num, q_clean) if base_mod == 'ostatni' else base_mod

        lines = q_clean.splitlines()[1:]
        images = []
        options = []
        correct_idx = []
        notes = []
        extra_context = []

        for line in lines:
            ls = line.strip()
            if not ls:
                continue
            im = re.match(r'!\[.*?\]\(([^)]+)\)', ls)
            if im:
                copied = copy_image(im.group(1))
                if copied:
                    images.append(copied)
                    img_count += 1
                continue
            om = re.match(r'^-\s*\[([ xX])\]\s*(.+)$', ls)
            if om:
                is_corr = om.group(1).lower() == 'x'
                opt_txt, note = clean_option_text(om.group(2))
                if note:
                    notes.append(note)
                if is_corr:
                    correct_idx.append(len(options))
                options.append(opt_txt)
            else:
                extra_context.append(ls)

        if extra_context:
            q_title = q_title + '\n' + '\n'.join(extra_context)

        # Determine question type:
        # 1) Has distractors (unchecked options): single or multi
        # 2) Only 1 checked option & short (<= 24 chars, e.g. number/acronym/word): input
        # 3) Only checked options & longer or multiple items: selfcheck (recall & reveal!)
        has_distractors = len(options) > len(correct_idx)
        q_obj = {
            'id': f'q-{num}',
            'origNum': str(num),
            'subtopic': sec_title if not sec_title.startswith('Ostatní') else 'Doplňková ze zkoušky',
            'question': q_title,
        }
        if images:
            q_obj['images'] = images

        if has_distractors:
            q_obj['type'] = 'multi' if (len(correct_idx) > 1 or '(+)' in q_title) else 'single'
            q_obj['options'] = options
            q_obj['correct'] = correct_idx
            ans_summary = ', '.join(options[i] for i in correct_idx)
            q_obj['hint'] = f'Zaměř se na pojmy z výkladu a taháku v tomto modulu ({ "vyber více možností" if q_obj["type"] == "multi" else "jedna správná možnost" }).'
            q_obj['explanation'] = f'Správná odpověď: {ans_summary}.' + (f' Poznámka: {" ".join(notes)}' if notes else '')
        elif len(correct_idx) == 1 and len(options[0]) <= 24 and '+' not in options[0]:
            ans = options[0]
            q_obj['type'] = 'input'
            # Generate forgiving accepted variants
            acc = [ans]
            # Strip units or parentheticals for easier typing
            base_num = re.match(r'^([0-9]+(?:[.,][0-9]+)?)', ans)
            if base_num:
                acc.append(base_num.group(1))
                acc.append(base_num.group(1).replace(',', '.'))
            if '(' in ans:
                acc.append(ans.split('(')[0].strip())
            q_obj['accepted'] = list(dict.fromkeys(acc))
            q_obj['displayAnswer'] = ans
            q_obj['hint'] = 'Jde o krátkou přesnou odpověď (číslo, zkratku nebo 1–2 slova) – najdeš ji i v záložce Tahák.'
            q_obj['explanation'] = f'Správná odpověď je „{ans}“.' + (f' Poznámka: {" ".join(notes)}' if notes else '')
        else:
            q_obj['type'] = 'selfcheck'
            q_obj['answers'] = [options[i] for i in correct_idx] if correct_idx else options
            q_obj['hint'] = 'Zkus si odpověď nejdřív říct vlastními slovy z hlavy, pak ji porovnej s řešením.'
            q_obj['explanation'] = ('Poznámka: ' + ' '.join(notes)) if notes else 'Porovnej svou představu se vzorovým řešením výše a označ, zda jsi to věděl.'

        by_mod.setdefault(mod_id, []).append(q_obj)
        total += 1

exp_path = os.path.join(OUT_DIR, 'data', 'explanations.json')
if os.path.isfile(exp_path):
    with open(exp_path, encoding='utf-8') as ef:
        exp_map = json.load(ef)
    for qs_list in by_mod.values():
        for q_obj in qs_list:
            e = exp_map.get(q_obj['id'])
            if e:
                if e.get('hint'):
                    q_obj['hint'] = e['hint']
                if e.get('explanation'):
                    q_obj['explanation'] = e['explanation']

mcq_path = os.path.join(OUT_DIR, 'data', 'mcq_overrides.json')
if os.path.isfile(mcq_path):
    with open(mcq_path, encoding='utf-8') as mf:
        mcq_map = json.load(mf)
    for qs_list in by_mod.values():
        for q_obj in qs_list:
            ov = mcq_map.get(q_obj['id'])
            if ov:
                q_obj['type'] = ov['type']
                q_obj['options'] = ov['options']
                q_obj['correct'] = ov['correct']
                for old_k in ('accepted', 'displayAnswer', 'answers'):
                    q_obj.pop(old_k, None)

with open(OUT_JS, 'w', encoding='utf-8') as f:
    f.write('// Automaticky vygenerováno z testy/testy_komplet.md\n')
    f.write('window.STUDY_QUESTIONS_BY_MODULE = ')
    json.dump(by_mod, f, ensure_ascii=False, indent=2)
    f.write(';\n')

print(f'Generated {total} questions across {len(by_mod)} modules ({img_count} image refs copied).')
for k, v in sorted(by_mod.items()):
    print(f'  {k}: {len(v)}')

