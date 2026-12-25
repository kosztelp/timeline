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
    zenehu: ['Magyar zene (Spotify)', `1956|Hollós Ilona: Ahogy lesz, úgy lesz|7I5HpdSqavrJPWPaPIJzjz
1957|Vámosi János: Összecsendül két pohár|4cF0GXBYIRCst6jbrZxjyi
1957|Kovács Erzsi: Régi óra halkan jár|4VuZ6uKOb3O5QT3lMexKFc
1958|Záray Márta és Vámosi János: A mi utcánk|3h3RCdWzZPRP1GUJglFWEm
1959|Ajtay Andor: A vén budai hársfák|4nz69dFoDmmmDlwPx28XLM
1960|Sárosi Katalin: Különös éjszaka volt|7EoQ8cxH60Z6FNwDZl8AQZ
1966|Kovács Kati: Nem leszek a játékszered|2b7mGAb183lYhxv5SleDHx
1966|Toldy Mária: Más ez a szerelem|391CI4OH2GIMHThCOXhiBK
1966|Aradszky László: Isten véled, édes Piroskám|1NX6S1FvFZqL5TfFo3X9Px
1966|Zalatnay Sarolta: Hol jár az eszem|0b4SV6UdIJqacBl3czst89
1967|Zalatnay Sarolta: Nem várok holnapig|2FMm15ot7CLRZu5ylO8lyh
1968|Illés: Amikor én még kissrác voltam|7GCs5xihJxKROi6lkrzuB8
1968|Szécsi Pál: Csak egy tánc volt|3Dr3JRViaKf4N3GjXBNq8Z
1968|Koós János: Kislány a zongoránál|5Xa48yhk1hcR0FW3zIQ3IK
1968|Omega: Ha én szél lehetnék|1HpZBwMH9GfJnhujqoaUEX
1969|Omega: Gyöngyhajú lány|6FY7ir6yRahEgQn0mEq73N
1969|Omega: Petróleumlámpa|7eUtZ25p8RsvLTwWUNQ0fq
1969|Metro: Citromízű banán|1P0n2hSVWYeuM9h3RZU27a
1970|Szécsi Pál: Egy szál harangvirág|73wvh33jlUtJx4pYDSox9p
1971|Szécsi Pál: Gedeon bácsi|3fo0EqFFUIf8EIGSzRrlmu
1971|Koncz Zsuzsa: Valahol egy lány|4kDB3KcECpwoZtvQfF1A4S
1972|Locomotiv GT: Ringasd el magad|1sQCN2CFhC3P1RMDUvdVY7
1973|Koncz Zsuzsa: Ha én rózsa volnék|7HeWqBo6yOi1arDpQLlVJK
1973|Bergendy: Iskolatáska|7gzlIRBnb1g5Ay87fndIBQ
1974|Skorpió: Így szólt hozzám a dédapám|0h4wS2QeurBgZp9BZZIhAT
1974|Kovács Kati: Nálad lenni újra jó lenne|6pkUx3gdog0nZb1U9TZKao
1974|Apostol: Okosabban kéne élni|6Imyk74WUVXAqz3Npxhnol
1975|Kovács Kati: Találkozás egy régi szerelemmel|1coRWR3rwg9YcLgxvwG2tl
1975|Locomotiv GT: Neked írom a dalt|4Zm5sGxRN8zJlXU6IG1TGq
1977|Locomotiv GT: Mindenki másképp csinálja|06ReOUluBDbKY04c7pgquu
1977|Zorán: Apám hitte|2TfgETK9jTpRGGInodVwal
1977|Ihász Gábor: Múlnak a gyermekévek|3WwPMrRQhrRJxSVemZIckj
1978|Omega: Léna|2MRWb8k9bxopued9RQRBbv
1979|Neoton Família: Santa Maria|0uAFEO0AcVenh25RdedJXC
1979|Omega: Nyári éjek asszonya|7DognPlhEhuSdx3jl1PArL
1980|Hungária: Csókkirály|6BhnmtjXMMaMjU1ddqY4jJ
1980|Neoton Família: Don Quijote|1JnkT3BYoEjLdC9nyopB9d
1980|Edda Művek: Álmodtam egy világot|4bk0xO00sPzHrTutqfuTNx
1981|Edda Művek: A hűtlen|1J3jfOrEMSZsMkxferuetm
1981|Korál: Homok a szélben|7wq1mxvD7JyuOkC72Z8xPA
1981|Hungária: Limbó hintó|2O59MGwUln5WtwbxZRemlH
1981|Neoton Família: Kétszázhúsz felett|1aG67w6fN705h57kwNBpYA
1982|V’Moto-Rock: Jégszív|7CwyI66hD5HcKklrUiPHby
1982|Korál: Kölykök a hátsó udvarból|17mUGr3LE9okYfhECWPb6G
1983|Dolly Roll: Vakáció-ó-ó|6ANmVeCXiiA3r49Bp0d689
1983|Neoton Família: Holnap hajnalig|1nsgcKcRCG6bHRc5kAasRL
1983|Koncz Zsuzsa: A Kárpáthyék lánya|64wf29FnL14lHJbuAfsPoZ
1984|KFT: Afrika|53JTKtsBZPinFFpbIboVJd
1984|KFT: Bál az Operában|1YaB0cSB82Pw3n7FkORJ3s
1985|Neoton Família: Nyár van|12EdQcyJYXZbc5ouayUEDP
1986|KFT: Balatoni nyár|6eEAQNxtR7TntQ5oVGIuvG
1986|Első Emelet: Madame Pompadour|1BqVhKIAy7B7BkfMUoQpWF
1986|V’Moto-Rock: Fekszem az ágyon|6iZoHZSbqCwpWbGuAkIEjO
1988|Napoleon Boulevard: Júlia nem akar a földön járni|20QMISNKKTqmNf81pw0j8K
1989|Demjén Ferenc: Szerelemvonat|1OdCOUGAufSGjQ3lZEaUqm
1989|Bikini: Közeli helyeken|3cvmjd66APldtdkuvC8WZK
1990|Exotic: Trabant|75ov4SCjDkelqbFzX5WxLH
1990|Pa-dö-dő: Bye-bye Szása|6uen5ct4PIEjwVcKdKUSzb
1991|Republic: Szeretni valakit valamiért|3vka8VNvyf5TsHDGLWK0ot
1991|Republic: Repül a bálna|6klhokseoKR6XNy1JchFT9
1992|Rapülők: Áj lav jú|32wSVtP6WOkzTAFjcxUUem
1993|Demjén Ferenc: Hogyan tudnék élni nélküled|7GhbeT1JkJFu3ApPr2jMNw
1994|Republic: A 67-es út|5vg3KuGF3wB19PCOzDBYGS
1994|Charlie: Jég dupla whiskyvel|5Sw79X3JkQfk08nWHXi8kl
1995|Republic: Szállj el, kismadár|3m3dleuZ3G0emS6PSU9nUN
1995|Animal Cannibals: Takarítónő|0WwTHzime2AQKG4xVxyRr2
1995|Soho Party: Szállj!|2NXfM4JCmcnHxSWaNYWT1H
1996|UFO: Szerelemdoktor|1CvSysE7ItK4wliPiNkgC6
1996|Hip Hop Boyz: A hegyekbe fönn|1FnUlbvUeibQVGX72D1KAL
1996|Zámbó Jimmy: Bukott diák|2M6HDamMjTYxI87CqinCwo
1997|TNT: Titkos üzenet|2OEzZM21aP4lLbYHVG1GSD
1998|Kispál és a Borz: Ha az életben|5Ha8KwyuBamBj2GsHxo40g
1999|Bon-Bon: Sexepilem|3bsBzkNxiJ0bj6z3kDKqPh
1999|Sub Bass Monster: 4 ütem|4Pda802Agrj0uTuY4xjy0y
1999|Tankcsapda: Mennyország Tourist|1Hmqe1oW9VVr5TKCoA5Hyl
2000|Crystal: Két utazó|4MOEAQrJsatKemR3pZmswI
2000|Heaven Street Seven: Hol van az a krézi srác|6mbZWLA3r3tTsBQOFbWEM4
2001|Emil.RuleZ!: Zazie az ágyban|6ubGBBu3vlM9hxo5tqI8hP
2002|Bëlga: Nemzeti hip-hop|4FkNeTDEeknlyLKWjWoRKd
2002|Zanzibar: Szerelemről szó sem volt|4EFhdXR6JLs3lTxew96iga
2002|Bon-Bon: Valami Amerika|4s5cN0ReRQBJCCzz6Qy18Y
2003|Groovehouse: Ha újra látom|5M2Ndfsvd86TSEssbi5seX
2003|Nox: Százszor ölelj még|6tHznUs6vQzX9mk393YNoK
2005|Quimby: Autó egy szerpentinen|3MP5QElX09HxrdujiIlncO
2006|Magna Cum Laude: Vidéki sanzon|3v4JvGnZPchQbS9s8dVjV2
2007|Magna Cum Laude: Színezd újra|0TQYjiLO1hi8DQ54X6snAM
2007|Péterfy Bori & Love Band: Hajolj bele a hajamba|0KtSXcV5S5Gey5nygKhv8d
2007|Ismerős Arcok: Nélküled|0GlDisMmaHlE24GdZzxgif
2009|Quimby: Ajjajjaj|1BpdVThIso70nOlQVZYsFr
2009|Magna Cum Laude: Pálinkadal|0RKDOi8hXJp2vxQMQ7GCTZ
2010|Vad Fruttik: Lehetek én is|2wK7ve4yV3RXVRU2Md8VrB
2010|Varga Viktor: Lehet zöld az ég|2P175244A88zIb4H3tBaDz
2011|Wolf Kati: Szerelem, miért múlsz?|6t061scWTldMlLRj9zSIN9
2012|Majka, Curtis és BLR: Belehalok|25LNXas6xYlijd3qTWCNJn
2012|Radics Gigi: Vadonatúj érzés|7aLIPSh0zpsGIIGOTnTQKw
2013|ByeAlex: Kedvesem|5eIF1W9J3QQTAMghlTOnoa
2013|Punnany Massif: Szabadon (Na-na-na)|2FGox1RBNYFQErdcS0DkcT
2014|Wellhello: Rakpart|7lN5pxJTTELBhPhINLHyuh
2014|Halott Pénz: Valami van a levegőben|7xOUR4tRfNXMBcSgesqROh
2015|Wellhello és Halott Pénz: Emlékszem, Sopronban|43XsnT2iaUxlfE90ZEE7ip
2015|Majka és Pápai Joci: Mikor a test örexik|3KwRHlM7TwFRkpbHA3hK0v
2015|Halott Pénz: Darabokra törted a szívem|6OrEcJ6PZCeaRaDeJYBz6q
2015|Margaret Island: Eső|4Fk5P7R1G7vJrnWPx74CHl
2017|Pápai Joci: Origo|26UkzMXeDm3lCTDtQKSJBE
2017|Majka: Mindenki táncol|75JtuuAnLKjLu8FyEMIzRe
2018|Follow The Flow: Nem tudja senki|1YO5hgAhxTRErZKKWyrMnu
2018|Majka, Curtis és Király Viktor: Füttyös|6bsERSsjVL4Cpt0e2t77Vx
2019|Bagossy Brothers Company: Olyan Ő|0GsltzHgCGCiQvskZggDDj
2019|Manuel: Messziről jöttem|4pM0ZrNCyFwXrQ8nPfb6v1
2020|Halott Pénz és Rúzsa Magdi: Szeretni, akit nem lehet|0KJzVf3tWWXAYn8U9iUqqt
2021|Azahriah és DESH: Mind1|0urTgP4nVlcZuiMVAUepCQ
2022|VALMAR és Szikora Róbert: Úristen|2ECeeSi1ImwowkGOdAVI6w
2022|Azahriah és DESH: tevagyazalány|4Gt7gx37qpPjqIXue81PdB
2023|Follow The Flow: Szélcsend|5kRKviUY95Ra2asUeqsGBX
2024|Molnár Tamás és Majka: Visszapillantó|0rCRD8QR5nBcqL00b7GNKN
2024|DESH, Young Fly és Azahriah: Pannonia|5v1qS9RS2g42zeXHevEdYn
2025|DESH és Young Fly: Ohmamma|2oKmNG8j56GqcX4XxyYcax
2025|Dzsúdló: Sötét|68SnGU5Oa3SEV7y8w1L9bk
2026|Nagy Bogi és DESH: Jól leszek újra|3g5hOdWycmk8C49MXdfAGo
2026|DESH és Young Fly: Kiskece|0nbfu1zUY9CrSOIA5UNjOe`],
    zenekulf: ['Külföldi zene (Spotify)', `1950|Nat King Cole: Mona Lisa|3k5ycyXX5qsCjLd7R2vphp
1951|Nat King Cole: Unforgettable|648TTtYB0bH0P8Hfy0FmkL
1952|Gene Kelly: Singin’ in the Rain|5U3MkUWTpzj37A33GboDtv
1953|Dean Martin: That’s Amore|3x6wVKXfCm85Pw7gYo0rqq
1954|Bill Haley & His Comets: Rock Around The Clock|1uRKT2LRANv4baowBWHfDS
1955|Little Richard: Tutti Frutti|3Os0VNtvEnRFlXSK5dvOFu
1956|Elvis Presley: Hound Dog|64Ny7djQ6rNJspquof2KoX
1956|Harry Belafonte: Banana Boat (Day-O)|4fHDlIntTsRGSyTg5UYZYC
1957|Elvis Presley: Jailhouse Rock|4gphxUgq0JSFv2BCLhNDiE
1957|Paul Anka: Diana|2k6qpHJsrKCCyvsHv2cPqR
1958|Chuck Berry: Johnny B. Goode|2QfiRTz5Yc8DdShCxG1tB2
1958|Ritchie Valens: La Bamba|6nMzaWZFYKXo2O6OqbfBnO
1959|Bobby Darin: Dream Lover|1KLpjQFgubHI3GkAICCNH3
1960|Elvis Presley: It’s Now or Never|6yP3V5FXNNJU8Z441vxhCV
1960|Chubby Checker: The Twist|6PBk21NGMIb2dKhp5nH8BJ
1961|Ben E. King: Stand By Me|3SdTKo2uVsxFblQjpScoHy
1961|Ray Charles: Hit the Road Jack|49fzPkBb3aOUWYRKaTWVhm
1962|The Contours: Do You Love Me|41FRsZNXpsBkJ46BxyC20m
1963|The Beatles: I Want To Hold Your Hand|5Qe7NHxeLAn8KoLTNLSdwe
1963|Johnny Cash: Ring of Fire|5rDkA2TFOImbiVenmnE9r4
1964|Roy Orbison: Oh, Pretty Woman|48i055G1OT5KxGGftwFxWy
1965|The Beatles: Yesterday|3BQHpFgAp4l80e1XslIjNI
1965|The Rolling Stones: (I Can’t Get No) Satisfaction|2PzU4IB8Dr6mxV3lHuaG34
1966|Frank Sinatra: Strangers In The Night|74VR3AkGPhbYXnxcOYa16x
1967|Aretha Franklin: Respect|7s25THrKz86DM225dOYwnr
1967|Louis Armstrong: What A Wonderful World|1qCQTy0fTXerET4x8VHyr9
1968|The Beatles: Hey Jude|3m7V717IKZqZLW5qUIOxdD
1969|Creedence Clearwater Revival: Bad Moon Rising|20OFwXhEXf12DzwXmaV7fj
1969|Frank Sinatra: My Way|3spdoTYpuCpmq19tuD0bOe
1970|Simon & Garfunkel: Bridge Over Troubled Water|6l8EbYRtQMgKOyc1gcDHF9
1971|John Lennon: Imagine|7pKfPomDEeI4TPT6EOYjn9
1971|Led Zeppelin: Stairway to Heaven|5CQ30WqJwcep0pYcV4AMNc
1972|Deep Purple: Smoke On The Water|5MMnwYs0hIxkENRsbkWJ2G
1973|Dolly Parton: Jolene|2SpEHTbUuebeLkgs9QB7Ue
1974|ABBA: Waterloo|6byrsh3Ezc2GMOkSEeRlUW
1975|Queen: Bohemian Rhapsody|2JiDi0qAXsPwhPqA2qaKGt
1976|ABBA: Dancing Queen|0GjEhVFGZW8afUYGChu3Rr
1976|Eagles: Hotel California|40riOy7x9W7GXjyGp4pjAv
1977|Bee Gees: Stayin’ Alive|5ubvP9oKmxLUVq506fgLhk
1977|Fleetwood Mac: Dreams|0ofHAoxe9vBkTCp2UQIavz
1978|Gloria Gaynor: I Will Survive|29MVHxUqkpG2vGhMTokBGl
1979|Pink Floyd: Another Brick in the Wall|4gMgiXfqyzZLMhsksGmbQV
1979|AC/DC: Highway to Hell|2zYzyRzz6pRmhPzyfMEC8s
1980|AC/DC: Back In Black|08mG3Y1vljYA6bvDt4Wqkj
1980|Queen: Another One Bites The Dust|57JVGBtBLCfHw2muk5416J
1981|Journey: Don’t Stop Believin’|77NNZQSqzLNqh2A9JhLRkg
1982|Survivor: Eye of the Tiger|2HHtWyy5CgaQbC7XSoOb0e
1982|Toto: Africa|2374M0fQpWi3dLnB54qaLX
1982|Michael Jackson: Thriller|2LlQb7Uoj1kKyGhlkBf9aC
1983|Eurythmics: Sweet Dreams (Are Made of This)|1TfqLAPs4K3s2rJMoCokcS
1983|The Police: Every Breath You Take|1JSTJqkT5qHq8MDJnJbRE1
1984|Wham!: Last Christmas|2FRnf9qhLbvw8fu4IBXx78
1984|Queen: Radio Ga Ga|1nQRg9q9uwALGzouOX5OyQ
1984|Tina Turner: What’s Love Got to Do with It|4kOfxxnW1ukZdsNbCKY9br
1985|Modern Talking: Cheri, Cheri Lady|2aEuA8PSqLa17Y4hKPj5rr
1985|Kate Bush: Running Up That Hill|1PtQJZVZIdWIYdARpZRDFO
1986|Europe: The Final Countdown|3MrRksHupTVEQ7YbA0FsZK
1986|Bon Jovi: Livin’ On A Prayer|2tyW1uBUnYMKAFEfKDKi9B
1987|Rick Astley: Never Gonna Give You Up|4PTG3Z6ehGkBFwjybzWkR8
1987|Guns N’ Roses: Sweet Child O’ Mine|7o2CTH4ctstm8TNelqjb51
1988|Bobby McFerrin: Don’t Worry Be Happy|5YbgcwHjQhdT1BYQ4rxWlD
1989|Madonna: Like a Prayer|2v7ywbUzCgcVohHaKUcacV
1989|Kaoma: Lambada|19YOhpwfee8BFeXpH9SIKT
1990|Scorpions: Wind Of Change|3ovjw5HZZv43SxTwApooCM
1990|MC Hammer: U Can’t Touch This|1B75hgRqe7A4fwee3g3Wmu
1991|Nirvana: Smells Like Teen Spirit|4CeeEOM32jQcH3eN9Q2dGj
1991|R.E.M.: Losing My Religion|31AOj9sFz2gM0O3hMARRBx
1992|Whitney Houston: I Will Always Love You|4eHbdreAnSOrDDsFfc4Fpm
1993|Haddaway: What Is Love|7JkZ2hQdDonRURJjlMuh8q
1994|Mariah Carey: All I Want for Christmas Is You|0bYg9bo50gSsH3LtXe2SQn
1995|Coolio: Gangsta’s Paradise|1DIXPcTDzTj8ZMHt3PDt8p
1996|Spice Girls: Wannabe|1Je1IMUlBXcx1Fz0WE7oPT
1997|Aqua: Barbie Girl|5ZrDlcxIDZyjOzHdYW1ydr
1997|Céline Dion: My Heart Will Go On|33LC84JgLvK2KuW43MfaNq
1998|Britney Spears: …Baby One More Time|3MjUtNVVq3C8Fn0MP3zhXa
1998|Cher: Believe|2goLsvvODILDzeeiT4dAoR
1999|Lou Bega: Mambo No. 5|6x4tKaOzfNJpEJHySoiJcs
1999|Backstreet Boys: I Want It That Way|47BBI51FKFwOMlIiX6m8ya
2000|Bon Jovi: It’s My Life|0v1XpBHnsbkCn7iJ9Ucr1l
2001|Kylie Minogue: Can’t Get You out of My Head|3E7ZwUMJFqpsDOJzEkBrQ7
2002|Las Ketchup: The Ketchup Song (Aserejé)|6NG2IIXZfC5Notpz0GIODU
2002|Eminem: Lose Yourself|1v7L65Lzy0j0vdpRjJewt1
2003|OutKast: Hey Ya!|2PpruBYCo4H7WOBJ7Q2EwM
2003|O-Zone: Dragostea din tei|52Zr0sinhWTCRrQhRRY4EP
2004|Usher: Yeah!|5rb9QrpfcKFHM1EUbSIurX
2005|Madonna: Hung Up|3850dYVgOFIXJh5U4BFEWH
2005|James Blunt: You’re Beautiful|0vg4WnUWvze6pBOJDTq99k
2006|Shakira: Hips Don’t Lie|3d0WouFnFmr0K3kjeza3fF
2007|Rihanna: Umbrella|49FYlytm3dAAraYgpoJZux
2008|Coldplay: Viva La Vida|1mea3bSkSGXuIRvnydlB5b
2008|Lady Gaga: Poker Face|1QV6tiMFM6fSOKOGLMHYYg
2009|Kesha: TiK ToK|0HPD5WQqrq7wPWR7P7Dw1i
2009|Lady Gaga: Bad Romance|0SiywuOBRcynK0uKGWdCnn
2010|Adele: Rolling in the Deep|1c8gk2PeTE04A1pIDH9YMk
2010|Shakira: Waka Waka (This Time for Africa)|6bNB5gxFX6Q87DbQWb8OWZ
2011|Gotye: Somebody That I Used To Know|4wCmqSrbyCgxEXROQE6vtV
2012|PSY: Gangnam Style|03UrZgTINDqvnUMbbIMhql
2013|Avicii: Wake Me Up|0nrRP2bk19rLc0orkWPQk2
2013|Pharrell Williams: Happy|60nZcImufyMA1MKQY3dcCH
2014|Mark Ronson és Bruno Mars: Uptown Funk|32OlwWuMpZ6b0aN2RZOeMS
2015|Adele: Hello|62PaSfnXSMyLshYJrlTuL3
2016|Justin Timberlake: Can’t Stop the Feeling!|1WkMMavIMc4JZ8cfMmxHkI
2017|Luis Fonsi és Daddy Yankee: Despacito|6habFhsOp2NvshLv26DqMb
2017|Ed Sheeran: Shape of You|7qiZfU4dY1lWllzX7mPBI3
2018|Calvin Harris és Dua Lipa: One Kiss|7ef4DlsgrMEH11cDZd32M6
2019|The Weeknd: Blinding Lights|6qYkmqFsXbj8CQjAdbYz07
2019|Tones And I: Dance Monkey|2XU0oxnq2qxCpomAAuJY8K
2020|Dua Lipa: Levitating|5uu0D02efCoFMQiLYFT32e
2021|Ed Sheeran: Bad Habits|3rmo8F54jFF8OgYsqTxm5d
2021|Adele: Easy On Me|0gplL1WMoJ6iYaPgMCL0gX
2022|Harry Styles: As It Was|4Dvkj6JhhA12EX05fT7y2e
2023|Miley Cyrus: Flowers|7DSAEUvxU8FajXtRloy8M0
2024|Lady Gaga és Bruno Mars: Die with a Smile|2plbrEY59IikOBgBGLjaoe
2024|ROSÉ és Bruno Mars: APT.|5vNRhkKd0yEAg8suGBpjeY
2024|Billie Eilish: Birds of a Feather|6dOtVTDdiauQNBQEDOtlAB
2025|Alex Warren: Ordinary|6qqrTXSdwiJaq8SO0X2lSe
2025|Taylor Swift: The Fate of Ophelia|53iuhJlwXhSER5J2IYYv1W
2026|BTS: Swim|68lbSrXDORS51pmyjZv712
2026|DARA: Bangaranga|6SvlfrQYzUsW5UQUpUpy26
2026|Ariana Grande: Hate That I Made You Love Me|20jbSiX29FDX4oQxBXyUEi`],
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
