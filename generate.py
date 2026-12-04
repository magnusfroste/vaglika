#!/usr/bin/env python3
"""generate.py — samlar varje mening appen säger till stemmer.json (för mp3.py).
Meningslistan byggs ur public/data.js med appens EGNA funktioner (mening/felMening),
så att de ihopsatta meningarna matchar exakt vad appen säger.
Kör: python3 generate.py && python3 mp3.py
"""
import json
import os
import subprocess

HERE = os.path.dirname(os.path.abspath(__file__))

data = json.loads(subprocess.check_output(
    ["node", "-e",
     "global.window={};require('./public/data.js');"
     "const B=window.BAL;"
     "const tasks=[];"
     "[1,2,3].forEach(n=>B.NIVA[n].forEach(u=>{"
     "  tasks.push({m:B.mening(u), fel:u.alt.filter(v=>v!==u.svar).map(v=>B.felMening(u,v))});"
     "}));"
     "console.log(JSON.stringify({FRAGA:B.FRAGA,INTRO:B.INTRO,SLUT:B.SLUT,NIVAKLAR:B.NIVAKLAR,FEL1:B.FEL1,HINT:B.HINT,tasks}));"],
    cwd=HERE).decode("utf-8"))

lines = list(data["INTRO"]) + list(data["NIVAKLAR"]) + [data["FRAGA"], data["FEL1"], data["HINT"], data["SLUT"]]
for t in data["tasks"]:
    lines.append(t["m"])
    lines.extend(t["fel"])

seen, unika = set(), []
for s in lines:
    if s not in seen:
        seen.add(s)
        unika.append(s)

with open(os.path.join(HERE, "stemmer.json"), "w", encoding="utf-8") as f:
    json.dump(unika, f, ensure_ascii=False, indent=1)
print(f"{len(unika)} meningar -> stemmer.json")
