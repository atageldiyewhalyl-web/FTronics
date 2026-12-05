const standardProtocols = 'HTTP(S) / RTSP / FTP / SMTP / DHCP / NTP / RTP / RTMP / P2P / IPv4 / IPv6 / NFS'

function makeProduct(p) {
  const main = `/${p.slug}-main.webp`
  const hero = `/${p.slug}-hero.webp`
  const feature = `/${p.slug}-feature.webp`
  const cardImages = [main, feature, hero]

  return {
    ...p,
    metaTitle: p.metaTitle || `FTronics ${p.name}: ${p.promise}`,
    images: { hero, core: main, feature, weather: feature, product: main },
    alts: {
      hero: `FTronics ${p.name} in einer professionellen Installation`,
      core: `FTronics ${p.name} Produktansicht`,
      feature: `${p.name} im vorgesehenen Einsatzbereich`,
      weather: `${p.name} in einer professionellen Betriebsumgebung`,
      product: `FTronics ${p.name} Produktansicht`,
    },
    proofs: p.highlights.map((item, index) => ({
      kind: index === 0 || index === 3 ? 'dark' : 'photo',
      tall: index === 0,
      wide: index === 3,
      /* A per-tile override so a product whose proofs have actually been shot
         can supply them, while every tile it has not shot yet keeps the
         derived default. Absent — which it is for ten of the eleven — nothing
         about the generated proofs changes. */
      img: p.proofImgs?.[index] ?? (index < 3 ? (index === 1 ? main : feature) : undefined),
      /* Crop anchor for that tile. A tall tile is far taller than the 16:9
         scenes these are, so cover throws most of the width away and a centred
         default can drop the camera out of frame entirely. */
      pos: p.proofPos?.[index],
      alt: '', h: item[0], p: item[1],
    })),
    intelligence: {
      ...p.intelligence,
      cards: p.intelligence.cards.map((item, index) => ({
        h: item[0], p: item[1],
        /* Same override shape as proofImgs. The detection cards are camera-POV
           scenes with no camera in frame, so one shot for a given claim serves
           any product making that claim — what has to match is the claim and
           the grade, not the housing. Where a card is overridden the alt comes
           with it, since the derived one describes the product rather than
           what is actually visible. */
        img: p.cardImgs?.[index] ?? cardImages[index],
        alt: p.cardAlts?.[index] ?? `${p.name}: ${item[0]}`,
      })),
    },
  }
}

const cameraNotes = [
  '* Analyse-, Licht- und IR-Reichweiten sind Richtwerte und hängen von Montagehöhe, Motivgröße, Blickwinkel, Reflexion und Umgebungslicht ab.',
  '* Maßgeblich für Projektierung und Inbetriebnahme ist das offizielle Datenblatt.',
]

const recorderNotes = [
  '* Speicherdauer hängt von Kameraanzahl, Auflösung, Bildrate, Kompression, Ereignisprofil und Festplattenbestückung ab.',
  '* Festplatten sind projektabhängig zu dimensionieren und nicht automatisch im Lieferumfang enthalten.',
]

export const extendedProductPageData = {
  'ft-8c-pro': makeProduct({
    slug: 'ft-8c-pro', coreGround: '#fff', name: 'FT-8C Pro', category: 'Turret IP-Kamera',
    /* Tiles 1–3 are shot for their own claims. Tile 0 keeps the derived
       feature photo until a proof for it exists. */
    proofImgs: [undefined, '/ft-8c-pro-proof-core.webp', '/ft-8c-pro-proof-analysis.webp', '/ft-8c-pro-proof-integration.webp'],
    /* Borrowed: the FC-6Z Mini lobby suits retail and entrances, and FB-8B's
       zones card carries the identical claim. The middle one is shot for this
       page: no existing image marks a person and a vehicle at once, which is
       exactly what "Personen und Fahrzeuge" claims. */
    cardImgs: ['/fc-6z-mini-feature-face.webp', '/ft-8c-pro-feature-classification.webp', '/fb-8b-feature-motion.webp'],
    cardAlts: [
      'Kameraansicht von oben: eine Person betritt eine verglaste Eingangshalle, ihr Gesicht ist mit einem roten Erkennungsrahmen markiert',
      'Kameraansicht auf einen Ladenvorplatz in der Dämmerung: eine Person und ein fahrendes Auto sind je rot umrahmt, die geparkten Fahrzeuge bleiben unmarkiert',
      'Kameraansicht von oben: zwei rot markierte Bewegungszonen auf dem Boden vor einem Rolltor',
    ],
    metaTitle: 'FTronics FT-8C Pro: 4K Turret-Kamera mit 24/7 Farbbild',
    metaDescription: 'FTronics FT-8C Pro mit 8 MP Sony IMX415, F1.0, 24/7 Farbbild, Gesichts-, Personen- und Fahrzeugerkennung, IP67 und PoE.',
    promise: '4K-Turret-Kamera mit Sony IMX415, lichtstarker F1.0-Optik und 24/7 Farbbildgebung.',
    highlights: [
      ['Farbe, wenn andere auf Schwarzweiß wechseln.', 'F1.0 und zwei weiche Warmlichtquellen halten relevante Farbinformationen auch bei wenig Licht verfügbar.'],
      ['Sony IMX415 in 4K.', '3840 × 2160 Pixel bilden die Grundlage für nachvollziehbare Details und gezielte Recherche.'],
      ['Gesicht, Person und Fahrzeug.', 'Die Onboard-Analyse unterscheidet relevante Zieltypen statt jede Bewegung gleich zu behandeln.'],
      ['IP67. PoE. ONVIF 23.12.', 'Eine robuste Turret-Bauform trifft auf standardisierte Integration und Versorgung über ein Netzwerkkabel.'],
    ],
    positioning: { eyebrow: '24/7 Farbbild', title: 'Farbe bleibt Teil des Beweisbilds.', text: 'Die FT-8C Pro ist für Eingänge, Einzelhandel, Büros, Parkplätze und Lager gedacht. Ihre F1.0-Festbrennweite sammelt viel Licht, der Sony-IMX415-Sensor liefert 4K und die ergänzende Warmlichtbeleuchtung erhält Farbinformationen in Szenen, in denen klassische IR-Kameras auf Schwarzweiß wechseln.' },
    core: { eyebrow: 'Sony IMX415 · F1.0', title: 'Lichtstarke Optik vor hochauflösendem Sensor.', text: 'Der 1/2,8-Zoll-Sensor liefert 3840 × 2160 Pixel. Die 2,8-mm-Festbrennweite mit F1.0 und WDR unterstützt weite Eingangs- und Flächenszenen mit hohen Kontrasten.' },
    intelligence: { eyebrow: 'Gezielte Klassifizierung', title: 'Relevante Ziele statt pauschaler Bewegung.', text: 'Personen und Fahrzeuge werden von 2 bis 20 Metern erkannt, Gesichter von 1 bis 5 Metern. Bis zu 16 Ziele können gleichzeitig verarbeitet werden.', cards: [
      ['Gesichtserkennung', 'Gesichter werden im Nahbereich als eigene Ereignisse erfasst und recherchierbar gemacht.'],
      ['Personen und Fahrzeuge', 'Die Klassifizierung reduziert Meldungen durch Tiere, Lichtwechsel oder andere irrelevante Bewegung.'],
      ['Bewegungszonen', 'Zonen und Empfindlichkeit lassen sich an Eingang, Parkplatz oder Lagerfläche anpassen.'],
    ] },
    proofPanel: { eyebrow: 'Low-Light-Leistung', title: 'Drei Bausteine für verwertbare Nachtbilder.', lead: 'Sensor, Optik und Zusatzlicht arbeiten als abgestimmtes System.', subhead: 'Farbe ist geplant, nicht zufällig.', text: 'F1.0 sammelt Licht, der Sony-Sensor löst Details auf und zwei Warmlichtquellen ergänzen die Szene, wenn die vorhandene Beleuchtung nicht reicht.', facts: [['F1.0', 'Lichtstarke Blende'], ['20–30 m', 'Lichtreichweite'], ['4K', '3840 × 2160']] },
    resilience: { eyebrow: 'Dauerhafte Außenmontage', title: 'Für Fassade, Eingang und Parkplatz gebaut.', text: 'IP67, ein Temperaturbereich von −20 °C bis +60 °C und weniger als 8 W Leistungsaufnahme unterstützen den dauerhaften Einsatz. PoE nach IEEE 802.3af vereinfacht die Leitungsführung.' },
    specGroups: [
      { title: 'Kamera & Bild', rows: [['Bildsensor', '1/2,8″ 8 MP Sony IMX415 CMOS'], ['SoC', 'Sigmastar SSC378DE'], ['Effektive Pixel', '3840 × 2160'], ['Verschlusszeit', 'Auto / manuell: 1/10 s – 1/8000 s'], ['WDR / DNR', 'WDR · 2D/3D DNR']] },
      { title: 'Video', rows: [['Kompression', 'H.264 / H.265'], ['Hauptstream', '20 fps bei 8 MP · 30 fps bis 6 MP'], ['Bitrate', '64 kbps – 8 Mbps']] },
      { title: 'Netzwerk & KI', rows: [['Protokolle', `${standardProtocols} / HiK / DDNS`], ['ONVIF', '23.12 · Profile S/G/T/M'], ['Anschluss', 'RJ45 100 Mbps · PoE IEEE 802.3af'], ['Person / Fahrzeug', '2–20 m'], ['Gesicht', '1–5 m']] },
      { title: 'Optik & Licht', rows: [['Objektiv', '2,8 mm F1.0 Festbrennweite'], ['Zusatzlicht', '2× Soft & Warm'], ['Lichtreichweite', '20–30 m'], ['Zieltypen', 'Mensch, Fahrzeug, nicht motorisiert, Haustier, Gesicht']] },
      { title: 'Allgemein', rows: [['Stromversorgung', '12 V DC ±10 % / PoE'], ['Leistungsaufnahme', '< 8 W'], ['Betriebstemperatur', '−20 °C bis +60 °C'], ['Schutzklasse', 'IP67']] },
    ],
    schema: [['Auflösung', '8 MP · 3840 × 2160'], ['Bildsensor', 'Sony IMX415'], ['Objektiv', '2,8 mm F1.0'], ['KI', 'Gesicht, Person, Fahrzeug'], ['Schutzklasse', 'IP67'], ['PoE', 'IEEE 802.3af']],
    footnotes: cameraNotes,
    cta: 'Wir prüfen Lichtniveau, Montagehöhe, Blickwinkel und KI-Reichweiten und planen die Farbbildkamera passend zu Ihrer Szene.',
  }),

  'ft-8p-dual': makeProduct({
    slug: 'ft-8p-dual',
    /* Camera sits at 36% of its scene; centred it lands 26% across the tall
       tile and clips on the left edge. Anchored left it reaches 61%. */
    proofPos: ['left center'],
    /* Tiles 1–3 shot for their own claims. Tile 2 in particular: it and tile 0
       were both handed the derived feature photo, so the page showed the same
       loading bay twice. */
    proofImgs: [undefined, '/ft-8p-dual-proof-core.webp', '/ft-8p-dual-hero.webp', '/ft-8p-dual-proof-integration.webp'],
    cardImgs: ['/ft-8p-dual-feature-classification.webp', '/ft-8p-dual-feature-face.webp', '/ft-8p-dual-feature.webp'],
    cardAlts: [
      'Kameraansicht auf einen Betriebshof in der Dämmerung: eine Person und ein Transporter sind je rot umrahmt, die Bäume dahinter bleiben unmarkiert',
      'Kameraansicht auf eine Personentür: das Gesicht einer davorstehenden Person ist mit einem roten Erkennungsrahmen markiert, der Körper nicht',
      'Ladehof in der Dämmerung mit warm beleuchteter Rampe, einem Transporter und einer Person',
    ], name: 'FT-8P Dual', model: 'N8016ADB99GA', category: '180° Panorama Turret-Kamera',
    metaTitle: 'FTRONICS FT-8P Dual | Panoramakamera 16 MP (2 × 8 MP), 180°',
    metaDescription: 'FTRONICS FT-8P Dual (Modell N8016ADB99GA): Panoramakamera mit 16 MP (2 × 8 MP), 180°, Personen- und Fahrzeugerkennung, Gesichtsdetektion, Warmlicht, akustischer Warnung, IP67 · IK10 und PoE.',
    promise: 'Panoramakamera mit 16 MP (2 × 8 MP), 180° Übersicht, Warmlicht und akustischer Warnung.',
    highlights: [
      ['Eine Kamera. Ein breites Lagebild.', 'Zwei 2,8-mm-Objektive werden zu einem 7680 × 2160 Pixel breiten Panorama zusammengesetzt.'],
      ['Zwei Sensoren, sauber verbunden.', 'Zwei 8-MP-Sensoren erfassen breite Zufahrten und Freiflächen ohne typischen Fisheye-Look.'],
      ['Sehen, hören und reagieren.', 'Mikrofon, Lautsprecher, Warmlicht und akustische Warnung bündeln Verifikation und Ansprache vor Ort.'],
      ['IP67 · IK10. PoE. Micro-SD bis 512 GB.', 'Die Kamera kombiniert robuste Außenmontage mit lokaler Speicherung und standardisierter Netzwerkintegration.'],
    ],
    positioning: { eyebrow: '180° Panorama', title: 'Breite Flächen ohne blinde Mitte.', text: 'Die FT-8P Dual ist für Parkplätze, Zufahrten, Gewerbeflächen und große Grundstücke konzipiert. Zwei Kameramodule erzeugen ein zusammenhängendes Panorama, während aktive Licht- und Audiofunktionen Ereignisse nicht nur dokumentieren, sondern vor Ort adressieren können.' },
    core: { eyebrow: 'Dual-Sensor-Architektur', title: 'Zwei Perspektiven werden zu einem Bild.', text: 'Zwei 8-MP-Sensoren und zwei 2,8-mm-Objektive liefern zusammen 7680 × 2160 Pixel und damit 16 MP. Der einstellbare Stitch-Abstand hilft bei der sauberen Anpassung an die reale Szene.' },
    intelligence: { eyebrow: 'Panorama-KI', title: 'Breite Sicht bleibt differenziert.', text: 'Personen und Fahrzeuge werden klassifiziert, Gesichter detektiert; vier Linien und vier Perimeterbereiche übersetzen das Panorama in konkrete Regeln.', cards: [
      ['Person und Fahrzeug', 'Beide Zieltypen werden von 2 bis 20 Metern erkannt und von irrelevanter Bewegung getrennt.'],
      ['Gesichtsdetektion im Nahbereich', 'Gesichter werden im Bereich von 1 bis 5 Metern im Bild erfasst, ohne Personen zu identifizieren.'],
      ['Licht und Ton', 'Warmlicht und akustische Warnung können auf bestätigte Ereignisse reagieren.'],
    ] },
    proofPanel: { eyebrow: 'Flächenabdeckung', title: 'Mehr Übersicht mit weniger Montagepunkten.', lead: 'Das breite Panorama reduziert die Zahl eng überlappender Einzelkameras.', subhead: 'Panorama, Audio und Licht in einer Einheit.', text: 'Die Dual-Optik deckt breite Achsen ab, während Zweiwege-Audio, Warmlicht und akustische Warnung eine direkte Reaktion ermöglichen.', facts: [['16 MP', '2 × 8 MP · 180°'], ['2 × 2,8 mm', 'Festbrennweiten'], ['25–30 m', 'Lichtreichweite']] },
    resilience: { eyebrow: 'Große Außenflächen', title: 'Für Zufahrt, Parkplatz und Hof.', text: 'IP67, IK10, −20 °C bis +60 °C, weniger als 10 W und PoE nach IEEE 802.3af unterstützen eine klare, dauerhaft wartbare Installation.' },
    specGroups: [
      { title: 'Kamera & Bild', rows: [['Bildsensoren', '2× 8 MP CMOS'], ['Effektive Pixel', '7680 × 2160 · 16 MP'], ['Panorama', 'Horizontal 180°'], ['DNR', '2D / 3D DNR']] },
      { title: 'Video & Speicher', rows: [['Kompression', 'H.264 / H.265'], ['Hauptstream', 'Bis 20 fps bei voller Auflösung'], ['Speicher', 'Micro-SD bis 512 GB · FTP · NAS/NFS']] },
      { title: 'KI', rows: [['Person / Fahrzeug', '2–20 m · max. 16 Ziele'], ['Gesichtsdetektion', '1–5 m · keine Identifizierung'], ['Linienüberschreitung', '4 Linien'], ['Perimeter', '4 Bereiche']] },
      { title: 'Optik, Licht & Audio', rows: [['Objektive', '2× 2,8 mm fest'], ['Lichtreichweite', '25–30 m'], ['Beleuchtung', 'IR und Warmlicht'], ['Audio', 'Mikrofon und Lautsprecher · akustische Warnung · Zwei-Wege-Audio']] },
      { title: 'Allgemein', rows: [['Netzwerk', 'RJ45 100 Mbps · PoE IEEE 802.3af'], ['Stromversorgung', '12 V DC ±10 % / PoE'], ['Leistungsaufnahme', '< 10 W'], ['Temperatur', '−20 °C bis +60 °C'], ['Schutzklasse', 'IP67 · IK10']] },
    ],
    schema: [['Auflösung', '16 MP (2 × 8 MP) · 7680 × 2160'], ['Panorama', '180° Dual-Objektiv'], ['Gesichtsdetektion', '1–5 m'], ['Speicher', 'Micro-SD bis 512 GB'], ['Schutzklasse', 'IP67 · IK10'], ['PoE', 'IEEE 802.3af']],
    datasheet: '/assets/ftronics-ft8p-dual-datenblatt.pdf',
    footnotes: cameraNotes,
    cta: 'Wir prüfen Panoramabreite, Stitch-Distanz, Zielreichweiten und Alarmaktionen für eine lückenarme Flächenabdeckung.',
  }),

  'fp-8t-20x': makeProduct({
    slug: 'fp-8t-20x',
    /* Camera sits at 34% of its scene; centred it lands 23% across the tall
       tile and clips. Anchored left it reaches 58%. */
    proofPos: ['left center'],
    proofImgs: [
      undefined,
      '/magnific_preserve-the-exact-suppli_O6Z7A81ynm.webp',
      '/magnific_preserve-the-exact-suppli_p8hMa2Uehw.webp',
      '/magnific_preserve-the-exact-suppli_dtapEmUXSL.webp',
    ],
    cardImgs: [
      '/magnific_premium-editorial-industr_SyNlYTMUb8.webp',
      '/magnific_premium-editorial-industr_BhCd1OSoQR.webp',
      '/magnific_premium-editorial-industr_yi2JMbBPW9.webp',
    ],
    name: 'FP-8T 20X', category: 'PTZ Speed Dome-Kamera',
    metaTitle: 'FTronics FP-8T 20X: 4K PTZ mit 20× Zoom & Auto-Tracking',
    metaDescription: 'FTronics FP-8T 20X mit 8 MP Sony IMX415, 20× optischem Zoom, Auto-Tracking, Dual-Light, 100 dB WDR, IP67 und bis 256 Presets.',
    promise: '4K-PTZ mit 20× optischem Zoom, KI-Auto-Tracking und Dual-Light für große Areale.',
    highlights: [
      ['Entfernte Ziele optisch heranholen.', '20× optischer Zoom bewahrt Details über eine Brennweite von 4,7 bis 94 mm.'],
      ['Sony IMX415 in 4K.', '3840 × 2160 Pixel und 100 dB WDR schaffen eine belastbare Bildbasis.'],
      ['Automatisch verfolgen.', 'Personen-Tracking verbindet Erkennung, Schwenken und Zoomen mit Patrol-Funktionen.'],
      ['IP67. 4000 V. Bis 100 m IR.', 'Die PTZ ist für exponierte Großareale und lange Nachtachsen ausgelegt.'],
    ],
    positioning: { eyebrow: '20× optischer Zoom', title: 'Übersicht und Detail aus demselben Montagepunkt.', text: 'Die FP-8T 20X richtet sich an Logistikzentren, Industriegelände, Parkplätze, Stadien und andere weitläufige Bereiche. Endlose Schwenkbewegung, optischer Zoom und Auto-Tracking verbinden Lagebild und Detailprüfung in einer steuerbaren Kamera.' },
    core: { eyebrow: '4,7–94 mm', title: 'Optik für weite Distanzen.', text: 'Der 20-fache optische Zoombereich verändert die reale Abbildung statt Pixel digital zu vergrößern. Der Sony-IMX415-Sensor liefert dabei bis zu 8 MP, unterstützt durch 100 dB WDR.' },
    intelligence: { eyebrow: 'KI-gesteuerte PTZ', title: 'Erkennen, ausrichten, verfolgen.', text: 'Personen- und Fahrzeugerkennung, Gesichtserkennung, Linien und Perimeterregeln steuern relevante Ereignisse; Personen-Tracking hält Ziele automatisch im Bild.', cards: [
      ['Auto-Tracking', 'Die Kamera folgt erkannten Personen mit Schwenk- und Neigebewegung entlang einer Patrol.'],
      ['Linie und Perimeter', 'Virtuelle Grenzen und Zonen machen große Flächen regelbasiert auswertbar.'],
      ['Dual-Light', 'IR bis 80–100 m und Warmlicht bis 40–50 m passen die Nachtansicht an das Ereignis an.'],
    ] },
    proofPanel: { eyebrow: 'PTZ-Reichweite', title: 'Drei Werte bestimmen den Aktionsradius.', lead: 'Zoom, Bewegung und Beleuchtung sind für große Entfernungen abgestimmt.', subhead: 'Kontrollierte Bewegung statt statischer Ausschnitt.', text: '256 Presets, Pan/Tilt-Steuerung und 20× Zoom erlauben wiederholbare Blickpositionen und gezielte Detailprüfung.', facts: [['20×', 'Optischer Zoom'], ['256', 'Presets'], ['100 m', 'IR bis']] },
    resilience: { eyebrow: 'Großareal', title: 'Gebaut für lange Sichtachsen und Wetter.', text: 'IP67, 4000-V-Blitzschutz, −30 °C bis +60 °C und weniger als 22 W unterstützen den dauerhaften Einsatz in Industrie, Logistik und Verkehr.' },
    specGroups: [
      { title: 'Kamera & Bild', rows: [['Bildsensor', '1/2,8″ 8 MP Sony IMX415 CMOS'], ['SoC', 'Sigmastar SSC378QE'], ['Effektive Pixel', '3840 × 2160'], ['WDR', '100 dB'], ['DNR', '2D / 3D DNR']] },
      { title: 'Video & Netzwerk', rows: [['Kompression', 'H.264 / H.265 / MJPEG'], ['Hauptstream', '20 fps bei 8 MP · 30 fps bis 6 MP'], ['Speicher', 'Micro-SD bis 512 GB · FTP · NAS'], ['ONVIF', '23.12 · Profile S/G/T/M'], ['Netzwerk', 'RJ45 100 Mbps · PoE optional']] },
      { title: 'Objektiv & Licht', rows: [['Objektiv', '4,7–94 mm · F1.6–3.5'], ['Zoom', '20× optisch'], ['Blickwinkel', '64°–2,9°'], ['IR', '80–100 m'], ['Warmlicht', '40–50 m']] },
      { title: 'PTZ & KI', rows: [['Pan / Tilt', '0–360° / −5–90°'], ['Presets', '256'], ['Geschwindigkeit', '0,5–30°/s'], ['Auto-Tracking', 'Personen-Tracking mit Patrol'], ['Maximale Ziele', '16']] },
      { title: 'Allgemein', rows: [['Stromversorgung', '12 V DC ±10 % · 2 A'], ['Leistungsaufnahme', '< 22 W'], ['Temperatur', '−30 °C bis +60 °C'], ['Schutzklasse', 'IP67'], ['Blitzschutz', '4000 V']] },
    ],
    schema: [['Auflösung', '8 MP · 3840 × 2160'], ['Zoom', '20× optisch'], ['IR-Reichweite', '80–100 m'], ['Auto-Tracking', 'Personen-Tracking'], ['Schutzklasse', 'IP67'], ['Presets', '256']],
    footnotes: cameraNotes,
    cta: 'Wir prüfen Sichtachsen, Tracking-Zonen, Presets, Beleuchtung und Montagehöhe für die PTZ-Überwachung Ihres Großareals.',
  }),

  'fp-8s-25x': makeProduct({
    slug: 'fp-8s-25x', coreGround: '#fff',
    proofImgs: [
      undefined,
      '/magnific_preserve-the-exact-suppli_jUOrViMLD0-1.webp',
      undefined,
      '/magnific_preserve-the-exact-suppli_ovEX7Pc829-1.webp',
    ],
    cardImgs: [
      '/magnific_premium-editorial-industr_4RGy5Tu9Aa.webp',
      '/magnific_premium-editorial-industr_1lwK8zQr4r.webp',
      '/magnific_premium-editorial-industr_ksU5oMG16B.webp',
    ],
    name: 'FP-8S 25X', category: 'PTZ Speed Dome-Kamera',
    metaTitle: 'FTronics FP-8S 25X: kompakte 4K PTZ mit 25× Zoom',
    metaDescription: 'FTronics FP-8S 25X mit 8 MP, 25× optischem Zoom, 100 m IR, Auto-Tracking, eingebautem Mikrofon, IP66 und 128 Presets.',
    promise: 'Kompakte 4K-PTZ mit 25× optischem Zoom, 100 m IR und automatischem Personen-Tracking.',
    highlights: [
      ['25× optischer Zoom.', '4,8 bis 120 mm holen entfernte Bildbereiche heran, ohne sie nur digital zu vergrößern.'],
      ['4K für die Recherche.', '8 MP halten Übersicht und Details über den Zoombereich nachvollziehbar.'],
      ['Personen automatisch im Bild halten.', 'Auto-Tracking verbindet Erkennung und PTZ-Bewegung für große Flächen.'],
      ['IP66. 100 m IR. 4000 V.', 'Die kompakte Speed-Dome-Bauform ist für anspruchsvolle Außeninstallationen ausgelegt.'],
    ],
    positioning: { eyebrow: 'Kompakte Fernsicht', title: '25× Zoom in einer zurückhaltenden PTZ-Bauform.', text: 'Die FP-8S 25X ist für Parkplätze, Industrie, Sportanlagen, Logistik und andere große Flächen gedacht. Sie kombiniert hohe Brennweitenreserve, 360° Schwenken, 90° Neigen und automatische Personenverfolgung.' },
    core: { eyebrow: '4,8–120 mm', title: 'Mehr Brennweite für entfernte Details.', text: 'Das 25×-Objektiv deckt einen Blickwinkel von 57,6° bis 2,5° ab. Der 8-MP-Sony-CMOS-Sensor liefert die Bildbasis, IR-Arrays übernehmen die Nachtachse.' },
    intelligence: { eyebrow: 'Auto-Tracking', title: 'PTZ-Bewegung folgt dem relevanten Ziel.', text: 'Personen- und Fahrzeugerkennung priorisieren sicherheitsrelevante Bewegung; konfigurierbare Zonen und Empfindlichkeit passen die Überwachung an das Gelände an.', cards: [
      ['Personenerkennung', 'Personen werden als eigene Zielklasse erkannt und können das Auto-Tracking auslösen.'],
      ['Fahrzeugerkennung', 'Zufahrten und Parkflächen lassen sich gezielter auf Fahrzeugbewegung auswerten.'],
      ['IR auf Distanz', 'Acht Array-LEDs kombinieren Nah- und Fernbeleuchtung für bis zu 100 m Reichweite.'],
    ] },
    proofPanel: { eyebrow: 'Optische Reichweite', title: 'Zoom, IR und Bewegungsfreiheit.', lead: 'Drei Systemwerte definieren die Eignung für große Außenflächen.', subhead: 'Große Distanzen aus einer kompakten Einheit.', text: '25× Zoom prüft Details, 100 m IR stützt die Nachtansicht und 360° Pan erweitert den überwachten Aktionsraum.', facts: [['25×', 'Optischer Zoom'], ['100 m', 'IR bis'], ['360°', 'Schwenkbereich']] },
    resilience: { eyebrow: 'Außeninstallation', title: 'Kompakt, aber für Wetter ausgelegt.', text: 'IP66, −30 °C bis +60 °C und 4000-V-Blitzschutz unterstützen den dauerhaften Betrieb. Die Versorgung erfolgt über 12 V DC; 48-V-PoE wird auf der technischen Seite ausgewiesen.' },
    specGroups: [
      { title: 'Kamera & Bild', rows: [['Bildsensor', '1/2,8″ Sony CMOS'], ['Auflösung', '8 MP'], ['Mindestbeleuchtung', '0,01 Lux bei F1.2'], ['WDR', 'Digital WDR'], ['DNR', '2D / 3D DNR']] },
      { title: 'Video & Netzwerk', rows: [['Kompression', 'H.264 / H.265 / MJPEG'], ['Hauptstream', '20 fps bei 8 MP · 30 fps bis 6 MP'], ['Bitrate', '512 kbps – 12 Mbps'], ['ONVIF', '17.06 kompatibel'], ['Netzwerk', 'RJ45 100 Mbps · PoE 48 V']] },
      { title: 'Objektiv & IR', rows: [['Objektiv', '4,8–120 mm · F1.5–F22'], ['Zoom', '25× optisch'], ['Blickwinkel', '57,6°–2,5°'], ['IR-LEDs', '8× Array'], ['IR-Reichweite', '80–100 m']] },
      { title: 'PTZ & Audio', rows: [['Pan / Tilt', '0–360° / 0–90°'], ['Presets', '128'], ['Geschwindigkeit', '0,5–40°/s'], ['Auto-Tracking', 'Personen-Motion-Tracking'], ['Mikrofon', 'Eingebaut']] },
      { title: 'Allgemein', rows: [['Stromversorgung', '12 V DC ±10 % · 2 A'], ['Leistungsaufnahme', '< 22 W'], ['Temperatur', '−30 °C bis +60 °C'], ['Schutzklasse', 'IP66'], ['Blitzschutz', '4000 V']] },
    ],
    schema: [['Auflösung', '8 MP'], ['Zoom', '25× optisch'], ['IR-Reichweite', '80–100 m'], ['Auto-Tracking', 'Personen'], ['Schutzklasse', 'IP66'], ['Presets', '128']],
    footnotes: cameraNotes,
    cta: 'Wir dimensionieren Zoomachse, Tracking-Bereich, IR-Reichweite und Montagepunkt passend zu Ihrer Freifläche.',
  }),

  'fe-6l': makeProduct({
    slug: 'fe-6l',
    proofImgs: [
      undefined,
      '/magnific_preserve-the-exact-suppli_793U5QbJAL-1.webp',
      '/magnific_preserve-the-exact-suppli_rg7kaFsxtc.webp',
      '/magnific_premium-editorial-industr_ksU5oMG16B.webp',
    ],
    name: 'FE-6L', model: 'W716FAHD03', category: 'Aufzugkamera',
    metaTitle: 'FTRONICS FE-6L | 6-MP-Aufzugkamera, 2,8 mm',
    metaDescription: 'FTRONICS FE-6L (Modell W716FAHD03): kompakte 6-MP-Aufzugkamera mit 2,8 mm, Personen- und Fahrzeugerkennung, IR, NDAA-konform, PoE oder 12 V DC.',
    promise: 'Kompakte 6-MP-Kamera für Aufzüge und enge Räume mit Sony CMOS und gezielter KI-Erkennung.',
    highlights: [
      ['Die ganze Kabine im Blick.', '3072 × 2048 Pixel verbinden hohe Detailauflösung mit einer kompakten Bauform für niedrige Decken.'],
      ['Sony CMOS bei 0,01 Lux.', 'Der Sensor unterstützt klare Bilder bei schwacher Kabinen- oder Notbeleuchtung.'],
      ['Personen gezielt erkennen.', 'Die KI-Klassifizierung reduziert Meldungen durch Spiegelungen, Türbewegung oder Lichtwechsel.'],
      ['IR bis 8 m. ONVIF. NDAA.', 'Für enge Innenräume ausgelegt und in bestehende NVR- und VMS-Strukturen integrierbar.'],
    ],
    positioning: { eyebrow: 'Für enge Räume', title: 'Kompakte Überwachung ohne verlorene Übersicht.', text: 'Die FE-6L wurde für Aufzugkabinen, Treppenhäuser, Eingänge und andere räumlich begrenzte Bereiche entwickelt. Ihre 6-MP-Auflösung und 2,8-mm-Festbrennweite erfassen kurze Distanzen, während digitaler WDR helle Türen und dunkle Kabinenecken ausgleicht.' },
    core: { eyebrow: '6 MP Sony CMOS', title: 'Hohe Detaildichte auf kurzer Distanz.', text: '3072 × 2048 Pixel werden mit bis zu 25 Bildern pro Sekunde ausgegeben. 0,01 Lux, mechanische Tag/Nacht-Umschaltung und 2D/3D-DNR unterstützen wechselndes Kabinenlicht.' },
    intelligence: { eyebrow: 'Gezielte Ereignisse', title: 'Personen von der Kabinenbewegung unterscheiden.', text: 'Personen-, Fahrzeug- und Bewegungserkennung liefern klassifizierte Ereignisse für Aufzug, Treppenhaus und Eingang.', cards: [
      ['Personenerkennung', 'Personen werden als eigene Zielklasse behandelt und von einfachen Licht- oder Türänderungen getrennt.'],
      ['Bewegungszonen', 'Empfindlichkeit und Bereiche lassen sich auf Kabine, Türzone oder Treppenlauf konzentrieren.'],
      ['Digitales WDR', 'Helle Türöffnungen und dunklere Innenflächen bleiben gleichzeitig besser auswertbar.'],
    ] },
    proofPanel: { eyebrow: 'Kabinenbild', title: 'Kurze Distanz, hohe Bildanforderung.', lead: 'Auflösung, Low-Light und WDR sind auf enge, kontrastreiche Räume abgestimmt.', subhead: 'Kompakt montiert, vollständig integriert.', text: 'ONVIF, RTSP und PoE erleichtern die Einbindung in vorhandene Aufzeichnung und Gebäudeverkabelung.', facts: [['6 MP', '3072 × 2048'], ['0,01 Lux', 'Mindestbeleuchtung'], ['5–8 m', 'IR-Reichweite']] },
    resilience: { eyebrow: 'Innenräume mit Anspruch', title: 'Für Aufzug, Treppe und Eingang.', text: 'Ein Temperaturbereich von −30 °C bis +60 °C und 4000-V-Blitzschutz schaffen Reserven über den typischen Innenraum hinaus. Die Leistungsaufnahme bleibt unter 5 W.' },
    specGroups: [
      { title: 'Kamera & Bild', rows: [['Bildsensor', '1/2,8″ Sony CMOS'], ['Effektive Pixel', '3072 × 2048'], ['Mindestbeleuchtung', '0,01 Lux bei F1.2 · 0 Lux mit IR'], ['WDR', 'Digital WDR'], ['DNR', '2D / 3D DNR']] },
      { title: 'Video & Netzwerk', rows: [['Kompression', 'H.264 / H.265'], ['Hauptstream', '25 fps bei 6 MP · 30 fps bis 4 MP'], ['Bitrate', '64 kbps – 8 Mbps'], ['ONVIF', '17.06 kompatibel'], ['Netzwerk', 'RJ45 100 Mbps · PoE']] },
      { title: 'KI & Optik', rows: [['Smart Events', 'Person, Fahrzeug, Bewegung'], ['Objektiv', '2,8 mm Festbrennweite'], ['IR-LED', '1× SMD'], ['IR-Reichweite', '5–8 m'], ['Mikrofon', 'Nein']] },
      { title: 'Allgemein', rows: [['Stromversorgung', 'PoE / 12 V DC'], ['Leistungsaufnahme', '< 5 W'], ['Temperatur', '−30 °C bis +60 °C'], ['Luftfeuchte', '10–90 % RH'], ['Konformität', 'NDAA-konform · CE'], ['Blitzschutz', '4000 V']] },
    ],
    schema: [['Auflösung', '6 MP · 3072 × 2048'], ['Bildsensor', 'Sony CMOS'], ['Mindestbeleuchtung', '0,01 Lux'], ['IR-Reichweite', '5–8 m'], ['Versorgung', 'PoE / 12 V DC'], ['KI', 'Person und Fahrzeug']],
    datasheet: '/assets/ftronics-fe6l-datenblatt.pdf',
    footnotes: cameraNotes,
    cta: 'Wir prüfen Kabinengeometrie, Türkontrast, Verkabelung und den nötigen Bildwinkel für eine diskrete Aufzugslösung.',
  }),

  'fn-8': makeProduct({
    slug: 'fn-8', coreGround: '#fff', name: 'FN-8', model: 'NVR3108-V3-IQ', category: '8-Kanal Netzwerk-Videorekorder',
    metaTitle: 'FTRONICS FN-8 | 8-Kanal-Netzwerkrekorder',
    metaDescription: 'FTronics FN-8 NVR mit 8 IP-Kanälen bis 12 MP, 80 Mbps, 4K HDMI, Ultra 265, VCA, Personenzählung und einem SATA-Schacht bis 10 TB.',
    promise: 'Kompakter 8-Kanal-NVR mit 4K-Ausgabe, Ultra-265-Kompression und integrierter Videoanalyse.',
    highlights: [
      ['Acht Kameras zentral aufzeichnen.', 'Der FN-8 bündelt kleine Gewerbe-, Büro- und Wohnanlagen in einem kompakten Rekorder.'],
      ['4K am Kontrollmonitor.', 'HDMI gibt Livebild und Wiedergabe bis 3840 × 2160 bei 30 Hz aus.'],
      ['Ultra 265 spart Speicher.', 'Effiziente Kompression verlängert die verfügbare Aufzeichnungsdauer bei gleicher Festplatte.'],
    ],
    positioning: { eyebrow: 'Kompakte Zentrale', title: 'Acht Kanäle, ein klarer Aufzeichnungspunkt.', text: 'Der FN-8 ist für kleine Unternehmen, Einzelhandel, Büros und Wohngebäude ausgelegt. Er führt Kamera-Streams, 4K-Ausgabe, Suche, Wiedergabe und VCA-Ereignisse in einem lokalen System zusammen.' },
    core: { eyebrow: 'Ultra 265', title: 'Mehr Aufzeichnungszeit aus demselben Speicher.', text: 'Ultra 265, H.265 und H.264 werden unterstützt. Ein SATA-Schacht nimmt eine Festplatte bis 10 TB auf; die tatsächliche Speicherdauer wird aus Kamera- und Ereignisprofil dimensioniert.' },
    intelligence: { eyebrow: 'NVR-Analyse', title: 'Ereignisse werden zentral recherchierbar.', text: 'Intrusion, Linienüberschreitung, Bereichserkennung, Auto-Tracking-Unterstützung, Personenzählung und Crowd-Density-Funktionen ergänzen die reine Aufnahme.', cards: [
      ['VCA-Ereignisse', 'Linien- und Bereichsregeln machen sicherheitsrelevante Sequenzen schneller auffindbar.'],
      ['Personenzählung', 'Ein- und Ausgänge lassen sich für Zugang und Nutzung statistisch auswerten.'],
      ['Parallele Wiedergabe', 'Bis zu acht Kanäle können gleichzeitig abgespielt und verglichen werden.'],
    ] },
    proofPanel: { eyebrow: 'Systemgröße', title: 'Passend für überschaubare Anlagen.', lead: 'Kanalzahl, Bandbreite und Speicher bilden eine klar dimensionierbare Einheit.', subhead: 'Kompakt, ohne auf 4K zu verzichten.', text: '80 Mbps Eingangsbandbreite, 8-Kanal-Wiedergabe und ein 10-TB-SATA-Schacht decken typische kleine Installationen ab.', facts: [['8', 'IP-Kanäle'], ['80 Mbps', 'Eingangsbandbreite'], ['10 TB', 'SATA maximal']] },
    resilience: { eyebrow: 'Lokale Aufzeichnung', title: 'Für den dauerhaften 24/7-Betrieb geplant.', text: 'Gigabit-Netzwerk, USB 3.0 für schnelle Exporte und ein freigegebener Temperaturbereich von −10 °C bis +55 °C unterstützen den Betrieb im Technik- oder Backoffice-Bereich.' },
    specGroups: [
      { title: 'Video & Ausgabe', rows: [['IP-Eingänge', '8 Kanäle'], ['Bandbreite ein / aus', '80 / 80 Mbps'], ['HDMI', 'Bis 4K bei 30 Hz'], ['VGA', 'Bis 1920 × 1080 bei 60 Hz'], ['Auflösung', 'Bis 12 MP']] },
      { title: 'Aufnahme & Analyse', rows: [['Kompression', 'Ultra 265 / H.265 / H.264'], ['Wiedergabe', '8 Kanäle gleichzeitig'], ['Dekodierung', '2× 4K · 3× 5 MP · 8× 1080p'], ['VCA', 'Intrusion, Linie, Bereich, Auto-Tracking, UMD'], ['Personenzählung', 'Ja']] },
      { title: 'Netzwerk & Speicher', rows: [['Netzwerk', '1× RJ45 Gigabit'], ['Benutzer', 'Bis 128'], ['Festplatte', '1× SATA bis 10 TB'], ['USB', '1× USB 2.0 · 1× USB 3.0'], ['Zweiwege-Audio', '1× RCA']] },
      { title: 'Allgemein', rows: [['Stromversorgung', '12 V DC'], ['PoE', 'Keine integrierten PoE-Ausgänge für Kameras'], ['Leistungsaufnahme', '≤ 10 W ohne HDD'], ['Temperatur', '−10 °C bis +55 °C']] },
    ],
    schema: [['IP-Kanäle', '8'], ['HDMI', '4K'], ['Eingangsbandbreite', '80 Mbps'], ['Speicher', '1× SATA bis 10 TB'], ['Kompression', 'Ultra 265 / H.265 / H.264'], ['VCA', 'Ja']],
    datasheet: '/assets/ftronics-fn8-datenblatt.pdf',
    footnotes: [...recorderNotes, '* Die maximal nutzbare Festplattenkapazität hängt laut Hersteller auch von der Umgebungstemperatur ab.'],
    cta: 'Wir berechnen Bandbreite, Festplattengröße, Aufbewahrungszeit und Wiedergabeprofil für Ihre Acht-Kanal-Anlage.',
  }),

  'fn-16': makeProduct({
    slug: 'fn-16', coreGround: '#fff', name: 'FN-16', model: 'NVR3216-V3-IQ', category: '16-Kanal Netzwerk-Videorekorder',
    metaTitle: 'FTRONICS FN-16 | 16-Kanal-Netzwerkrekorder',
    metaDescription: 'FTronics FN-16 NVR mit 16 IP-Kanälen bis 12 MP, 160 Mbps, 4K HDMI, Ultra 265, VCA, Personenzählung und 2× SATA bis 20 TB gesamt.',
    promise: '16-Kanal-NVR mit 160 Mbps, 4K-Ausgabe, VCA und zwei SATA-Schächten für mittlere Anlagen.',
    highlights: [
      ['Sechzehn Kameras zentral verwalten.', 'Der FN-16 ist auf mittlere Gewerbe-, Hotel-, Schul- und Büroinstallationen zugeschnitten.'],
      ['160 Mbps Eingangsbandbreite.', 'Mehr Kameras und höhere Auflösungen erhalten ausreichend Netzwerkreserve.'],
      ['Ultra 265 und VCA.', 'Effiziente Speicherung trifft auf Intrusion, Linie, Bereich und Personenzählung.'],
      ['2× SATA bis 20 TB gesamt.', 'Zwei interne Laufwerke schaffen mehr Aufzeichnungsreserve als kompakte Einplatten-Systeme.'],
    ],
    positioning: { eyebrow: 'Mittlere Systemgröße', title: 'Mehr Kanäle, mehr Speicherreserve, klare Bedienung.', text: 'Der FN-16 verbindet sechzehn IP-Kanäle mit 4K-Ausgabe, paralleler Wiedergabe und zentraler Analyse. Er eignet sich für Installationen, die über ein kleines Backoffice-System hinauswachsen, aber noch keine Enterprise-Rackplattform benötigen.' },
    core: { eyebrow: '2× SATA', title: 'Speicher flexibel auf zwei Laufwerke verteilen.', text: 'Zwei SATA-Schächte unterstützen jeweils bis zu 10 TB. Ultra 265 reduziert die Datenmenge, während ANR die Aufzeichnung bei kurzzeitigen Netzwerkunterbrechungen absichern kann.' },
    intelligence: { eyebrow: 'Zentrale Analyse', title: 'Sechzehn Ansichten werden zu recherchierbaren Ereignissen.', text: 'VCA-Regeln, Personenzählung und parallele Wiedergabe machen den Rekorder zur operativen Zentrale statt zum bloßen Speichergerät.', cards: [
      ['VCA-Regeln', 'Intrusion, Linie und Bereich konzentrieren die Recherche auf relevante Sequenzen.'],
      ['Personenzählung', 'Zutritte und Besucherströme lassen sich statistisch nachvollziehen.'],
      ['ANR-Unterstützung', 'Kamera und Rekorder können Aufzeichnungslücken bei Netzwerkausfällen reduzieren.'],
    ] },
    proofPanel: { eyebrow: 'Leistungsreserve', title: 'Für sechzehn parallele Kameras dimensioniert.', lead: 'Bandbreite, Wiedergabe und Speicher passen zu mittleren Anlagen.', subhead: 'Mehr Reserven ohne Enterprise-Komplexität.', text: '160 Mbps Eingang, 16-Kanal-Liveansicht und 20 TB maximaler interner Speicher bilden eine belastbare Mittelklasse.', facts: [['16', 'IP-Kanäle'], ['160 Mbps', 'Eingangsbandbreite'], ['20 TB', 'Intern maximal']] },
    resilience: { eyebrow: 'Backoffice und Technikraum', title: 'Für planbaren Dauerbetrieb ausgelegt.', text: 'Zwei Gigabit-Ports, drei USB-Anschlüsse und ein Temperaturbereich von −10 °C bis +55 °C unterstützen Einbindung, Export und Service.' },
    specGroups: [
      { title: 'Video & Ausgabe', rows: [['IP-Eingänge', '16 Kanäle'], ['Bandbreite ein / aus', '160 / 128 Mbps'], ['HDMI', 'Bis 4K bei 30 Hz'], ['VGA', 'Bis 1080p bei 60 Hz'], ['Aufnahme', 'Bis 12 MP']] },
      { title: 'Aufnahme & Analyse', rows: [['Kompression', 'Ultra 265 / H.265 / H.264'], ['Wiedergabe', '16 Kanäle gleichzeitig'], ['Dekodierung', '2× 4K · 4× 4 MP · 16× 720p'], ['VCA', 'Intrusion, Linie, Bereich, Auto-Tracking, UMD'], ['Smart Intrusion Prevention', '8 Kanäle']] },
      { title: 'Netzwerk & Speicher', rows: [['Netzwerk', '2× RJ45 Gigabit'], ['Benutzer', 'Bis 128'], ['Festplatten', '2× SATA bis je 10 TB'], ['USB', '2× USB 2.0 · 1× USB 3.0'], ['Zweiwege-Audio', '1× RCA']] },
      { title: 'Allgemein', rows: [['Stromversorgung', '12 V DC'], ['Leistungsaufnahme', '≤ 15 W ohne HDD'], ['Temperatur', '−10 °C bis +55 °C'], ['Abmessungen', '380 × 315 × 53 mm'], ['Gewicht', '≤ 2,48 kg']] },
    ],
    schema: [['IP-Kanäle', '16'], ['HDMI', '4K'], ['Eingangsbandbreite', '160 Mbps'], ['Speicher', '2× SATA bis 20 TB gesamt'], ['Kompression', 'Ultra 265'], ['VCA', 'Ja']],
    datasheet: '/assets/ftronics-fn16-datenblatt.pdf',
    footnotes: [...recorderNotes, '* Die maximal nutzbare Festplattenkapazität hängt laut Hersteller auch von der Umgebungstemperatur ab.'],
    cta: 'Wir dimensionieren Bandbreite, Laufwerke, Aufbewahrungszeit und Analyseprofil für Ihre Sechzehn-Kanal-Lösung.',
  }),

  'fn-32': makeProduct({
    slug: 'fn-32', coreGround: '#fff', name: 'FN-32', model: 'NVR3232-V3-IQ', category: '32-Kanal Netzwerk-Videorekorder',
    metaTitle: 'FTRONICS FN-32 | 32-Kanal-Netzwerkrekorder',
    metaDescription: 'FTronics FN-32 NVR mit 32 IP-Kanälen bis 12 MP, 160 Mbps, 4K HDMI, 16-Kanal-Wiedergabe, Ultra 265, VCA und 2× SATA bis 20 TB.',
    promise: '32-Kanal-NVR mit 4K-Ausgabe, 16-facher Wiedergabe und zentraler VCA für große Anlagen.',
    highlights: [
      ['32 Kameras in einer Oberfläche.', 'Der FN-32 bündelt große Gewerbe-, Hotel-, Schul- und Logistikanlagen.'],
      ['16 Kanäle gleichzeitig wiedergeben.', 'Ereignisse über mehrere Blickachsen lassen sich zeitgleich rekonstruieren.'],
      ['Ultra 265 und VCA.', 'Effiziente Kompression und zentrale Analyse reduzieren Recherche- und Speicheraufwand.'],
      ['2× SATA bis 20 TB gesamt.', 'Das Datenblatt weist zwei interne Laufwerke bis je 10 TB aus.'],
    ],
    positioning: { eyebrow: 'Große Anlagen', title: 'Viele Blickachsen bleiben zentral beherrschbar.', text: 'Der FN-32 ist für große Unternehmen, Einkaufszentren, Hotels, Schulen und Logistikzentren konzipiert. 32 Livekanäle, parallele Wiedergabe und VCA-Ereignisse führen große Kamerabestände in einer lokalen Betriebsoberfläche zusammen.' },
    core: { eyebrow: '32 Kanäle · Ultra 265', title: 'Hohe Kanalzahl mit planbarer Datenmenge.', text: 'Der Rekorder verarbeitet 32 IP-Eingänge und Auflösungen bis 12 MP. Zwei SATA-Schächte stellen zusammen bis zu 20 TB internen Speicher bereit; die genaue Aufbewahrungszeit wird projektbezogen berechnet.' },
    intelligence: { eyebrow: 'Zentrale Recherche', title: 'Sechzehn Perspektiven gleichzeitig vergleichen.', text: '16-fache Wiedergabe, Intrusion, Linie, Bereich, Auto-Tracking-Unterstützung und Personenzählung helfen bei der schnellen Ereignisrekonstruktion.', cards: [
      ['16-Kanal-Wiedergabe', 'Mehrere Kameraperspektiven eines Ereignisses werden synchron vergleichbar.'],
      ['VCA und Zählung', 'Sicherheitsregeln und Personenstatistik werden zentral zusammengeführt.'],
      ['32-Kanal-Multiview', 'Große Kameraanlagen bleiben auf Kontrollmonitoren strukturiert sichtbar.'],
    ] },
    proofPanel: { eyebrow: 'Anlagengröße', title: 'Für 32 Blickachsen dimensioniert.', lead: 'Kanalzahl, Datenrate und parallele Wiedergabe unterstützen komplexere Liegenschaften.', subhead: 'Große Übersicht, lokale Kontrolle.', text: '160 Mbps Eingang, 16 parallele Wiedergaben und zwei Gigabit-Ports bilden die technische Basis.', facts: [['32', 'IP-Kanäle'], ['16', 'Wiedergaben parallel'], ['160 Mbps', 'Eingang']] },
    resilience: { eyebrow: 'Technikraum', title: '24/7-Infrastruktur mit Servicezugang.', text: 'Zwei Gigabit-Ports, USB 3.0, ein 380-mm-Gehäuse und ein Temperaturbereich von −10 °C bis +55 °C unterstützen den dauerhaften Betrieb und schnelle Exporte.' },
    specGroups: [
      { title: 'Video & Ausgabe', rows: [['IP-Eingänge', '32 Kanäle'], ['Bandbreite ein / aus', '160 / 128 Mbps'], ['HDMI', 'Bis 4K bei 30 Hz'], ['VGA', 'Bis 1080p bei 60 Hz'], ['Aufnahme', 'Bis 12 MP']] },
      { title: 'Aufnahme & Analyse', rows: [['Kompression', 'Ultra 265 / H.265 / H.264'], ['Wiedergabe', '16 Kanäle gleichzeitig'], ['Live-Ansicht', 'Bis 36 Felder'], ['VCA', 'Intrusion, Linie, Bereich, Auto-Tracking, UMD'], ['Smart Intrusion Prevention', '8 Kanäle']] },
      { title: 'Netzwerk & Speicher', rows: [['Netzwerk', '2× RJ45 Gigabit'], ['Benutzer', 'Bis 128'], ['Festplatten', '2× SATA bis je 10 TB'], ['USB', '2× USB 2.0 · 1× USB 3.0'], ['Zweiwege-Audio', '1× RCA']] },
      { title: 'Allgemein', rows: [['Stromversorgung', '12 V DC'], ['Leistungsaufnahme', '≤ 15 W ohne HDD'], ['Temperatur', '−10 °C bis +55 °C'], ['Abmessungen', '380 × 315 × 53 mm'], ['Gewicht', '≤ 2,48 kg']] },
    ],
    schema: [['IP-Kanäle', '32'], ['HDMI', '4K'], ['Eingangsbandbreite', '160 Mbps'], ['Wiedergabe', '16 Kanäle'], ['Speicher', '2× SATA bis 20 TB gesamt'], ['VCA', 'Ja']],
    datasheet: '/assets/ftronics-fn32-datenblatt.pdf',
    footnotes: [...recorderNotes, '* Die maximal nutzbare Festplattenkapazität hängt laut Hersteller auch von der Umgebungstemperatur ab.'],
    cta: 'Wir planen Kanalbelegung, Multiview, Datenrate, Laufwerke und Rechercheabläufe für Ihre 32-Kanal-Anlage.',
  }),

  'fn-64-pro': makeProduct({
    slug: 'fn-64-pro', name: 'FN-64 Pro', category: '64-Kanal Enterprise-NVR',
    metaTitle: 'FTronics FN-64 Pro: 64-Kanal NVR mit RAID & 8× SATA',
    metaDescription: 'FTronics FN-64 Pro mit 64 IP-Kanälen bis 12 MP, 320 Mbps, RAID 0/1/5/6/10, 8× SATA, 2× eSATA, 4K60-Ausgabe und Videoanalyse.',
    promise: 'Enterprise-NVR für 64 Kanäle bis 12 MP mit RAID, 8× SATA und 320 Mbps Datenrate.',
    highlights: [
      ['64 Kanäle bis 12 MP.', 'Große Unternehmens-, Industrie- und Behördenanlagen werden zentral aufgezeichnet.'],
      ['RAID schützt die Aufzeichnung.', 'RAID 0, 1, 5, 6 und 10 erlauben abgestufte Prioritäten für Leistung, Kapazität und Redundanz.'],
      ['320 Mbps in beide Richtungen.', 'Hohe Ein- und Ausgangsbandbreite schafft Reserve für Livebild, Aufzeichnung und Remotezugriff.'],
      ['8× SATA plus 2× eSATA.', 'Server-Klasse mit interner Kapazität und externer Erweiterbarkeit für Langzeitarchivierung.'],
    ],
    positioning: { eyebrow: 'Enterprise-Aufzeichnung', title: 'Wenn Verfügbarkeit und Skalierung Teil des Sicherheitskonzepts sind.', text: 'Der FN-64 Pro richtet sich an große Unternehmen, Industrie, Einkaufszentren, Krankenhäuser und Behörden. 64 Kanäle, 12-MP-Unterstützung, RAID und mehrere Videoausgänge machen ihn zur zentralen Plattform für anspruchsvolle Leitstellen.' },
    core: { eyebrow: 'RAID · 8× SATA', title: 'Speicher wird redundant und erweiterbar.', text: 'Acht interne SATA-Schächte unterstützen je bis zu 8 TB; zwei eSATA-Schnittstellen erweitern die Plattform. RAID 0/1/5/6/10 erlaubt eine auf das Risikoprofil abgestimmte Laufwerksarchitektur.' },
    intelligence: { eyebrow: 'Enterprise-Analyse', title: 'Klassifizierung und Kennzeichen zentral auswerten.', text: 'Personen-/Fahrzeugklassifizierung, Kennzeichenerkennung und Fisheye-Entzerrung ergänzen die 16-fache Wiedergabe und ereignisgesteuerte Aufnahme.', cards: [
      ['Kennzeichenerkennung', 'Fahrzeugereignisse können mit Kennzeicheninformationen recherchiert werden.'],
      ['Person/Fahrzeug', 'Zielklassifizierung priorisiert sicherheitsrelevante Ereignisse über viele Kanäle.'],
      ['16-fache Wiedergabe', 'Komplexe Abläufe werden über bis zu sechzehn Perspektiven gleichzeitig rekonstruiert.'],
    ] },
    proofPanel: { eyebrow: 'Server-Klasse', title: 'Leistung für große Kamerabestände.', lead: 'Kanalzahl, Bandbreite und redundanter Speicher sind auf Enterprise-Betrieb abgestimmt.', subhead: 'Zentrale Plattform mit Ausbaureserve.', text: '64 Eingänge, 320 Mbps und 8+2 Laufwerksschnittstellen geben Planungsspielraum für Auflösung, Aufbewahrung und Verfügbarkeit.', facts: [['64', 'IP-Kanäle'], ['320 Mbps', 'Ein und aus'], ['8 + 2', 'SATA + eSATA']] },
    resilience: { eyebrow: 'Leitstelle und Rechenzentrum', title: 'Für kontrollierten Dauerbetrieb ausgelegt.', text: 'ATX-250-W-Versorgung, zwei Gigabit-Ports, Alarm-I/O, RS485 und ein 2-HE-Gehäuse unterstützen die Integration in professionelle Technik- und Leitstellenumgebungen.' },
    specGroups: [
      { title: 'Video & Ausgabe', rows: [['Betriebssystem', 'Embedded Linux'], ['IP-Eingänge', '64 Kanäle bis 12 MP'], ['Bandbreite ein / aus', '320 / 320 Mbps'], ['HDMI 1', '3840 × 2160 bei 60 Hz'], ['HDMI 2 / VGA', '1920 × 1080']] },
      { title: 'Aufnahme & Analyse', rows: [['Aufnahme', '12 MP bei 20 fps · bis 8 MP bei 30 fps'], ['Wiedergabe', 'Bis 16 Kanäle'], ['Analyse', 'Person/Fahrzeug, Fisheye, Kennzeichen'], ['Alarmeingänge / -ausgänge', '8 / 4'], ['Audio', '64 IPC-Kanäle · Zweiwege-RCA']] },
      { title: 'Netzwerk & Speicher', rows: [['Netzwerk', '2× RJ45 Gigabit'], ['Interner Speicher', '8× SATA bis je 8 TB'], ['Erweiterung', '2× eSATA'], ['RAID', '0 / 1 / 5 / 6 / 10'], ['Backup', 'USB / Netzwerk']] },
      { title: 'Allgemein', rows: [['USB', '2× USB 2.0 · 1× USB 3.0'], ['RS485', 'Vollduplex'], ['Stromversorgung', 'ATX 250 W'], ['Leistungsaufnahme', '≤ 30 W ohne HDD'], ['Temperatur', '−10 °C bis +50 °C'], ['Abmessungen', '445 × 436 × 90 mm']] },
    ],
    schema: [['IP-Kanäle', '64 bis 12 MP'], ['Bandbreite', '320 Mbps'], ['RAID', '0 / 1 / 5 / 6 / 10'], ['Speicher', '8× SATA + 2× eSATA'], ['Ausgabe', '4K bei 60 Hz'], ['Analyse', 'Kennzeichen, Person, Fahrzeug']],
    footnotes: recorderNotes,
    cta: 'Wir planen RAID-Level, Speicherkapazität, Ausfallreserve, Bandbreite und Leitstellenansichten für Ihre Enterprise-Anlage.',
  }),

  'fr-8x': makeProduct({
    slug: 'fr-8x', name: 'FR-8X', category: '8-Kanal Hybrid-XVR',
    metaTitle: 'FTronics FR-8X: 8-Kanal Hybrid-XVR für Analog & IP',
    metaDescription: 'FTronics FR-8X Hybrid-XVR mit 8× BNC für TVI/AHD/CVI, 8 IP-Kanälen erweiterbar auf 16, 4K HDMI, H.265, KI-Personenerkennung und 8 TB SATA.',
    promise: 'Hybrid-XVR für TVI, AHD, CVI und IP mit 4K-Ausgabe und schrittweiser Systemmigration.',
    highlights: [
      ['Bestand behalten, IP ergänzen.', 'Acht BNC-Eingänge und IP-Kanäle führen analoge und digitale Kameras in einem Rekorder zusammen.'],
      ['Bis zu 16 IP-Kanäle.', 'Der Hybridbetrieb lässt sich für eine schrittweise Modernisierung erweitern.'],
      ['4K HDMI und H.265.', 'Scharfe Ausgabe und effiziente Kompression modernisieren auch gemischte Anlagen.'],
      ['Person, PIR und aktive Alarme.', 'E-Mail, Push, Sirene und Rot/Blau-Licht können auf bestätigte Ereignisse reagieren.'],
    ],
    positioning: { eyebrow: 'Hybrid-Migration', title: 'Modernisieren, ohne funktionierende Kameras sofort zu ersetzen.', text: 'Der FR-8X ist für kleine Unternehmen, Einzelhandel, Büros und Wohngebäude mit bestehender Koaxverkabelung gedacht. TVI, AHD, CVI und IP laufen parallel, sodass eine Anlage in planbaren Etappen auf IP umgestellt werden kann.' },
    core: { eyebrow: '8× BNC + IP', title: 'Alte und neue Signalwelten in einem Gerät.', text: 'Acht BNC-Eingänge akzeptieren TVI, AHD und CVI. Acht IP-Kanäle stehen zusätzlich bereit und lassen sich auf bis zu sechzehn erweitern.' },
    intelligence: { eyebrow: 'Aktive Ereigniskette', title: 'Erkennung führt direkt zu Alarm und Benachrichtigung.', text: 'Personenerkennung, PIR-Bewegung, Rot/Blau-Licht, Sirene, E-Mail und Push bilden eine durchgängige Reaktion vom Ereignis bis zum Nutzer.', cards: [
      ['Personenerkennung', 'Personenereignisse werden gezielter von allgemeiner Bewegung getrennt.'],
      ['PIR-Verifikation', 'Wärmebewegung ergänzt die Bildanalyse bei kompatiblen Kameras.'],
      ['Alarmaktionen', 'Sirene, Licht, E-Mail und Push lassen sich als konkrete Reaktion koppeln.'],
    ] },
    proofPanel: { eyebrow: 'Migrationsplattform', title: 'Vier Kamerawelten, ein Rekorder.', lead: 'Koaxbestand und IP-Ausbau werden in derselben Betriebsoberfläche zusammengeführt.', subhead: 'Schrittweise statt radikal ersetzen.', text: 'Vorhandene Leitungen und Kameras können weiterarbeiten, während neue IP-Kanäle nach Bedarf ergänzt werden.', facts: [['8×', 'BNC-Eingänge'], ['8 → 16', 'IP-Kanäle'], ['8 TB', 'SATA maximal']] },
    resilience: { eyebrow: 'Bestandsanlagen', title: 'Für planbare Modernisierung im laufenden Betrieb.', text: 'Gigabit-Netzwerk, USB 3.0, 4K-HDMI und ein kompakter 260-mm-Formfaktor erleichtern den Austausch vorhandener Rekorder, ohne das gesamte Kameranetz neu aufzubauen.' },
    specGroups: [
      { title: 'Video & Eingänge', rows: [['Kompression', 'H.265 High Profile'], ['BNC-Eingänge', '8× TVI / AHD / CVI'], ['IP-Eingänge', '8 · erweiterbar auf 16'], ['HDMI', '3840 × 2160'], ['VGA', '1920 × 1080'], ['CVBS', 'BNC']] },
      { title: 'Aufnahme & Analyse', rows: [['Auflösung', 'Bis 4K'], ['4K-Framerate', '6 / 7 fps'], ['Wiedergabe', '8 Kanäle gleichzeitig'], ['Smart Events', 'Person, PIR, Rot/Blau, Sirene'], ['Zweiwege-Audio', 'Kanal 1']] },
      { title: 'Netzwerk & Speicher', rows: [['Netzwerk', '1× RJ45 Gigabit'], ['Festplatte', '1× SATA bis 8 TB'], ['USB', '1× USB 2.0 · 1× USB 3.0'], ['Bitrate', '32 kbps – 5 Mbps']] },
      { title: 'Allgemein', rows: [['Stromversorgung', '12 V DC'], ['Leistungsaufnahme', '≤ 15 W ohne HDD'], ['Temperatur', '−10 °C bis +55 °C'], ['Abmessungen', '260 × 240 × 48 mm']] },
    ],
    schema: [['BNC-Kanäle', '8'], ['IP-Kanäle', '8 · bis 16'], ['Standards', 'TVI / AHD / CVI / IP'], ['HDMI', '4K'], ['Speicher', '1× SATA bis 8 TB'], ['KI', 'Personenerkennung']],
    footnotes: recorderNotes,
    cta: 'Wir erfassen Kamerastandards, Koaxbestand, IP-Ausbau, Festplattengröße und Alarmwege für eine sichere Migration.',
  }),

  'fs-30': makeProduct({
    slug: 'fs-30', name: 'FS-30', category: 'IP-Hornlautsprecher',
    metaTitle: 'FTronics FS-30: 30-W-IP-Hornlautsprecher mit PoE',
    metaDescription: 'FTronics FS-30 IP-Hornlautsprecher mit 30 W, maximal 130 dBSPL, PoE IEEE 802.3at, Zweiwege-Audio, 64 MB Speicher, 100 Audiodateien und IP66.',
    promise: '30-W-IP-Hornlautsprecher für Alarmdurchsagen, Zweiwege-Audio und direkte NVR-Kopplung.',
    highlights: [
      ['Sprache über große Flächen verständlich ausgeben.', '30 W Nennleistung und Horngeometrie sind für Lager, Parkplätze, Zufahrten und Industrieflächen ausgelegt.'],
      ['Bis 130 dBSPL.', 'Hohe Schalldruckreserve adressiert laute Außen- und Produktionsumgebungen.'],
      ['Alarm direkt aus dem Sicherheitssystem.', 'NVR-Kopplung, Netzwerkprotokolle und zwei Alarmeingänge binden Durchsagen in Ereignisketten ein.'],
      ['PoE+. IP66. 100 Audiodateien.', 'Ein Kabel kann Daten und Energie führen; lokale Dateien ermöglichen wiederholbare, mehrsprachige Ansagen.'],
    ],
    positioning: { eyebrow: 'Akustische Reaktion', title: 'Sicherheit wird hörbar, wenn Bilder allein nicht reichen.', text: 'Die FS-30 ergänzt Videoüberwachung um Live-Durchsage, gespeicherte Warnung und Zweiwege-Audio. Sie ist für Industrie, Lager, Parkplätze, Zufahrten und Gewerbeflächen gedacht, in denen Ereignisse vor Ort klar und sofort adressiert werden müssen.' },
    core: { eyebrow: '30 W · 130 dBSPL', title: 'Hohe Sprachreserve in lauter Umgebung.', text: 'Der Frequenzgang von 300 Hz bis 12,5 kHz priorisiert Sprachverständlichkeit. Ein eingebautes Mikrofon mit 100 Hz bis 8 kHz ermöglicht Rückkanal und akustische Verifikation.' },
    intelligence: { eyebrow: 'NVR- und Netzwerk-Integration', title: 'Durchsagen werden Teil der Alarmkette.', text: 'ONVIF, RTSP, RTP und LAPI binden den Lautsprecher ein. Bis zu 100 MP3- oder WAV-Dateien können lokal gespeichert und ereignisabhängig abgespielt werden.', cards: [
      ['Alarmdurchsage', 'Vordefinierte Audiodateien reagieren reproduzierbar auf gekoppelte Sicherheitsereignisse.'],
      ['Zweiwege-Audio', 'Eingebautes Mikrofon und Lautsprecher ermöglichen Live-Kommunikation mit dem überwachten Bereich.'],
      ['38 Sprachen', 'Mehrsprachige Ansagen können für Besucher, Mitarbeitende und Notfallszenarien vorbereitet werden.'],
    ] },
    proofPanel: { eyebrow: 'Audioleistung', title: 'Leistung, Speicher und Vernetzung in einem Horn.', lead: 'Die FS-30 verbindet akustische Reichweite mit einer direkt steuerbaren IP-Plattform.', subhead: 'Von der Live-Durchsage bis zur automatischen Warnung.', text: 'Lokale Audiodateien, Zweiwege-Audio und Netzwerksteuerung decken spontane und standardisierte Kommunikation ab.', facts: [['30 W', 'Nennleistung'], ['130 dBSPL', 'Maximal'], ['100', 'Audiodateien']] },
    resilience: { eyebrow: 'Außen und Industrie', title: 'Für Wetter, Lärm und klare Montagewege.', text: 'IP66 und −30 °C bis +55 °C unterstützen Außenbereiche. PoE nach IEEE 802.3at oder 12/24 V DC bieten flexible Versorgung für Neu- und Bestandsinstallationen.' },
    specGroups: [
      { title: 'Audio', rows: [['Nennleistung', '30 W'], ['Maximaler Schalldruck', '130 dBSPL'], ['Frequenzgang', '300 Hz – 12,5 kHz'], ['Impedanz', '8 Ω'], ['Zweiwege-Audio', 'Ja'], ['Kompression', 'G.711U']] },
      { title: 'Mikrofon & Dateien', rows: [['Mikrofon', 'Eingebaut'], ['Mikrofon-Frequenzgang', '100 Hz – 8 kHz'], ['Formate', 'MP3 / WAV'], ['Speicher', '64 MB'], ['Dateien', 'Bis 100'], ['Sprachen', '38']] },
      { title: 'Netzwerk & Schnittstellen', rows: [['Protokolle', 'IPv4 / HTTP(S) / TLS / DNS / TCP / UDP / DHCP / SSH'], ['Schnittstellen', 'ONVIF / RTSP / RTP / LAPI'], ['Netzwerk', 'RJ45 10/100 Mbps'], ['Audio-Eingang', 'RCA'], ['Alarmeingänge', '2']] },
      { title: 'Allgemein', rows: [['Stromversorgung', 'PoE IEEE 802.3at · 24 V DC / 12 V DC'], ['Material', 'ABS-Kunststoff'], ['Temperatur', '−30 °C bis +55 °C'], ['Abmessungen', '282 × 205 × 285 mm'], ['Schutzklasse', 'IP66']] },
    ],
    schema: [['Nennleistung', '30 W'], ['Schalldruck', '130 dBSPL'], ['PoE', 'IEEE 802.3at'], ['Speicher', '64 MB / 100 Dateien'], ['Zweiwege-Audio', 'Ja'], ['Schutzklasse', 'IP66']],
    footnotes: ['* Der Wert 130 dBSPL aus der technischen Tabelle wurde gegenüber abweichender Hero-Werbecopy priorisiert.', '* Reichweite und Sprachverständlichkeit hängen von Montagehöhe, Hintergrundpegel, Reflexionen und Umgebungsgeometrie ab.'],
    cta: 'Wir planen Montagepunkt, Schalldruck, Ansagezonen, NVR-Ereignisse und Stromversorgung für eine verständliche Audioabdeckung.',
  }),

  /* Three models FT added on 2026-12-03 (revision 04: "Ayrı ürün sayfası
     açılabilecek üç model"). Copy follows FT's datasheets of 2026-12-02 only;
     manufacturer caveats stay in the footnotes. Product photos are the
     manufacturer's (YCX) from those datasheets; the scenes are generated. */
  'kennzeichenkamera': {
    slug: 'kennzeichenkamera', coreGround: 'rgb(198,200,207)', name: 'Kennzeichenkamera', displayName: 'Kennzeichen\u00ADkamera', model: '9443A3BH-LR', category: 'Kennzeichen-IP-Kamera',
    metaTitle: 'FTRONICS Kennzeichenkamera | 4 MP, 8–32 mm Motorzoom',
    metaDescription: 'FTRONICS Kennzeichenkamera (Modell 9443A3BH-LR): 4 MP, motorisierte 8–32-mm-Optik, Kennzeichenerkennung, 120 dB WDR, IP67 · IK10, PoE und NDAA-konform.',
    promise: 'Liest Kennzeichen vorbeifahrender Fahrzeuge an Zufahrten, Toren und Parkplätzen. Mit motorisierter 8–32-mm-Optik und 120 dB WDR.',
    images: { hero: '/kennzeichenkamera-hero.webp', core: '/kennzeichenkamera-core.webp', feature: '/kennzeichenkamera-feature.webp', weather: '/kennzeichenkamera-weather.webp', product: '/kennzeichenkamera-main.webp' },
    alts: {
      hero: 'Die FTRONICS Kennzeichenkamera an der Zufahrt eines Gewerbegebäudes mit Schranke',
      core: 'Nahaufnahme der Frontscheibe und Optik der Kennzeichenkamera',
      feature: 'Firmenzufahrt bei Nacht mit wartendem Fahrzeug an der Schranke',
      weather: 'Die Kennzeichenkamera an einem Tor bei starkem Regen',
      product: 'FTRONICS Kennzeichenkamera, Herstellerabbildung',
    },
    proofs: [
      { kind: 'dark', tall: true, img: '/kennzeichenkamera-feature.webp', pos: 'left center', alt: '', h: 'Kennzeichen an der Zufahrt erfassen.', p: 'Die Kamera erfasst Fahrzeugkennzeichen im eingestellten Bildausschnitt, laut Hersteller-Richtwert auf 7 bis 30 m.' },
      { kind: 'photo', img: '/kennzeichenkamera-proof-core.webp', alt: '', h: '8–32 mm, motorisiert.', p: 'Bildausschnitt und Fokus werden nach der Montage an die Zufahrt angepasst.' },
      { kind: 'photo', img: '/kennzeichenkamera-weather.webp', alt: '', h: 'IP67 · IK10.', p: 'Gehäuse gegen Wetter, Staub und mechanische Einwirkung an exponierten Zufahrten.' },
      { kind: 'dark', wide: true, img: '/kennzeichenkamera-proof-integration.webp', alt: '', h: 'PoE. NDAA-konform. CE.', p: 'Ein Netzwerkkabel für Daten und Strom, alternativ 12 V DC. Die Kamera wird mit einem kompatiblen Rekorder verbunden.' },
    ],
    positioning: { eyebrow: 'Zufahrten im Blick', title: 'Wer kommt aufs Gelände, und mit welchem Fahrzeug?', text: 'Die Kennzeichenkamera ist für Werkstore, Schranken, Parkplatzeinfahrten und Ladehöfe gedacht. Die motorisierte Optik holt die Fahrspur nah heran, 120 dB WDR hilft bei Gegenlicht und hellen Scheinwerfern. So entsteht an der Zufahrt ein Bild, auf dem Kennzeichen erfasst werden können, nicht nur ein Fahrzeugumriss.' },
    core: { eyebrow: '8–32 mm Motorzoom', title: 'Die Fahrspur nah heranholen.', text: 'Die Brennweite von 8 bis 32 mm wird motorisiert eingestellt, der Autofokus stellt scharf. 2592 × 1520 Pixel bei bis zu 25 Bildern pro Sekunde (50 Hz) bilden die Grundlage für die Kennzeichenerfassung.' },
    intelligence: {
      eyebrow: 'Kennzeichenerkennung', title: 'Fahrzeuge an der Zufahrt erfassen.',
      text: 'Die Kamera liest Nummernschilder vorbeifahrender Fahrzeuge im eingestellten Bildausschnitt. Wie die Ereignisse weiterverarbeitet werden, hängt vom verbundenen Rekorder und der Konfiguration ab.',
      cards: [
        { h: 'Kennzeichenerkennung', p: 'Erfasst Fahrzeugkennzeichen im eingestellten Bildausschnitt, laut Hersteller-Richtwert auf 7 bis 30 m.', img: '/kennzeichenkamera-feature-plate.webp', alt: 'Kameraansicht: ein Fahrzeug an einer Schranke, das Kennzeichen ist mit einem roten Rahmen markiert' },
        { h: '8–32-mm-Motorzoom', p: 'Der Bildausschnitt wird auf die Fahrspur zugeschnitten, auch wenn das Tor weiter entfernt liegt.', img: '/kennzeichenkamera-feature-zoom.webp', alt: 'Kameraansicht mit Zoom: ein Transporter auf einer Zufahrtsstraße ist rot markiert' },
        { h: 'Gegenlichtausgleich', p: '120 dB WDR laut Hersteller hilft bei Scheinwerfern und starkem Gegenlicht.', img: '/kennzeichenkamera-feature-wdr.webp', alt: 'Kameraansicht bei Nacht: ein Fahrzeug mit Scheinwerfern, der Kennzeichenbereich ist rot markiert' },
      ],
    },
    proofPanel: { eyebrow: 'Für Zufahrten geplant', title: 'Optik, Erkennung und Gehäuse in einem Gerät.', lead: 'Montagehöhe, Abstand und Winkel zur Fahrspur bestimmen, wie gut Kennzeichen erfasst werden.', subhead: 'Den Montagepunkt planen wir mit.', text: 'Bei der Begehung legen wir Abstand, Höhe und Bildausschnitt fest, damit die Kennzeichen im Bild groß genug erscheinen.', facts: [['8–32 mm', 'Motorisierte Optik'], ['7–30 m', 'Erkennung (Herstellerangabe)'], ['120 dB', 'WDR']] },
    resilience: { eyebrow: 'Draußen an der Zufahrt', title: 'Für Wetter und exponierte Montage.', text: 'IP67 schützt gegen Staub und Wasser, IK10 gegen mechanische Einwirkung. Gespeichert wird laut Hersteller auf microSD bis 256 GB oder im Netzwerk, die Versorgung erfolgt per PoE oder 12 V DC.' },
    specGroups: [
      { title: 'Kamera & Bild', rows: [['Auflösung', '4 MP · 2592 × 1520'], ['Hauptstream', 'Bis 25 Bilder/s (50 Hz) · 30 Bilder/s (60 Hz)'], ['WDR', '120 dB'], ['Videocodecs', 'H.264 / H.265']] },
      { title: 'Optik & Erkennung', rows: [['Objektiv', '8–32 mm, motorisiert, Autofokus'], ['Kennzeichenerkennung', 'Ja · Hersteller-Richtwert 7–30 m bei 8–32 mm']] },
      { title: 'Anschlüsse & Speicher', rows: [['Speicher', 'microSD bis 256 GB · Netzwerkspeicher'], ['Audio', 'Je 1 Ein- und Ausgang'], ['Alarm', 'Je 1 Ein- und Ausgang'], ['Versorgung', 'PoE / 12 V DC']] },
      { title: 'Allgemein', rows: [['Gehäuseschutz', 'IP67 · IK10'], ['Kennzeichnung', 'CE · NDAA-konform']] },
    ],
    schema: [['Auflösung', '4 MP · 2592 × 1520'], ['Objektiv', '8–32 mm motorisiert'], ['Kennzeichenerkennung', 'Ja'], ['WDR', '120 dB'], ['Schutzklasse', 'IP67 · IK10'], ['Versorgung', 'PoE / 12 V DC']],
    datasheet: '/assets/FTRONICS_9443A3BH-LR.pdf',
    footnotes: [
      '* Die Kennzeichenerkennung hängt von Montagehöhe, Abstand, Winkel zur Fahrspur, Geschwindigkeit und Beleuchtung ab. 7–30 m ist ein Richtwert des Herstellers.',
      '* Auflösung gemäß Herstellerdatenblatt zum Modellcode. Maßgeblich für Projektierung und Inbetriebnahme ist das offizielle Datenblatt.',
      '* Produktabbildung: Herstellerabbildung (YCX).',
    ],
    cta: 'Wir prüfen Zufahrt, Abstand, Montagehöhe und Beleuchtung und planen die Kennzeichenkamera so, dass die Kennzeichen gut im Bild landen.',
  },

  'fisheye-kamera': {
    slug: 'fisheye-kamera', coreGround: 'rgb(191,191,202)', name: 'Fisheye-Kamera', model: 'N798FHD05', category: '360° Fisheye IP-Kamera',
    metaTitle: 'FTRONICS Fisheye-Kamera | 4K, 360°, 0,98 mm',
    metaDescription: 'FTRONICS Fisheye-Kamera (Modell N798FHD05): 4K-360°-Kamera mit 0,98-mm-Optik, Sony IMX415, Personenerkennung, Linien- und Bereichsregeln, Zwei-Wege-Audio, IP65.',
    promise: 'Eine Kamera für den ganzen Raum: 4K-Rundumsicht mit 0,98-mm-Fisheye-Optik, Personenerkennung und Zwei-Wege-Audio.',
    images: { hero: '/fisheye-kamera-hero.webp', core: '/fisheye-kamera-core.webp', feature: '/fisheye-kamera-feature.webp', weather: '/fisheye-kamera-weather.webp', product: '/fisheye-kamera-main.webp' },
    alts: {
      hero: 'Die FTRONICS Fisheye-Kamera an der Decke einer hellen Verkaufsfläche',
      core: 'Nahaufnahme der Fisheye-Optik',
      feature: 'Halle bei Nacht mit einer Person im Gang und der Kamera an der Decke',
      weather: 'Die Fisheye-Kamera unter einem Vordach bei Regen',
      product: 'FTRONICS Fisheye-Kamera, Herstellerabbildung',
    },
    proofs: [
      { kind: 'dark', tall: true, img: '/fisheye-kamera-feature.webp', pos: 'center center', alt: '', h: '360° aus einer Kamera.', p: 'Bei passender Deckenmontage erfasst die Fisheye-Optik den ganzen Raum statt eines Ausschnitts.' },
      { kind: 'photo', img: '/fisheye-kamera-proof-core.webp', alt: '', h: 'Sony IMX415 in 4K.', p: '3840 × 2160 Pixel (8 MP) geben dem Rundumbild genug Details für große Räume.' },
      { kind: 'photo', img: '/fisheye-kamera-weather.webp', alt: '', h: 'IP65.', p: 'Geschützt gegen Staub und Strahlwasser, etwa in Hallen und unter Vordächern.' },
      { kind: 'dark', wide: true, img: '/fisheye-kamera-proof-integration.webp', alt: '', h: 'PoE. NDAA-konform. CE.', p: 'Ein Netzwerkkabel für Daten und Strom, alternativ 12 V DC.' },
    ],
    positioning: { eyebrow: 'Ganzer Raum statt Ausschnitt', title: 'Eine Kamera an der Decke, der ganze Raum im Bild.', text: 'Die Fisheye-Kamera ist für Verkaufsflächen, Lager, Empfangsbereiche, Büros und Hallen gedacht, in denen sonst oft mehrere Kameras nötig wären. Die 0,98-mm-Optik bildet bei Deckenmontage einen Rundumblick ab. Die Analyse wertet Personen und Fahrzeuge als getrennte Zieltypen aus und meldet Linien- und Bereichsereignisse.' },
    core: { eyebrow: '0,98 mm Fisheye', title: 'Rundumsicht mit einem Objektiv.', text: 'Die feste 0,98-mm-Optik und der Sony-IMX415-Sensor liefern ein 4K-Bild mit 3840 × 2160 Pixeln. Infrarot unterstützt die Nachtsicht laut Hersteller auf etwa 10 bis 20 m.' },
    intelligence: {
      eyebrow: 'KI-Videoanalyse', title: 'Personen, Linien und Bereiche im Rundumbild.',
      text: 'Die Kamera erfasst Personen als Zieltyp, ohne sie zu identifizieren, und meldet Linienübertritte sowie das Betreten, Verlassen und Eindringen in definierte Bereiche. Die Gesichtsdetektion erkennt Gesichter im Bild, nicht die Identität einer Person.',
      cards: [
        { h: 'Personenerkennung', p: 'Personen werden als eigener Zieltyp erfasst, ohne sie zu identifizieren.', img: '/fisheye-kamera-feature-person.webp', alt: 'Rundumbild einer Verkaufsfläche von oben, drei Personen sind rot markiert' },
        { h: 'Linienübertritt', p: 'Eine virtuelle Linie, etwa vor dem Eingang, meldet, wenn sie überschritten wird.', img: '/fisheye-kamera-feature-line.webp', alt: 'Rundumbild eines Eingangs von oben mit roter Linie und einer Person, die sie überschreitet' },
        { h: 'Bereiche überwachen', p: 'Betreten, Verlassen und Eindringen in definierte Zonen werden als Ereignis gemeldet.', img: '/fisheye-kamera-feature-zone.webp', alt: 'Rundumbild einer Halle bei Nacht mit rot markiertem Bereich und einer Person darin' },
      ],
    },
    proofPanel: { eyebrow: 'Montage an der Decke', title: 'Ein Montagepunkt für den ganzen Raum.', lead: 'Wie viel die Fisheye-Kamera abdeckt, hängt von Deckenhöhe und Raumform ab.', subhead: 'Rundumbild mit Ton.', text: 'Mikrofon und Lautsprecher sind integriert. So kann im überwachten Raum auch gesprochen werden, etwa für eine Durchsage.', facts: [['360°', 'Rundumsicht'], ['4K', '3840 × 2160'], ['10–20 m', 'IR laut Hersteller']] },
    resilience: { eyebrow: 'Innen und unter Vordächern', title: 'Für Flächen, Hallen und geschützte Außenbereiche.', text: 'IP65 schützt gegen Staub und Strahlwasser. Die Versorgung erfolgt per PoE oder 12 V DC, Bild und Ton laufen über dasselbe Netzwerkkabel.' },
    specGroups: [
      { title: 'Kamera & Bild', rows: [['Auflösung', '4K · 3840 × 2160 (8 MP)'], ['Sensor', 'Sony IMX415'], ['Videocodecs', 'H.264 / H.265']] },
      { title: 'Optik & Nachtsicht', rows: [['Objektiv', '0,98 mm, fest · 360°-Fisheye'], ['Nachtsicht', 'Infrarot · ca. 10–20 m (Herstellerangabe)']] },
      { title: 'Analyse & Audio', rows: [['Analyse', 'Personen, Fahrzeuge, Linien- und Zonenereignisse'], ['Bereichsregeln', 'Betreten, Verlassen, Eindringen'], ['Gesichtsdetektion', 'Ja · keine Identifizierung'], ['Audio', 'Zwei-Wege-Audio · Mikrofon und Lautsprecher']] },
      { title: 'Allgemein', rows: [['Versorgung', 'PoE / 12 V DC'], ['Gehäuseschutz', 'IP65'], ['Kennzeichnung', 'CE · NDAA-konform']] },
    ],
    schema: [['Auflösung', '4K · 3840 × 2160'], ['Objektiv', '0,98 mm Fisheye, 360°'], ['Sensor', 'Sony IMX415'], ['Audio', 'Zwei-Wege-Audio'], ['Schutzklasse', 'IP65'], ['Versorgung', 'PoE / 12 V DC']],
    datasheet: '/assets/FTRONICS_N798FHD05.pdf',
    footnotes: [
      '* Gesichtsdetektion erkennt Gesichter im Bild, nicht die Identität der Person.',
      '* Bei individuell aktiviertem drittem Videostream können Gesichtsdetektion und Bereichsschutz laut Hersteller entfallen.',
      '* Abdeckung und IR-Reichweite hängen von Deckenhöhe, Raumform und Beleuchtung ab.',
      '* Produktabbildung: Herstellerabbildung (YCX).',
    ],
    cta: 'Wir prüfen Deckenhöhe, Raumform und Montagepunkt und sagen Ihnen, ob eine Fisheye-Kamera mehrere Einzelkameras ersetzen kann.',
  },

  'poe-nvr-4-kanal': {
    slug: 'poe-nvr-4-kanal', coreGround: 'rgb(193,197,208)', name: '4-Kanal-PoE-NVR', model: 'NVR3104-P4-V3-IQ', category: 'PoE-Netzwerkrekorder',
    ctaTitle: 'Passt der 4-Kanal-PoE-NVR zu Ihrem Objekt?',
    metaTitle: 'FTRONICS 4-Kanal-PoE-NVR | Netzwerkrekorder bis 12 MP',
    metaDescription: 'FTRONICS 4-Kanal-Netzwerkrekorder (Modell NVR3104-P4-V3-IQ) mit integrierten PoE-Ausgängen, Aufzeichnung bis 12 MP, 4K-HDMI und 1 × SATA bis 10 TB.',
    promise: 'Kompakter Rekorder für bis zu vier IP-Kameras, mit integrierten PoE-Ausgängen, 4K-HDMI und einer Festplatte bis 10 TB.',
    images: { hero: '/poe-nvr-4-kanal-hero.webp', core: '/poe-nvr-4-kanal-core.webp', feature: '/poe-nvr-4-kanal-feature.webp', weather: '/poe-nvr-4-kanal-weather.webp', product: '/poe-nvr-4-kanal-main.webp' },
    alts: {
      hero: 'Der FTRONICS 4-Kanal-PoE-NVR auf einem Regal in einem hellen Büro',
      core: 'Rückseite des Rekorders mit angeschlossenen Netzwerkkabeln',
      feature: 'Monitor mit vier Kamerabildern und dem Rekorder auf dem Schreibtisch',
      weather: 'Der Rekorder in einem aufgeräumten Technikschrank',
      product: 'FTRONICS 4-Kanal-PoE-NVR, Herstellerabbildung',
    },
    proofs: [
      { kind: 'dark', tall: true, img: '/poe-nvr-4-kanal-feature.webp', pos: 'center center', alt: '', h: 'Vier Kameras, ein Rekorder.', p: 'Bis zu vier IP-Kameras werden zentral aufgezeichnet, mit bis zu 12 MP je Stream.' },
      { kind: 'photo', img: '/poe-nvr-4-kanal-proof-core.webp', alt: '', h: 'Eine Festplatte bis 10 TB.', p: '1 × SATA für den Videospeicher. Größe und Aufbewahrungsdauer wählen wir passend zum Projekt.' },
      { kind: 'photo', img: '/poe-nvr-4-kanal-weather.webp', alt: '', h: 'Für den Dauerbetrieb.', p: 'Kompakt genug für Technikschrank, Büro oder Lagerregal.' },
      { kind: 'dark', wide: true, img: '/poe-nvr-4-kanal-proof-integration.webp', alt: '', h: 'PoE direkt am Rekorder.', p: 'Integrierte PoE-Ausgänge versorgen die Kameras über das Netzwerkkabel. Bei kleinen Anlagen entfällt ein separater PoE-Switch.' },
    ],
    positioning: { eyebrow: 'Kleine Anlagen', title: 'Vier Kameras, ein Gerät, kein Extra-Switch.', text: 'Der 4-Kanal-PoE-NVR ist für kleine Läden, Praxen, Büros, Werkstätten und Wohnhäuser gedacht. Die Kameras werden direkt am Rekorder angeschlossen und über das Netzwerkkabel mit Strom versorgt. Aufgezeichnet wird lokal auf einer Festplatte, das Livebild läuft über HDMI bis 4K.' },
    core: { eyebrow: 'Integrierte PoE-Ausgänge', title: 'Strom und Daten über ein Kabel.', text: 'Jede Kamera hängt mit einem Netzwerkkabel am Rekorder. Die Eingangsbandbreite von 80 Mbit/s ist für die vier Kamerakanäle ausgelegt. Der Rekorder selbst wird mit 48 V DC versorgt.' },
    intelligence: {
      eyebrow: 'Aufzeichnen und ansehen', title: 'Livebild, Wiedergabe und Speicher an einem Ort.',
      text: 'Der Rekorder zeichnet Videostreams bis 12 MP auf, zeigt das Livebild über HDMI bis 3840 × 2160 bei 30 Hz und speichert auf einer SATA-Festplatte.',
      cards: [
        { h: 'PoE für die Kameras', p: 'Die integrierten PoE-Ausgänge versorgen die angeschlossenen Kameras direkt über das Netzwerkkabel.', img: '/poe-nvr-4-kanal-feature-poe.webp', alt: 'Netzwerkkabel an den PoE-Anschlüssen des Rekorders, rot markiert' },
        { h: '4K am Monitor', p: 'HDMI-Ausgabe bis 3840 × 2160 bei 30 Hz für Livebild und Wiedergabe.', img: '/poe-nvr-4-kanal-feature-4k.webp', alt: 'Monitor mit vier Kamerabildern, ein Bild rot markiert, darunter der Rekorder' },
        { h: 'Speicher nach Bedarf', p: '1 × SATA bis 10 TB. Festplatte und Aufbewahrungsdauer wählen wir passend zum Projekt.', img: '/poe-nvr-4-kanal-feature-storage.webp', alt: 'Festplatte neben dem geöffneten Rekorder, der Laufwerksschacht rot markiert' },
      ],
    },
    proofPanel: { eyebrow: 'Systemgröße', title: 'Passend für überschaubare Anlagen.', lead: 'Vier Kanäle, ein Festplattenschacht und PoE im Gerät bilden ein kompaktes System.', subhead: 'Klein, aber vollständig.', text: 'Für die Aufzeichnung brauchen Sie neben Kameras, Kabeln und Festplatte kein zusätzliches PoE-Gerät.', facts: [['4', 'IP-Kanäle'], ['12 MP', 'Aufzeichnung bis'], ['10 TB', 'SATA maximal']] },
    resilience: { eyebrow: 'Lokale Aufzeichnung', title: 'Ihre Aufnahmen bleiben im Haus.', text: 'Gespeichert wird auf der Festplatte im Rekorder. Die nutzbare Kapazität hängt laut Hersteller auch von der Umgebungstemperatur ab, deshalb gehört der Rekorder an einen gut belüfteten Platz im Innenbereich.' },
    specGroups: [
      { title: 'Kanäle & Aufzeichnung', rows: [['IP-Kanäle', '4'], ['Aufzeichnung', 'Bis 12 MP'], ['Bandbreite ein / aus', '80 / 80 Mbit/s'], ['HDMI', 'Bis 3840 × 2160 bei 30 Hz']] },
      { title: 'Speicher & PoE', rows: [['Festplatte', '1 × SATA, bis 10 TB je Laufwerk'], ['PoE', 'Integrierte PoE-Ausgänge']] },
      { title: 'Allgemein', rows: [['Versorgung', '48 V DC'], ['Gehäuseschutz', 'IP00 · Innenbereich'], ['Kennzeichnung', 'CE']] },
    ],
    schema: [['IP-Kanäle', '4'], ['Aufzeichnung', 'Bis 12 MP'], ['HDMI', '4K bei 30 Hz'], ['Festplatte', '1 × SATA bis 10 TB'], ['PoE', 'Integriert'], ['Versorgung', '48 V DC']],
    datasheet: '/assets/FTRONICS_NVR3104-P4-V3-IQ.pdf',
    footnotes: [
      ...recorderNotes,
      '* Dieses Modell benötigt 48 V DC. Vor dem Anschluss Geräteetikett und Netzteil abgleichen.',
      '* Die maximal nutzbare Festplattenkapazität hängt laut Hersteller auch von der Umgebungstemperatur ab.',
      '* Produktabbildung: Herstellerabbildung (YCX).',
    ],
    cta: 'Wir planen Kameras, Kabelwege, Festplatte und Aufbewahrungsdauer und richten den Rekorder vor Ort ein.',
  },
}
