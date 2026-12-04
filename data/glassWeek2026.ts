export type GlassWeekLang='it'|'en'|'de'|'fr'|'es'|'zh';

type Section={title:string;text:string};
type Pick={name:string;text:string;zone:string;note?:string};

export type GlassWeekContent={
  lang:GlassWeekLang;
  seoTitle:string;
  metaDescription:string;
  primaryKeyword:string;
  h1:string;
  category:string;
  eventDate:string;
  imageAlt:string;
  heroSubtitle:string;
  lead:string;
  sections:Section[];
  picksTitle:string;
  picksIntro:string;
  picks:Pick[];
  planTitle:string;
  planText:string;
  muranoCta:string;
  muranoHref:string;
  tipLabel:string;
  tip:string;
  officialLabel:string;
  officialNote:string;
  officialButton:string;
  officialHref:string;
  relatedEyebrow:string;
  relatedTitle:string;
  homoFaberLabel:string;
  homoFaberHref:string;
  biennaleLabel:string;
  biennaleHref:string;
  backLabel:string;
  journalHref:string;
  homeLabel:string;
  homeHref:string;
  journalLabel:string;
};

export const glassWeek2026:Record<GlassWeekLang,GlassWeekContent>={
  it:{
    lang:'it',
    seoTitle:'The Venice Glass Week 2026: eventi, Murano e cosa vedere',
    metaDescription:"The Venice Glass Week 2026 si è svolta dal 12 al 20 settembre con oltre 200 eventi. Edizione conclusa, premi e guida agli appuntamenti a Murano.",
    primaryKeyword:'The Venice Glass Week 2026',
    h1:'The Venice Glass Week 2026: eventi, Murano e cosa vedere',
    category:'Arte & Cultura',
    eventDate:'12–20 SETTEMBRE 2026',
    imageAlt:'The Venice Glass Week 2026, festival del vetro tra Venezia e Murano',
    heroSubtitle:'Dal 12 al 20 settembre: oltre 200 appuntamenti dedicati al vetro di Murano, tra mostre, fornaci, HUB e installazioni nel cuore di Venezia.',
    lead:"The Venice Glass Week 2026 si è svolta dal 12 al 20 settembre tra Venezia, Mestre e Murano. In questa guida trovi le mostre, i laboratori, i protagonisti e i risultati della decima edizione, ormai conclusa.",
    sections:[
      {title:'La decima edizione: 12–20 settembre 2026',text:'Fondato nel 2017 per promuovere l’arte del vetro, il festival ha raggiunto la decima edizione nel 2026. Dal 12 al 20 settembre gli eventi si sono svolti tra Venezia, Mestre e Murano, tra patrimonio storico, design e artigianato.'},
      {title:'Oltre 200 eventi tra Venezia, Mestre e Murano',text:'L’edizione 2026 ha riunito oltre 200 appuntamenti, il programma più ampio della sua storia: mostre, installazioni, talk, visite guidate, workshop, dimostrazioni e iniziative speciali nelle tre località.'},
      {title:'Murano e la tradizione del vetro',text:'Murano resta il cuore simbolico della Glass Week. Le fornaci, gli atelier e le realtà culturali dell’isola permettono di vedere come l’arte del vetro muranese continui a evolversi, mettendo in dialogo tecniche storiche, design e sperimentazione contemporanea.'},
      {title:'The Venice Glass Week HUB e HUB Under35',text:'The Venice Glass Week HUB by Generali è stato ospitato per la prima volta a Palazzo Morosini, in Campo Santo Stefano. HUB Under35 si è svolto alla Fondazione Bevilacqua La Masa – Galleria di Piazza San Marco, con 39 artisti internazionali e 52 opere, a ingresso gratuito senza prenotazione.'},
      {title:'Dopo la Glass Week: Murano Illumina il Mondo è proseguito fino al 1° novembre',text:'La Glass Week si è conclusa il 20 settembre, mentre Murano Illumina il Mondo è proseguito fino al 1° novembre 2026 sotto le Procuratie Vecchie in Piazza San Marco. Dodici installazioni luminose hanno unito artisti internazionali e vetrerie muranesi. Il Comune aveva previsto visite guidate gratuite il 6, 8, 13, 15, 20, 22, 27 e 29 ottobre, in genere dalle 10:00 alle 12:00, con lingue e prenotazioni variabili. Il ritrovo era sul lato del Caffè Lavena.'}
    ],
    picksTitle:'Tre progetti da ricordare della Glass Week 2026',
    picksIntro:'Questi tre progetti rappresentano installazioni, giovani artisti e fornaci di Murano dell’edizione conclusa. Non sono attività attualmente prenotabili.',
    picks:[
      {name:'Murano Illumina il Mondo',text:'Il progetto simbolo del 2026 ha presentato dodici installazioni luminose sotto le Procuratie Vecchie, in dialogo con l’architettura di Piazza San Marco.',zone:'Zona: Piazza San Marco – Procuratie Vecchie'},
      {name:'The Venice Glass Week HUB Under35',text:'HUB Under35 ha riunito 39 artisti internazionali e 52 opere in centro a Venezia, raccontando una nuova generazione dell’arte del vetro.',zone:'Zona: San Marco – Fondazione Bevilacqua La Masa',note:'Ingresso gratuito nel 2026 · senza prenotazione'},
      {name:'L’Anima dell’Onda, 2026',text:'Alla Fornace Wave Murano Glass, cinque totem monumentali hanno combinato canne di vetro, metallo, luce e riflessi ispirati alla laguna.',zone:'Zona: Murano – Fornace Wave Murano Glass',note:'Ingresso gratuito nel 2026 · senza prenotazione'}
    ],
    planTitle:'Come era organizzata l’edizione 2026',
    planText:'Nel 2026 gli eventi erano distribuiti fra Venezia, Mestre e Murano. Questo è un archivio storico, non un calendario attivo. Per visitare Murano in qualsiasi stagione, dedica all’isola almeno mezza giornata.',
    muranoCta:'Vuoi dedicare una giornata a Murano? Leggi la nostra guida completa all’isola. →',
    muranoHref:'/guide/murano',
    tipLabel:'Il consiglio di Marghera Venice Apartments',
    tip:'La Glass Week 2026 è conclusa, ma Murano merita una visita tutto l’anno. Verifica gli orari attuali delle fornaci visitabili e del Museo del Vetro.',
    officialLabel:'Informazioni ufficiali',
    officialNote:'Il sito ufficiale rimane il riferimento per gli archivi e le prossime edizioni. Date, orari e prenotazioni del programma 2026 non sono più validi per nuove visite.',
    officialButton:'The Venice Glass Week – sito ufficiale',
    officialHref:'https://theveniceglassweek.com/',
    relatedEyebrow:'Settembre a Venezia',
    relatedTitle:'Potrebbe interessarti anche',
    homoFaberLabel:'Homo Faber 2026',homoFaberHref:'/journal/homo-faber-2026',
    biennaleLabel:'Biennale Arte 2026',biennaleHref:'/journal/biennale-di-venezia',
    backLabel:'Torna al Journal',journalHref:'/journal',homeLabel:'Home',homeHref:'/',journalLabel:'Journal'
  },
  en:{
    lang:'en',
    seoTitle:'The Venice Glass Week 2026 | Murano Events & Visitor Guide',
    metaDescription:"The Venice Glass Week 2026 took place 12–20 September with over 200 events. Review its programme, Murano highlights and award winners.",
    primaryKeyword:'The Venice Glass Week 2026',
    h1:'The Venice Glass Week 2026: Murano events and visitor guide',
    category:'Art & Culture',eventDate:'12–20 SEPTEMBER 2026',
    imageAlt:'The Venice Glass Week 2026, a Venice glass festival with events in Murano',
    heroSubtitle:'More than 200 events across Venice, Mestre and Murano, from contemporary glass art to furnaces, studios and the festival’s flagship installation.',
    lead:"The Venice Glass Week 2026 took place from 12 to 20 September across Venice, Mestre and Murano. This archive explores its exhibitions, workshops, glassmaking demonstrations and award winners; the 2026 programme has ended.",
    sections:[
      {title:'The tenth edition: 12–20 September 2026',text:'Founded in 2017 to promote glassmaking, The Venice Glass Week celebrated its tenth edition in 2026. Events took place from 12 to 20 September across Venice, Mestre and Murano, connecting traditional craft with design and contemporary art.'},
      {title:'More than 200 Venice glass events',text:'The 2026 edition featured more than 200 events, the largest programme to date: exhibitions, installations, talks, guided visits, workshops, demonstrations and special projects.'},
      {title:'Murano glassmaking, past and present',text:'Murano remains the symbolic heart of the festival. Its furnaces, studios and cultural spaces show why Murano glass is more than a souvenir: centuries of specialist knowledge continue to meet international design, glass art and experimentation.'},
      {title:'The Venice Glass Week HUB and HUB Under35',text:'The Venice Glass Week HUB by Generali was hosted at Palazzo Morosini in Campo Santo Stefano. HUB Under35 took place at Fondazione Bevilacqua La Masa – Galleria di Piazza San Marco, featuring 52 works by 39 international artists; admission was free without reservation.'},
      {title:'After Glass Week: Murano Illumina il Mondo continued until 1 November',text:'Glass Week ended on 20 September, while Murano Illumina il Mondo continued until 1 November 2026 beneath the Procuratie Vecchie in St Mark’s Square. Twelve light installations brought international artists and Murano glassmakers together. The City scheduled free tours on 6, 8, 13, 15, 20, 22, 27 and 29 October, usually from 10:00 AM to 12:00 PM; languages and booking requirements varied. The meeting point was on the Caffè Lavena side.'}
    ],
    picksTitle:'Three highlights from Glass Week 2026',
    picksIntro:'These completed 2026 projects illustrate installations, emerging artists and Murano glassmaking. They are historical highlights, not currently bookable events.',
    picks:[
      {name:'Murano Illumina il Mondo',text:'The flagship 2026 project presented twelve light installations beneath the Procuratie Vecchie, setting Murano glass in dialogue with St Mark’s Square.',zone:'Area: St Mark’s Square – Procuratie Vecchie'},
      {name:'The Venice Glass Week HUB Under35',text:'HUB Under35 displayed 52 works by 39 international artists, highlighting emerging approaches to glass art.',zone:'Area: San Marco – Fondazione Bevilacqua La Masa',note:'Free admission in 2026 · no reservation required'},
      {name:'L’Anima dell’Onda, 2026',text:'At the Wave Murano Glass furnace, five monumental totems combined glass canes, metal, light and lagoon-inspired reflections.',zone:'Area: Murano – Wave Murano Glass furnace',note:'Free admission in 2026 · no reservation required'}
    ],
    planTitle:'How the 2026 programme was organised',
    planText:'Events took place across Venice, Mestre and Murano in 2026. This page is an archive, not an active event calendar. Allow at least half a day to explore Murano in another season.',
    muranoCta:'Planning a day in Murano? Read our complete Murano guide. →',muranoHref:'/en/guide/murano',
    tipLabel:'Marghera Venice Apartments tip',tip:'Glass Week 2026 has ended, but Murano is worth visiting year-round. Check current opening hours for glass studios and the Glass Museum.',
    officialLabel:'Official information',officialNote:'The official website is linked for archives and future announcements. The 2026 dates, hours and booking arrangements no longer apply to new visits.',officialButton:'The Venice Glass Week – official website',officialHref:'https://theveniceglassweek.com/en/',
    relatedEyebrow:'September in Venice',relatedTitle:'You may also like',
    homoFaberLabel:'Homo Faber 2026',homoFaberHref:'/en/journal/homo-faber-2026',biennaleLabel:'Biennale Arte 2026',biennaleHref:'/en/journal/biennale-di-venezia',
    backLabel:'Back to Journal',journalHref:'/en/journal',homeLabel:'Home',homeHref:'/en',journalLabel:'Journal'
  },
  de:{
    lang:'de',
    seoTitle:'The Venice Glass Week 2026 | Murano, Glaskunst & Venedig',
    metaDescription:"The Venice Glass Week 2026 fand vom 12. bis 20. September mit über 200 Veranstaltungen statt. Rückblick auf Murano, Programm und Preise.",
    primaryKeyword:'The Venice Glass Week 2026',
    h1:'The Venice Glass Week 2026: Murano, Glaskunst und Venedig im September',
    category:'Kunst & Kultur',eventDate:'12.–20. SEPTEMBER 2026',
    imageAlt:'The Venice Glass Week 2026 mit Murano Glaskunst und Veranstaltungen in Venedig',
    heroSubtitle:'Über 200 Veranstaltungen zwischen Venedig, Mestre und Murano – von zeitgenössischer Glaskunst bis zu Werkstätten, Glasbläsereien und Lichtinstallationen.',
    lead:"The Venice Glass Week 2026 fand vom 12. bis 20. September in Venedig, Mestre und Murano statt. Dieser Rückblick stellt die Ausstellungen, Werkstätten, Glaskunst und Ergebnisse der abgeschlossenen zehnten Ausgabe vor.",
    sections:[
      {title:'Die zehnte Ausgabe: 12.–20. September 2026',text:'Das 2017 gegründete Festival feierte 2026 seine zehnte Ausgabe. Vom 12. bis 20. September fanden Veranstaltungen in Venedig, Mestre und Murano statt, die Handwerkstradition, Design und zeitgenössische Kunst verbanden.'},
      {title:'Über 200 Veranstaltungen in Venedig und Murano',text:'Die Ausgabe 2026 umfasste mehr als 200 Veranstaltungen und damit das bis dahin umfangreichste Programm: Ausstellungen, Installationen, Gespräche, Führungen, Workshops und Vorführungen.'},
      {title:'Murano Glas zwischen Tradition und Gegenwart',text:'Murano bleibt das symbolische Zentrum der Glass Week. In Glasbläsereien, Ateliers und Kulturorten wird sichtbar, wie jahrhundertealtes Wissen weitergegeben und zugleich mit moderner Glaskunst, Design und neuen Techniken verbunden wird.'},
      {title:'The Venice Glass Week HUB und HUB Under35',text:'The Venice Glass Week HUB by Generali fand 2026 im Palazzo Morosini am Campo Santo Stefano statt. Beim HUB Under35 in der Fondazione Bevilacqua La Masa – Galleria di Piazza San Marco waren 52 Werke von 39 internationalen Kunstschaffenden bei freiem Eintritt ohne Reservierung zu sehen.'},
      {title:'Nach der Glass Week: Murano Illumina il Mondo lief bis zum 1. November weiter',text:'Die Glass Week endete am 20. September. Murano Illumina il Mondo blieb bis zum 1. November 2026 unter den Procuratie Vecchie am Markusplatz zu sehen. Zwölf Lichtinstallationen entstanden gemeinsam mit Murano-Glashütten. Die Stadt hatte kostenlose Führungen am 6., 8., 13., 15., 20., 22., 27. und 29. Oktober vorgesehen, meist von 10:00 bis 12:00 Uhr. Sprachen und Reservierungen variierten; Treffpunkt war auf der Seite des Caffè Lavena.'}
    ],
    picksTitle:'Drei Höhepunkte der Glass Week 2026 im Rückblick',
    picksIntro:'Diese Projekte zeigen Installationen, junge Glaskunst und das Handwerk auf Murano. Sie gehören zur beendeten Ausgabe und sind keine aktuell buchbaren Termine.',
    picks:[
      {name:'Murano Illumina il Mondo',text:'Das Leitprojekt 2026 präsentierte zwölf Lichtinstallationen unter den Procuratie Vecchie und verband Murano-Glaskunst mit dem Markusplatz.',zone:'Ort: Markusplatz – Procuratie Vecchie'},
      {name:'The Venice Glass Week HUB Under35',text:'Beim HUB Under35 waren 52 Werke von 39 internationalen Kunstschaffenden in der Fondazione Bevilacqua La Masa zu sehen.',zone:'Ort: San Marco – Fondazione Bevilacqua La Masa',note:'2026 freier Eintritt · keine Reservierung erforderlich'},
      {name:'L’Anima dell’Onda, 2026',text:'In der Fornace Wave Murano Glass verbanden fünf monumentale Totems Glasstäbe, Metall, Licht und Reflexe der Lagune.',zone:'Ort: Murano – Fornace Wave Murano Glass',note:'2026 freier Eintritt · keine Reservierung erforderlich'}
    ],
    planTitle:'So war das Programm 2026 aufgebaut',planText:'Die Veranstaltungen von 2026 fanden in Venedig, Mestre und Murano statt. Dies ist ein historischer Rückblick, kein aktueller Veranstaltungskalender. Für Murano lohnt sich ganzjährig mindestens ein halber Tag.',
    muranoCta:'Einen Tag für Murano geplant? Lesen Sie unseren vollständigen Murano-Reiseführer. →',muranoHref:'/de/guide/murano',
    tipLabel:'Tipp von Marghera Venice Apartments',tip:'Die Glass Week 2026 ist beendet. Murano lässt sich jedoch das ganze Jahr entdecken: aktuelle Öffnungszeiten von Glaswerkstätten und Glasmuseum prüfen.',
    officialLabel:'Offizielle Informationen',officialNote:'Die offizielle Website ist für das Archiv und künftige Ausgaben verlinkt. Zeiten und Reservierungsbedingungen von 2026 gelten nicht für neue Besuche.',officialButton:'The Venice Glass Week – offizielle Website',officialHref:'https://theveniceglassweek.com/en/',
    relatedEyebrow:'Venedig im September',relatedTitle:'Das könnte Sie auch interessieren',homoFaberLabel:'Homo Faber 2026',homoFaberHref:'/de/journal/homo-faber-2026',biennaleLabel:'Biennale Arte 2026',biennaleHref:'/de/journal/biennale-di-venezia',backLabel:'Zurück zum Journal',journalHref:'/de/journal',homeLabel:'Startseite',homeHref:'/de',journalLabel:'Journal'
  },
  fr:{
    lang:'fr',seoTitle:'The Venice Glass Week 2026 | Murano, événements et visites',metaDescription:"The Venice Glass Week 2026 s’est déroulée du 12 au 20 septembre avec plus de 200 événements. Retour sur Murano, le programme et les prix.",primaryKeyword:'The Venice Glass Week 2026',
    h1:'The Venice Glass Week 2026 : Murano, art verrier et idées de visite',category:'Art & Culture',eventDate:'12–20 SEPTEMBRE 2026',imageAlt:'The Venice Glass Week 2026, festival du verre à Venise et événements à Murano',heroSubtitle:'Plus de 200 rendez-vous entre Venise, Mestre et Murano, des ateliers verriers aux installations contemporaines et au grand projet de la place Saint-Marc.',
    lead:"The Venice Glass Week 2026 s’est tenue du 12 au 20 septembre à Venise, Mestre et Murano. Cette page d’archives revient sur les expositions, ateliers, démonstrations et prix de la dixième édition, désormais terminée.",
    sections:[
      {title:'La dixième édition : du 12 au 20 septembre 2026',text:'Créée en 2017 pour promouvoir l’art verrier, The Venice Glass Week a célébré sa dixième édition en 2026. Du 12 au 20 septembre, les événements se sont tenus à Venise, Mestre et Murano entre artisanat, design et art contemporain.'},
      {title:'Plus de 200 événements à Venise et Murano',text:'L’édition 2026 a proposé plus de 200 rendez-vous, le programme le plus riche du festival : expositions, installations, conférences, visites guidées, ateliers, démonstrations et projets spéciaux.'},
      {title:'Murano et l’art du verre aujourd’hui',text:'Murano reste le cœur symbolique de la semaine du verre. Les fours, ateliers et lieux culturels de l’île montrent comment le savoir-faire du verre de Murano continue d’évoluer au contact du design, de l’art verrier international et de nouvelles expérimentations.'},
      {title:'The Venice Glass Week HUB et HUB Under35',text:'The Venice Glass Week HUB by Generali s’est installé au Palazzo Morosini, Campo Santo Stefano. Le HUB Under35 s’est tenu à la Fondazione Bevilacqua La Masa – Galleria di Piazza San Marco, réunissant 39 artistes internationaux et 52 œuvres, avec entrée gratuite sans réservation.'},
      {title:'Après la Glass Week : Murano Illumina il Mondo s’est prolongé jusqu’au 1er novembre',text:'The Venice Glass Week s’est achevée le 20 septembre, tandis que Murano Illumina il Mondo s’est poursuivi jusqu’au 1er novembre 2026 sous les Procuratie Vecchie, place Saint-Marc, avec douze installations lumineuses. La Ville avait annoncé des visites guidées gratuites les 6, 8, 13, 15, 20, 22, 27 et 29 octobre, généralement de 10:00 à 12:00 ; langues et réservations variaient. Le rendez-vous était côté Caffè Lavena.'}
    ],
    picksTitle:'Trois projets marquants de l’édition 2026',picksIntro:'Ces projets témoignent des installations, des jeunes artistes et des ateliers de Murano pendant l’édition terminée. Ce ne sont plus des événements à réserver.',
    picks:[
      {name:'Murano Illumina il Mondo',text:'Le projet phare de 2026 a présenté douze installations lumineuses sous les Procuratie Vecchie, associant le verre de Murano à la place Saint-Marc.',zone:'Quartier : place Saint-Marc – Procuratie Vecchie'},
      {name:'The Venice Glass Week HUB Under35',text:'Le HUB Under35 a réuni 39 artistes internationaux et 52 œuvres à la Fondazione Bevilacqua La Masa.',zone:'Quartier : San Marco – Fondazione Bevilacqua La Masa',note:'Entrée gratuite en 2026 · sans réservation'},
      {name:'L’Anima dell’Onda, 2026',text:'À la Fornace Wave Murano Glass, cinq totems monumentaux ont associé cannes de verre, métal, lumière et reflets de la lagune.',zone:'Quartier : Murano – Fornace Wave Murano Glass',note:'Entrée gratuite en 2026 · sans réservation'}
    ],
    planTitle:'Comment s’organisait le programme 2026',planText:'Les événements de 2026 se répartissaient entre Venise, Mestre et Murano. Cette page est une archive, pas un calendrier actuel. Pour Murano en toute saison, prévoyez au moins une demi-journée.',
    muranoCta:'Vous prévoyez une journée à Murano ? Lisez notre guide complet de l’île. →',muranoHref:'/fr/guide/murano',tipLabel:'Conseil Marghera Venice Apartments',tip:'La Glass Week 2026 est terminée, mais Murano se découvre toute l’année. Vérifiez les horaires actuels des ateliers et du Musée du Verre.',officialLabel:'Informations officielles',officialNote:'Le site officiel permet de consulter les archives et les annonces futures. Les dates, horaires et conditions de réservation de 2026 ne s’appliquent pas aux nouvelles visites.',officialButton:'The Venice Glass Week – site officiel',officialHref:'https://theveniceglassweek.com/en/',relatedEyebrow:'Venise en septembre',relatedTitle:'À découvrir également',homoFaberLabel:'Homo Faber 2026',homoFaberHref:'/fr/journal/homo-faber-2026',biennaleLabel:'Biennale Arte 2026',biennaleHref:'/fr/journal/biennale-di-venezia',backLabel:'Retour au Journal',journalHref:'/fr/journal',homeLabel:'Accueil',homeHref:'/fr',journalLabel:'Journal'
  },
  es:{
    lang:'es',seoTitle:'The Venice Glass Week 2026 | Murano, eventos y qué ver',metaDescription:"The Venice Glass Week 2026 se celebró del 12 al 20 de septiembre con más de 200 eventos. Resumen del programa, Murano y premios.",primaryKeyword:'The Venice Glass Week 2026',
    h1:'The Venice Glass Week 2026: Murano, eventos y qué ver',category:'Arte y Cultura',eventDate:'12–20 SEPTIEMBRE 2026',imageAlt:'The Venice Glass Week 2026, festival del vidrio en Venecia y eventos en Murano',heroSubtitle:'Más de 200 citas entre Venecia, Mestre y Murano, desde talleres y hornos de vidrio hasta instalaciones contemporáneas en pleno centro de la ciudad.',
    lead:"The Venice Glass Week 2026 se celebró del 12 al 20 de septiembre en Venecia, Mestre y Murano. Esta guía de archivo recuerda las exposiciones, talleres, demostraciones y premios de su décima edición, ya finalizada.",
    sections:[
      {title:'La décima edición: 12–20 de septiembre de 2026',text:'El festival, creado en 2017 para promover el arte del vidrio, celebró su décima edición en 2026. Del 12 al 20 de septiembre se celebraron actividades en Venecia, Mestre y Murano, entre tradición artesanal, diseño y arte contemporáneo.'},
      {title:'Más de 200 eventos en Venecia y Murano',text:'La edición 2026 reunió más de 200 actividades, el programa más amplio hasta entonces: exposiciones, instalaciones, charlas, visitas guiadas, talleres, demostraciones y proyectos especiales.'},
      {title:'Murano y el arte del vidrio',text:'Murano sigue siendo el corazón simbólico de la Glass Week. Sus hornos, talleres y espacios culturales muestran cómo el vidrio de Murano y el cristal de Murano continúan evolucionando entre técnicas históricas, diseño y nuevas formas de arte en vidrio.'},
      {title:'The Venice Glass Week HUB y HUB Under35',text:'The Venice Glass Week HUB by Generali tuvo su sede en Palazzo Morosini, Campo Santo Stefano. HUB Under35 se celebró en la Fondazione Bevilacqua La Masa – Galleria di Piazza San Marco, con 39 artistas internacionales y 52 obras, entrada gratuita y sin reserva.'},
      {title:'Después de la Glass Week: Murano Illumina il Mondo continuó hasta el 1 de noviembre',text:'The Venice Glass Week terminó el 20 de septiembre, mientras que Murano Illumina il Mondo continuó hasta el 1 de noviembre de 2026 bajo los arcos de las Procuratie Vecchie, con doce instalaciones luminosas. El Ayuntamiento había programado visitas guiadas gratuitas los días 6, 8, 13, 15, 20, 22, 27 y 29 de octubre, generalmente de 10:00 a 12:00; idiomas y reservas variaban. El punto de encuentro estaba en el lado de Caffè Lavena.'}
    ],
    picksTitle:'Tres proyectos destacados de la edición 2026',picksIntro:'Estos proyectos recuerdan las instalaciones, los artistas emergentes y los talleres de Murano de la edición finalizada. No son actividades actualmente reservables.',
    picks:[
      {name:'Murano Illumina il Mondo',text:'El proyecto emblemático de 2026 reunió doce instalaciones luminosas bajo las Procuratie Vecchie y puso el vidrio de Murano en diálogo con San Marcos.',zone:'Zona: plaza de San Marcos – Procuratie Vecchie'},
      {name:'The Venice Glass Week HUB Under35',text:'HUB Under35 presentó 52 obras de 39 artistas internacionales en la Fondazione Bevilacqua La Masa.',zone:'Zona: San Marco – Fondazione Bevilacqua La Masa',note:'Entrada gratuita en 2026 · sin reserva'},
      {name:'L’Anima dell’Onda, 2026',text:'En la Fornace Wave Murano Glass, cinco tótems monumentales combinaron cañas de vidrio, metal, luz y reflejos inspirados en la laguna.',zone:'Zona: Murano – Fornace Wave Murano Glass',note:'Entrada gratuita en 2026 · sin reserva'}
    ],
    planTitle:'Cómo se organizó el programa de 2026',planText:'En 2026 las actividades se repartieron entre Venecia, Mestre y Murano. Esta página conserva el programa histórico, no un calendario de eventos activo. Para conocer Murano en cualquier época, dedica al menos medio día.',muranoCta:'¿Quieres dedicar un día a Murano? Lee nuestra guía completa de la isla. →',muranoHref:'/es/guide/murano',tipLabel:'Consejo de Marghera Venice Apartments',tip:'La Glass Week 2026 ya terminó, pero Murano merece una visita todo el año. Comprueba los horarios actuales de los talleres y del Museo del Vidrio.',officialLabel:'Información oficial',officialNote:'El sitio oficial sirve para consultar archivos y anuncios de próximas ediciones. Las fechas, los horarios y las reservas de 2026 no son válidos para nuevas visitas.',officialButton:'The Venice Glass Week – sitio oficial',officialHref:'https://theveniceglassweek.com/en/',relatedEyebrow:'Venecia en septiembre',relatedTitle:'También te puede interesar',homoFaberLabel:'Homo Faber 2026',homoFaberHref:'/es/journal/homo-faber-2026',biennaleLabel:'Biennale Arte 2026',biennaleHref:'/es/journal/biennale-di-venezia',backLabel:'Volver al Journal',journalHref:'/es/journal',homeLabel:'Inicio',homeHref:'/es',journalLabel:'Journal'
  },
  zh:{
    lang:'zh',seoTitle:'The Venice Glass Week 2026｜威尼斯玻璃周与穆拉诺旅行指南',metaDescription:"2026年威尼斯玻璃周于9月12日至20日举行，活动超过200场。回顾穆拉诺、展览亮点及获奖作品。",primaryKeyword:'威尼斯玻璃周2026',
    h1:'The Venice Glass Week 2026：威尼斯玻璃周与穆拉诺看点',category:'艺术与文化',eventDate:'2026年9月12日–20日',imageAlt:'The Venice Glass Week 2026 威尼斯玻璃周与穆拉诺玻璃艺术活动',heroSubtitle:'九天内有200多场活动分布在威尼斯、梅斯特雷和穆拉诺岛，从玻璃工作室、熔炉到当代艺术装置都能看到。',
    lead:"2026年9月12日至20日，第十届威尼斯玻璃周在威尼斯、梅斯特雷和穆拉诺举行。本页回顾已经结束的展览、工作坊、玻璃制作活动与获奖成果，不再作为报名指南。",
    sections:[
      {title:'第十届：2026年9月12日至20日',text:'The Venice Glass Week 创办于2017年，旨在推广玻璃工艺与艺术，2026年迎来第十届。9月12日至20日，活动在威尼斯、梅斯特雷和穆拉诺举行，连接传统工艺、设计与当代创作。'},
      {title:'200多场威尼斯九月活动',text:'2026年举办了200多场活动，是当时规模最大的一届，涵盖展览、装置、讲座、导览、工作坊、现场演示等项目。'},
      {title:'穆拉诺玻璃：传统仍在继续',text:'穆拉诺岛仍是整个玻璃周最重要的文化背景。这里的熔炉、工作室和文化空间能让人看到穆拉诺玻璃制作并不是只停留在传统纪念品，而是在技术、设计和当代玻璃艺术之间不断变化。'},
      {title:'The Venice Glass Week HUB 与 HUB Under35',text:'The Venice Glass Week HUB by Generali 设于 Campo Santo Stefano 的 Palazzo Morosini。HUB Under35 在 Fondazione Bevilacqua La Masa – Galleria di Piazza San Marco 举办，展出了39位国际艺术家的52件作品，当时免费入场且无需预约。'},
      {title:'玻璃周结束后：Murano Illumina il Mondo 展至2026年11月1日',text:'The Venice Glass Week 于9月20日结束，Murano Illumina il Mondo 则在圣马可广场 Procuratie Vecchie 拱廊下持续展出至2026年11月1日，共有12件灯光装置。市政府曾安排10月6、8、13、15、20、22、27和29日的免费导览，通常为10:00–12:00，语言及预约要求因日期而异；集合地点位于 Caffè Lavena 一侧。'}
    ],
    picksTitle:'回顾2026年玻璃周的三个代表项目',picksIntro:'这三个项目呈现了大型玻璃装置、青年艺术家与穆拉诺工坊的创作，均属于已经结束的2026年活动，并非当前可预约项目。',
    picks:[
      {name:'Murano Illumina il Mondo',text:'2026年的代表项目在圣马可广场 Procuratie Vecchie 拱廊下展出了12件灯光装置，呈现穆拉诺玻璃与历史建筑的联系。',zone:'区域：圣马可广场 – Procuratie Vecchie'},
      {name:'The Venice Glass Week HUB Under35',text:'HUB Under35 在 Fondazione Bevilacqua La Masa 展出了39位国际艺术家的52件作品。',zone:'区域：San Marco – Fondazione Bevilacqua La Masa',note:'2026年免费入场 · 无需预约'},
      {name:'L’Anima dell’Onda, 2026',text:'在 Wave Murano Glass 的熔炉空间，五件大型作品结合玻璃棒、金属、光线与潟湖色彩，体现穆拉诺的玻璃工艺。',zone:'区域：穆拉诺岛 – Fornace Wave Murano Glass',note:'2026年免费入场 · 无需预约'}
    ],
    planTitle:'2026年活动如何分布',planText:'2026年的活动分布在威尼斯、梅斯特雷与穆拉诺岛。本页为历史回顾，不是正在开放的活动日程。其他时间前往穆拉诺岛，建议至少安排半天参观。',muranoCta:'准备花一天探索穆拉诺岛？查看我们的穆拉诺岛完整旅行指南。 →',muranoHref:'/zh/guide/murano',tipLabel:'Marghera Venice Apartments 建议',tip:'2026年玻璃周已结束，但穆拉诺岛全年值得探索。参观玻璃工坊或玻璃博物馆前，请查阅当前开放时间。',officialLabel:'官方信息',officialNote:'此链接通向官方网站，可查看历史资料及未来届次公告。文中2026年的时间和预约信息不适用于当前参观。',officialButton:'The Venice Glass Week 官方网站',officialHref:'https://theveniceglassweek.com/en/',relatedEyebrow:'威尼斯九月活动',relatedTitle:'你可能还想看',homoFaberLabel:'Homo Faber 2026',homoFaberHref:'/zh/journal/homo-faber-2026',biennaleLabel:'Biennale Arte 2026',biennaleHref:'/zh/journal/biennale-di-venezia',backLabel:'返回旅行日志',journalHref:'/zh/journal',homeLabel:'首页',homeHref:'/zh',journalLabel:'旅行日志'
  }
};
