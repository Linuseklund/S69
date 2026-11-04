# S69

En groovebox i webbläsaren och som Mac-app: acid-bas (TB-303), trummaskinerna 909, 808, LinnDrum och SP-1200, sampler med time stretch, monosynt (Minimoog), Korg M1, Juno-106, bandeko, effektplatta, kompressor, kanaleffekter, arrangemang och MIDI.

## Mappar

| Mapp | Innehåll |
| --- | --- |
| `src/` | Källkoden. `template.html` är appen, `acid-engine.html` och `drum909-engine.html` innehåller två av ljudmotorerna, och `build.py` sätter ihop allt. |
| `web/` | Färdig webbapp (PWA). Lägg upp mappen på Netlify eller annan webbhotell. `s69-artifact.html` är samma app som en enda fil. |
| `mac/` | Inställningarna för Mac-appen (Electron): `main.js`, `package.json` och `Info.plist`. |
| `docs/` | Manual och installationslapp för Mac-appen. |

## Bygga

```
python3 src/build.py
```

Skriptet läser `src/` och skriver `web/index.html` och `web/s69-artifact.html`. Höj `VERSION` i `web/sw.js` vid varje ny version så att installerade appar hämtar den.

## Webbappen på Netlify

Koppla repot i Netlify och välj `web` som publiceringsmapp (ingen byggkommando behövs). Varje push uppdaterar då appen automatiskt.

## Mac-appen

Mac-appen är Electron 33 (darwin-arm64) med filerna i `mac/` och webbappen i `Resources/app/web`. Den är ad hoc-signerad, så första gången behövs `xattr -cr /Applications/S69.app` (se `docs/`).
