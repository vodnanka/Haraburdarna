# Atlas Ameriky — Povrch a pobřeží (7. ročník ZŠ)

Interaktivní výuková webová aplikace pro žáky 7. ročníku ZŠ. Funguje 100% lokálně v prohlížeči bez externích API a klíčů.

## Obsah
- **Slepá klikací mapa**: 20 pojmů povrchu a pobřeží Severní a Jižní Ameriky, režimy *Učení* a *Test*, filtry kategorií, vlastní sketchnote SVG ilustrace i přepnutí na pohled z krajiny.
- **Výukový hub (od západu k východu)**: 5 interaktivních kapitol s důrazem na Západní Kordillery, simulaci zlomu San Andreas a Guyanskou vysočinu se stolovými horami *tepui*.
- **Tisk výsledků (`@media print`)**: Přehledný protokol A4 pro tisk nebo uložení do PDF.

## Lokální spuštění
```bash
npm install
npm run dev      # vývojový server na portu 3000
npm run lint     # kontrola TypeScriptu
npm run build    # produkční build do složky dist/
```

## Automatický build, Release a GitHub Pages

Projekt obsahuje workflow `.github/workflows/deploy.yml`, které se automaticky spustí při každém pushi do větve `main` (nebo ručně přes záložku **Actions**):
1. Zkontroluje TypeScript (`npm run lint`) a sestaví statickou verzi (`npm run build` s `base: "./"`).
2. Vytvoří nový **GitHub Release** (`v1.0.<číslo_běhu>`) a přiloží k němu `atlas-ameriky-dist.zip`.
3. Nasadí aplikaci na **GitHub Pages**.

### Jednorázové nastavení v repozitáři na GitHubu
1. Otevři **Settings → Pages** a u položky **Build and deployment → Source** vyber **GitHub Actions**.
2. Otevři **Settings → Actions → General** a u **Workflow permissions** ověř volbu **Read and write permissions**.
3. Po dalším pushi do `main` se web automaticky objeví na adrese `https://<uživatel>.github.io/<repozitář>/` a nová verze v záložce **Releases**.
