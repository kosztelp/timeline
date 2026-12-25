/* Beépített paklik: évszám|esemény. Ne szerepeljen évszám az esemény szövegében. */
(function (root) {
  'use strict';
  const raw = {
    vilag: ['Világtörténelem', `
-490|A marathóni csatában az athéniak legyőzik a perzsákat
-44|Meggyilkolják Julius Caesart
79|A Vezúv kitörése elpusztítja Pompejit
313|A milánói ediktum szabaddá teszi a kereszténységet
476|Megfosztják trónjától az utolsó nyugatrómai császárt
800|Nagy Károlyt császárrá koronázzák Rómában
1066|A hastingsi csata: a normannok meghódítják Angliát
1099|A keresztesek elfoglalják Jeruzsálemet
1215|Földnélküli János kiadja a Magna Cartát
1347|A nagy pestisjárvány eléri Szicíliát
1431|Máglyán megégetik Jeanne d’Arcot
1453|Az oszmánok elfoglalják Konstantinápolyt
1492|Kolumbusz partra száll Amerikában
1517|Luther Márton közzéteszi 95 tételét
1522|Magellán expedíciójának egyetlen hajója hazaér a Föld megkerüléséből
1588|Vereséget szenved a spanyol Nagy Armada
1618|Kitör a harmincéves háború
1666|Nagy tűzvész pusztít Londonban
1683|Az oszmánok utoljára ostromolják Bécset
1755|Földrengés rombolja le Lisszabont
1776|Elfogadják az amerikai függetlenségi nyilatkozatot
1789|A párizsiak megostromolják a Bastille-t
1804|Napóleont császárrá koronázzák
1815|A waterlooi csata
1861|Kitör az amerikai polgárháború
1869|Megnyitják a Szuezi-csatornát
1871|Kikiáltják a Német Császárságot
1889|Megnyílik az Eiffel-torony
1912|Elsüllyed a Titanic
1914|Merénylet Ferenc Ferdinánd ellen Szarajevóban
1917|A bolsevikok átveszik a hatalmat Oroszországban
1929|Összeomlik a New York-i tőzsde
1939|Németország megtámadja Lengyelországot
1944|Partraszállás Normandiában
1945|Atombombát dobnak Hirosimára
1948|Kikiáltják Izrael Államot
1953|Hillary és Tendzing elsőként jut fel a Mount Everest csúcsára
1961|Felépítik a berlini falat
1963|Meggyilkolják John F. Kennedyt
1975|Saigon elestével véget ér a vietnámi háború
1986|Atomerőmű-baleset Csernobilban
1989|Leomlik a berlini fal
1990|Nelson Mandela kiszabadul a börtönből
1991|Felbomlik a Szovjetunió
1994|Megnyílik a Csatorna-alagút Anglia és Franciaország között
1997|Diana walesi hercegné halálos autóbalesete
2001|Terrortámadás a New York-i ikertornyok ellen
2002|Forgalomba kerülnek az euróbankjegyek és -érmék
2008|Barack Obamát megválasztják amerikai elnöknek
2010|Átadják a Burdzs Kalifát Dubajban
2011|Atomerőmű-baleset Fukusimában
2016|A britek népszavazáson a kilépésre szavaznak az EU-ból
2020|A WHO világjárvánnyá nyilvánítja a Covid–19-et
2022|Meghal II. Erzsébet brit királynő`],
    magyar: ['Magyar történelem', `
955|A magyarok veresége Augsburgnál, a Lech-mezei csatában
1222|II. András kiadja az Aranybullát
1241|A muhi csata a tatárok ellen
1301|III. András halálával kihal az Árpád-ház
1335|Királytalálkozó Visegrádon
1367|Megalapítják a pécsi egyetemet
1396|Luxemburgi Zsigmond veresége Nikápolynál
1456|Hunyadi János győzelme Nándorfehérvárnál
1458|Királlyá választják Hunyadi Mátyást
1473|Hess András kinyomtatja a Budai krónikát
1485|Mátyás király bevonul Bécsbe
1514|Dózsa György parasztháborúja
1526|A mohácsi csata
1541|A törökök elfoglalják Budát
1552|Dobó István megvédi az egri várat
1566|Zrínyi Miklós kirohanása Szigetvárnál
1590|Kinyomtatják a Vizsolyi Bibliát
1686|Visszafoglalják Budát a töröktől
1703|Kitör a Rákóczi-szabadságharc
1711|A szatmári béke
1802|Széchényi Ferenc megalapítja a nemzeti könyvtárat
1823|Kölcsey Ferenc megírja a Himnuszt
1825|Széchenyi István egyévi jövedelmét ajánlja fel a Tudós Társaságra
1844|A magyar lesz az államnyelv
1846|Elindul az első magyar gőzvasút Pest és Vác között
1848|Forradalom Pesten, elhangzik a Nemzeti dal
1849|A világosi fegyverletétel
1867|Az osztrák–magyar kiegyezés
1873|Pest, Buda és Óbuda egyesül
1896|A millennium évében megnyílik a budapesti földalatti
1918|Az őszirózsás forradalom
1920|Aláírják a trianoni békeszerződést
1927|Bevezetik a pengőt
1938|Eucharisztikus világkongresszus Budapesten
1946|Bevezetik a forintot
1956|Forradalom a szovjet uralom ellen
1958|Kivégzik Nagy Imrét
1968|Elindul az új gazdasági mechanizmus
1970|Megnyílik a budapesti 2-es metró első szakasza
1978|A Szent Korona hazatér az Egyesült Államokból
1988|Leváltják Kádár Jánost a pártfőtitkári posztról
1989|Nagy Imre újratemetése a Hősök terén
1990|Az első szabad országgyűlési választás a rendszerváltáskor
1991|Az utolsó szovjet katona is elhagyja Magyarországot
1999|Magyarország belép a NATO-ba
2002|Kertész Imre irodalmi Nobel-díjat kap
2004|Magyarország belép az Európai Unióba
2010|Vörösiszap-katasztrófa Ajka térségében
2014|Átadják a budapesti 4-es metrót
2023|Karikó Katalin orvosi Nobel-díjat kap`],
    tudomany: ['Tudomány és találmányok', `
1543|Megjelenik Kopernikusz műve a Nap körül keringő bolygókról
1610|Galilei felfedezi a Jupiter négy nagy holdját
1687|Megjelenik Newton Principiája
1769|James Watt szabadalmat kap továbbfejlesztett gőzgépére
1781|William Herschel felfedezi az Uránuszt
1783|Emberek szállnak fel először a Montgolfier testvérek hőlégballonján
1796|Edward Jenner beadja az első himlő elleni védőoltást
1846|Felfedezik a Neptunuszt
1859|Megjelenik Darwin könyve, A fajok eredete
1867|Alfred Nobel szabadalmaztatja a dinamitot
1869|Mengyelejev közzéteszi a periódusos rendszert
1876|Bell szabadalmaztatja a telefont
1879|Edison bemutatja szénszálas izzólámpáját
1886|Karl Benz szabadalmaztatja az automobilját
1895|Röntgen felfedezi a róla elnevezett sugárzást
1898|Marie és Pierre Curie felfedezi a rádiumot
1901|Kiosztják az első Nobel-díjakat
1903|A Wright fivérek első motoros repülése
1905|Einstein közzéteszi a speciális relativitáselméletet
1911|Amundsen elsőként éri el a Déli-sarkot
1928|Fleming felfedezi a penicillint
1930|Felfedezik a Plútót
1953|Watson és Crick leírja a DNS kettős spirálját
1957|Föld körüli pályára áll a Szputnyik–1
1961|Jurij Gagarin elsőként jut ki az űrbe
1967|Christiaan Barnard elvégzi az első emberi szívátültetést
1969|Ember lép a Holdra
1971|Piacra kerül az Intel első mikroprocesszora
1973|Először telefonálnak kézi mobiltelefonról
1974|Rubik Ernő megalkotja a bűvös kockát
1977|Elindul a Voyager–1 űrszonda
1978|Megszületik az első lombikbébi
1981|Megjelenik az IBM PC
1982|Megjelenik a Commodore 64
1989|Tim Berners-Lee javaslatot tesz a világháló megalkotására
1990|Pályára áll a Hubble űrtávcső
1996|Megszületik Dolly, a klónozott bárány
1997|A Deep Blue számítógép legyőzi Garri Kaszparovot
1998|Megalapítják a Google-t
2001|Elindul a Wikipédia
2003|Befejezettnek nyilvánítják a Humán Genom Projektet
2004|Elindul a Facebook
2005|Feltöltik az első videót a YouTube-ra
2006|A Plútót átsorolják a törpebolygók közé
2007|Megjelenik az első iPhone
2012|A CERN bejelenti a Higgs-bozon felfedezését
2015|A New Horizons elrepül a Plútó mellett
2016|Bejelentik a gravitációs hullámok első észlelését
2019|Közzéteszik az első képet egy fekete lyukról
2021|Elindul a James Webb űrtávcső
2022|Elérhetővé válik a ChatGPT`],
    kultura: ['Film, zene, játék', `
1895|A Lumière fivérek első nyilvános, fizetős vetítése Párizsban
1927|Bemutatják A dzsesszénekes című hangosfilmet
1928|Bemutatják a Willie gőzhajó című Mickey egér-rajzfilmet
1929|Először adják át az Oscar-díjat
1937|Bemutatják Disney Hófehérkéjét
1939|Bemutatják az Elfújta a szél című filmet
1942|Bemutatják a Casablancát
1954|Megjelenik A Gyűrűk Ura első kötete
1955|Megnyílik az első Disneyland
1956|Az első Eurovíziós Dalfesztivál
1960|Bemutatják Hitchcock Psychóját
1962|Az első James Bond-mozifilm, a Dr. No
1964|A Beatles először lép fel az Ed Sullivan Show-ban
1969|A woodstocki fesztivál
1972|Bemutatják A Keresztapát
1973|Megjelenik a Pink Floyd The Dark Side of the Moon albuma
1975|Megjelenik a Queen Bohemian Rhapsody című dala
1977|Mozikba kerül az első Star Wars-film
1980|Megjelenik a Pac-Man játékgép
1981|Elindul az MTV
1982|Megjelenik Michael Jackson Thriller albuma
1983|Bemutatják az István, a király rockoperát
1984|Mozikba kerül az első Terminátor
1985|A Live Aid koncertek Londonban és Philadelphiában
1989|A Nintendo piacra dobja a Game Boyt
1991|Megjelenik a Nirvana Nevermind albuma
1993|Mozikba kerül a Jurassic Park
1994|Elindul a Jóbarátok
1995|Bemutatják a Toy Storyt
1997|Megjelenik az első Harry Potter-könyv
1999|Mozikba kerül a Mátrix
2001|Mozikba kerül A Gyűrűk Ura-trilógia első része
2008|Mozikba kerül A Vasember
2009|Mozikba kerül az Avatar
2011|Elindul a Trónok harca sorozat
2012|Világsláger lesz a Gangnam Style
2013|Mozikba kerül a Jégvarázs
2016|A Saul fia Oscar-díjat kap
2020|Az Élősködők kapja a legjobb film Oscar-díját
2021|Megjelenik a Squid Game (Nyerd meg az életed)
2023|Mozikba kerül Greta Gerwig Barbie-ja`],
    sport: ['Sport', `
1896|Az első újkori nyári olimpia Athénban
1903|Az első Tour de France
1924|Az első téli olimpia Chamonix-ban
1930|Az első labdarúgó-világbajnokság Uruguayban
1936|Jesse Owens négy aranyérmet nyer Berlinben
1950|Az első Formula–1-es világbajnokság
1952|Magyarország 16 aranyérmet nyer a helsinki olimpián
1953|Az Aranycsapat 6:3-ra legyőzi Angliát a Wembleyben
1954|A magyar válogatott elveszíti a berni vb-döntőt
1960|Az első paralimpia Rómában
1966|Anglia megnyeri a hazai rendezésű futball-vb-t
1968|Dick Fosbury háttal ugorva nyer olimpiát magasugrásban
1970|Pelé megnyeri harmadik világbajnoki címét
1972|Mark Spitz hét aranyat nyer egyetlen olimpián
1974|Ali és Foreman mérkőzése Kinshasában
1976|Nadia Comăneci megkapja az olimpiák első tökéletes tízesét
1986|Az első Formula–1-es futam a Hungaroringen
1988|Egerszegi Krisztina megnyeri első olimpiai aranyát
1992|Az amerikai kosaras Dream Team olimpiát nyer
1994|Ayrton Senna halálos balesete Imolában
1996|Egerszegi Krisztina harmadszor is olimpiai bajnok 200 háton
1997|Mike Tyson beleharap Evander Holyfield fülébe
1998|Franciaország megnyeri első futball-vb-jét
2000|A magyar pólóválogatott aranyérmes a sydney-i olimpián
2003|Roger Federer először nyer Wimbledonban
2004|Görögország megnyeri a futball-Eb-t
2006|Zidane lefejeli Materazzit a vb-döntőben
2008|Michael Phelps nyolc aranyat nyer egyetlen olimpián
2009|Usain Bolt 9,58 másodperc alatt fut 100 métert
2010|Spanyolország megnyeri első futball-vb-jét
2012|Risztov Éva olimpiai bajnok 10 km-es nyíltvízi úszásban
2014|Németország 7:1-re legyőzi Brazíliát a vb-elődöntőben
2016|Hosszú Katinka három aranyat nyer a riói olimpián
2017|Vizes világbajnokság Budapesten
2018|A magyar férfi rövidpályás váltó olimpiai aranyat nyer
2019|Eliud Kipchoge két órán belül futja le a maratoni távot
2021|Milák Kristóf olimpiai bajnok 200 pillangón
2022|Messi világbajnok lesz Argentínával
2024|Párizs harmadszor rendez nyári olimpiát`],
    /* Dalok: az év az első megjelenés éve, a harmadik oszlop a Spotify-azonosító. */
    zene: ['Zene (Spotify)', `
1957|Elvis Presley: Jailhouse Rock|4gphxUgq0JSFv2BCLhNDiE
1961|Ben E. King: Stand By Me|3SdTKo2uVsxFblQjpScoHy
1967|Aretha Franklin: Respect|7s25THrKz86DM225dOYwnr
1969|Omega: Gyöngyhajú lány|6FY7ir6yRahEgQn0mEq73N
1970|Simon & Garfunkel: Bridge Over Troubled Water|6l8EbYRtQMgKOyc1gcDHF9
1971|Led Zeppelin: Stairway to Heaven|5CQ30WqJwcep0pYcV4AMNc
1973|Dolly Parton: Jolene|2SpEHTbUuebeLkgs9QB7Ue
1975|Queen: Bohemian Rhapsody|2JiDi0qAXsPwhPqA2qaKGt
1977|Fleetwood Mac: Dreams|0ofHAoxe9vBkTCp2UQIavz
1978|Gloria Gaynor: I Will Survive|29MVHxUqkpG2vGhMTokBGl
1979|Pink Floyd: Another Brick in the Wall, Pt. 2|4gMgiXfqyzZLMhsksGmbQV
1980|AC/DC: Back In Black|08mG3Y1vljYA6bvDt4Wqkj
1980|Hungária: Csókkirály|6BhnmtjXMMaMjU1ddqY4jJ
1981|Journey: Don’t Stop Believin’|77NNZQSqzLNqh2A9JhLRkg
1982|Survivor: Eye of the Tiger|2HHtWyy5CgaQbC7XSoOb0e
1982|Michael Jackson: Thriller|2LlQb7Uoj1kKyGhlkBf9aC
1983|Eurythmics: Sweet Dreams (Are Made of This)|1TfqLAPs4K3s2rJMoCokcS
1984|Wham!: Last Christmas|2FRnf9qhLbvw8fu4IBXx78
1985|Kate Bush: Running Up That Hill|1PtQJZVZIdWIYdARpZRDFO
1986|Europe: The Final Countdown|3MrRksHupTVEQ7YbA0FsZK
1987|Rick Astley: Never Gonna Give You Up|4PTG3Z6ehGkBFwjybzWkR8
1989|Madonna: Like a Prayer|2v7ywbUzCgcVohHaKUcacV
1992|Whitney Houston: I Will Always Love You|4eHbdreAnSOrDDsFfc4Fpm
1993|Haddaway: What Is Love|7JkZ2hQdDonRURJjlMuh8q
1994|Mariah Carey: All I Want for Christmas Is You|0bYg9bo50gSsH3LtXe2SQn
1995|Coolio: Gangsta’s Paradise|1DIXPcTDzTj8ZMHt3PDt8p
1997|Céline Dion: My Heart Will Go On|33LC84JgLvK2KuW43MfaNq
1998|Britney Spears: ...Baby One More Time|3MjUtNVVq3C8Fn0MP3zhXa
1999|Lou Bega: Mambo No. 5|6x4tKaOzfNJpEJHySoiJcs
2001|Kylie Minogue: Can’t Get You out of My Head|3E7ZwUMJFqpsDOJzEkBrQ7
2003|OutKast: Hey Ya!|2PpruBYCo4H7WOBJ7Q2EwM
2003|O-Zone: Dragostea din tei|52Zr0sinhWTCRrQhRRY4EP
2006|Shakira: Hips Don’t Lie|3d0WouFnFmr0K3kjeza3fF
2008|Coldplay: Viva La Vida|1mea3bSkSGXuIRvnydlB5b
2009|Kesha: TiK ToK|0HPD5WQqrq7wPWR7P7Dw1i
2010|Adele: Rolling in the Deep|1c8gk2PeTE04A1pIDH9YMk
2013|Pharrell Williams: Happy|60nZcImufyMA1MKQY3dcCH
2014|Mark Ronson és Bruno Mars: Uptown Funk|32OlwWuMpZ6b0aN2RZOeMS
2015|Adele: Hello|62PaSfnXSMyLshYJrlTuL3
2016|Justin Timberlake: Can’t Stop the Feeling!|1WkMMavIMc4JZ8cfMmxHkI
2017|Ed Sheeran: Shape of You|7qiZfU4dY1lWllzX7mPBI3
2019|Tones And I: Dance Monkey|2XU0oxnq2qxCpomAAuJY8K
2021|Adele: Easy On Me|0gplL1WMoJ6iYaPgMCL0gX
2022|Harry Styles: As It Was|4Dvkj6JhhA12EX05fT7y2e
2023|Miley Cyrus: Flowers|7DSAEUvxU8FajXtRloy8M0
2024|ROSÉ és Bruno Mars: APT.|5vNRhkKd0yEAg8suGBpjeY`],
  };
  const decks = Object.entries(raw).map(([id, [name, text]]) => ({
    id: 'b-' + id, name, builtin: true,
    cards: text.trim().split('\n').map((line, i) => {
      const [year, text, song] = line.split('|');
      return { id: `b-${id}-${i}`, year: Number(year), text, ...(song ? { song } : {}) };
    }),
  }));
  if (typeof module !== 'undefined' && module.exports) module.exports = decks;
  else (root.MV = root.MV || {}).builtinDecks = decks;
})(typeof window !== 'undefined' ? window : globalThis);
