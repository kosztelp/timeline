# Mikor volt?

Idővonalas társasjáték a böngészőben: aki soron van, a helyére húzza az eseményt a saját idővonalán.

- **Egy eszközön:** körbeadva, telefon nélkül. Az `index.html` megnyitásával internet nélkül is megy.
- **Szobakóddal:** mindenki a saját telefonján vagy gépén. A két mód keverhető: a szobához telefon nélküli játékos is adható.
- **Csapatos mód:** a csapatok játék közben írják a kártyákat, és mindenki csak a többiekét kapja. Nem kell előkészület, körönként újakkal folytatható.
- **Kész paklik:** világtörténelem, magyar történelem, tudomány, kultúra, sport.
- **Dalok:** a „Magyar zene” és a „Külföldi zene” pakli 120–120 dalának kártyáján QR-kód és lejátszógomb van, a cím a felfedésig rejtve marad. Saját dal Spotify-linkkel adható hozzá. A hanghoz Spotify és internet kell.
- **Évszámtipp:** indításkor beállítható, hány évet lehet tévedni (a pontos évtől a ±10 évig).
- **Pakliszerkesztő:** saját események képpel, tömeges beillesztés, mentés fájlba és betöltés fájlból.

A saját paklik abban a böngészőben maradnak meg, ahol készültek. Másik gépre a „Letöltés” gombbal vihetők át.

## Közzététel

Statikus oldal, nem kell hozzá szerver vagy fordítás. GitHub Pages: Settings → Pages → Deploy from a branch → `main`, `/ (root)`.

Az online szobát a gazda böngészője vezeti, ezért annak végig nyitva kell maradnia. A kapcsolatot a nyilvános PeerJS-kiszolgáló hozza össze; szigorú tűzfal mögül előfordulhat, hogy nem sikerül.

## Fejlesztés

| Fájl | Feladata |
| --- | --- |
| `js/engine.js` | játékszabályok |
| `js/decks.js` | beépített paklik |
| `js/store.js` | mentés, importálás |
| `js/net.js` | online szoba |
| `js/app.js` | képernyők, húzás |

Tesztek: `node --test`

Külső részek: PeerJS (MIT), qrcode-generator (MIT), Alfa Slab One és Alegreya Sans betűtípus (OFL).
