# Case research tool

Type a case name, get one folder with:
- court filings + PDFs (CourtListener)
- DOJ press releases
- stock b-roll clips (Pexels, Pixabay)
- search links for MuckRock, FBI Vault, YouTube official releases, news
- a `facts-sheet.md` template to fill in for your script

## 1. One-time setup (about 10 minutes)

**Install Python 3.8+** (no other packages needed)
- Windows: https://www.python.org/downloads/ — tick **"Add Python to PATH"** during install.
- Mac: usually already installed; check with `python3 --version` in Terminal.

**Get the free API keys**
| Key | Where | Needed for |
|---|---|---|
| CourtListener token | Sign up at courtlistener.com → your profile → **API** / Developer tools | Court records |
| Pexels key | pexels.com/api → "Get started" | Stock videos |
| Pixabay key | pixabay.com/api/docs/ (key shown after logging in) | Stock videos |

DOJ, MuckRock, FBI Vault and YouTube links need no key.

**Add your keys:** copy `config.example.json` to `config.json` (same folder) and paste the keys in.
Keep `config.json` private: it is ignored by git.

## 2. Run it

Open a terminal in this folder, then:

```
python case_research.py "Sherri Papini"
```

On Mac use `python3` instead of `python`.

More options:

```
python case_research.py "Chris Watts" --broll "police lights night" "interrogation room" "courtroom"
python case_research.py "Sherri Papini" --download-pdfs 5 --download-broll 5
```

| Option | What it does |
|---|---|
| `--broll "search 1" "search 2"` | Your own stock-footage searches |
| `--download-pdfs N` | Download up to N court PDFs |
| `--download-broll N` | Download up to N stock clips (HD) |
| `--court-results N` | Max court results (default 10) |

Results go to `research/<case-name>/`. Open its `README.md` first.

## 3. What it can't do (do these by hand)

- **Police/sheriff footage:** use the YouTube and MuckRock links in the README; download only the agency's own release.
- **State court cases:** most murder trials are in state courts, which CourtListener mostly doesn't cover. Check the county court / DA website.
- **Facts:** the tool collects sources; it does not check them. Fill `facts-sheet.md` from the actual documents.

## Notes

- DOJ search matches press-release **titles**, so it finds federal cases (like Papini) but usually not state cases.
- Pexels and Pixabay clips are free to use; crediting the author (listed in the README) is appreciated.
- If a site changes its API, that section will show an error in the README while the rest still works.
