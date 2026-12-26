import type { Language } from './contexts/LanguageContext';

export type Localized<T> = Record<Language, T>;

export const content = {
  en: {
    nav: {
      home: 'Bjørn Blom-Jensen',
      portfolio: 'Portfolio',
      lab: 'Lab',
      studies: 'Studies',
      about: 'About',
      contact: 'Contact',
      menu: 'Menu',
      darkMode: 'Dark mode',
      lightMode: 'Light mode',
      primaryNav: 'Primary navigation',
      mobileNav: 'Mobile navigation',
    },
    hero: {
      ariaScroll: 'Scroll to portfolio',
      status: 'Landscape architect, AHO 2026',
    },
    portfolio: {
      title: 'Selected work',
      modeProjects: 'Projects',
      modeSkills: 'Methods',
      projectsIntro:
        'Projects from AHO and work of my own, from avalanche protection and cultural landscapes to parks and physical objects.',
      skillsIntro:
        'Methods and tools used to read sites, test proposals, and communicate complex landscape conditions clearly.',
      more: 'More',
      less: 'Less',
      modal: {
        detailsTitle: 'Project details',
        close: 'Close project',
        prev: 'Previous image',
        next: 'Next image',
      },
    },
    lab: {
      kicker: 'Landscape / capture / model',
      title: 'LAB',
      intro:
        'Here I try out ways of capturing, reconstructing and showing terrain, using drones, scanning and 3D. Several of the experiments are unfinished.',
      heroAlt: 'Point-cloud reconstruction of the terrain and vegetation at Kjenesskreda',
      lenses: [
        { label: 'Capture', value: 'Drone · image · scan' },
        { label: 'Process', value: 'Cloud · mesh · terrain' },
        { label: 'View', value: 'Web · model · sequence' },
      ],
      indexKicker: 'Field tests',
      indexTitle: 'Ongoing experiments',
      indexIntro: 'Experiments with material from my own projects.',
      inDevelopment: 'Viewer in preparation',
      prototype: 'Prototype',
      viewer: {
        open: 'Open viewer',
        retry: 'Try again',
        close: 'Close viewer',
        expand: 'Expand to full window',
        shrink: 'Back to page size',
        expandedHint: 'Drag to turn and tilt. Scroll or pinch to zoom.',
        loading: 'Loading points…',
        failed: 'The viewer could not start, so the still image is shown instead.',
        hint: 'Drag to turn. Pinch, or hold Ctrl or Cmd and scroll, to zoom.',
        controls: 'Viewer controls',
        turnLeft: 'Turn left',
        turnRight: 'Turn right',
        zoomIn: 'Zoom in',
        zoomOut: 'Zoom out',
        reset: 'Reset',
      },
      note: 'Work in progress.',
      experiments: [
        {
          number: '01',
          meta: 'Kjenesskreda · photogrammetry · WebGPU',
          title: 'Gaussian splat viewer',
          description: 'An attempt to reconstruct Kjenesskreda in 3D from drone and ground photos.',
          image: '/projects/impermanence-maintenance/01-drone-overview-bw.webp',
          alt: 'Drone view of the avalanche path at Kjenesskreda',
          caption: 'Source capture · Kjenesskreda, 2025',
        },
        {
          number: '02',
          meta: 'Kjenesskreda · LiDAR · point cloud',
          title: 'Terrain as points',
          description: 'Laser data of the mountainside at Kjenesskreda and Esefjorden below. The area is 2.2 × 3.6 km. The forest shows up as dense points, while the fjord is left black because the points from the water surface have been removed.',
          image: '/projects/impermanence-maintenance/00-point-cloud-aho.webp',
          alt: 'Monochrome point cloud showing the steep terrain at Kjenesskreda',
          caption: 'Point-cloud study · Kjenesskreda, 2025',
          pointCloud: {
            src: '/lab-data/esefjorden-points.bin',
            size: '2.4 MB',
            openCaption: 'Esefjorden · 400,000 of 3.1 million points',
            credit: {
              label: 'LiDAR ©Kartverket',
              url: 'https://www.kartverket.no/en',
              license: 'CC BY 4.0',
              licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
            },
          },
        },
      ],
    },
    studies: {
      kicker: 'Fieldwork, materials and workshops',
      title: 'Studies & workshops',
      intro:
        'Alongside the larger projects I have worked with photography, material tests and workshops. Here is a selection.',
      fieldworkLabel: 'Fieldwork & photography',
      materialLabel: 'Material studies',
      workshopLabel: 'Workshops',
      transitionsCategory: 'Self-initiated photographic study',
      projectTitle: 'Transitions — Portugal, 2025',
      description:
        '36 photographs from a study trip to Portugal in 2025, shown at two speeds.',
      comparisonLabel: 'Transitions shown at two animation speeds',
      slowLabel: '0.5 fps',
      slowDetail: '36 photographs · 72-second loop',
      slowAlt: 'Transitions photo sequence from Portugal playing at 0.5 frames per second',
      fastLabel: '2 fps',
      fastDetail: '36 photographs · 18-second loop',
      fastAlt: 'Transitions photo sequence from Portugal playing at 2 frames per second',
      play: 'Play',
      pause: 'Pause',
      aquateketCategory: 'Material study, workshop, AHO 2021',
      aquateketTitle: 'Aquateket',
      aquateketDescription:
        'A series of experiments in showing rippling, cascading and foaming water with paint, water, concrete and organic material.',
      aquateketImages: [
        { alt: 'Wavy, paint drawn with a stick and scraped with a sharp object', label: 'Wavy\n"Paint dragged with a stick and scraped with a sharp object"' },
        { alt: 'Wavy, paint drawn with a stick in horizontal strokes', label: 'Wavy\n"Paint dragged with a stick in horizontal strokes"' },
        { alt: 'Wavy, oil paint applied with a brush in horizontal strokes', label: 'Wavy\n"Oil paint applied with a brush in horizontal strokes"' },
        { alt: 'Cascading, paint drawn with a stick on concrete', label: 'Cascading\n"Paint dragged with a stick on concrete"' },
        { alt: 'Cascading, paint stamped with reindeer lichen', label: 'Cascading\n"Stamped with reindeer lichen"' },
        { alt: 'Foaming, paint and water allowed to run and dry', label: 'Foaming\n"Paint and water running and drying"' },
        { alt: 'Foaming, paint and water allowed to run and dry', label: 'Foaming\n"Paint and water running and drying"' },
        { alt: 'Foaming, paint and water allowed to run and dry', label: 'Foaming\n"Paint and water running and drying"' },
      ],
    },
    about: {
      title: 'About',
      p1:
        'I am a landscape architect from AHO, and particularly curious about how digital tools can be used to understand sites, develop ideas and communicate projects.',
      p2:
        'I work in an analytical and exploratory way, from mapping to model and detail, and I care that what I draw works in practice, looks good, and can be built and maintained.',
      p3:
        'I am now looking to join a practice where I can use both landscape architecture and digital tools, and learn from others.',
    },
    contact: {
      title: 'Get in touch',
      intro:
        'Interested in collaborating, discussing a role, or talking through a project? Send a message and I will get back to you.',
      form: {
        name: 'Name',
        email: 'Email',
        message: 'Message',
        send: 'Send message',
        sent: 'Opening email…',
      },
      infoTitle: 'Contact information',
      connectTitle: 'Connect',
      availabilityTitle: 'Availability',
      availabilityText:
        'I am especially interested in mapping, visualization and design research.',
      availabilityBadge: 'Open to roles',
    },
  },
  no: {
    nav: {
      home: 'Bjørn Blom-Jensen',
      portfolio: 'Portefølje',
      lab: 'Lab',
      studies: 'Studier',
      about: 'Om',
      contact: 'Kontakt',
      menu: 'Meny',
      darkMode: 'Mørkmodus',
      lightMode: 'Lysmodus',
      primaryNav: 'Hovednavigasjon',
      mobileNav: 'Mobilnavigasjon',
    },
    hero: {
      ariaScroll: 'Scroll til portefølje',
      status: 'Landskapsarkitekt, AHO 2026',
    },
    portfolio: {
      title: 'Utvalgte arbeider',
      modeProjects: 'Prosjekter',
      modeSkills: 'Metoder',
      projectsIntro:
        'Prosjekter fra AHO og egne arbeider, fra rassikring og kulturlandskap til parker og fysiske objekter.',
      skillsIntro:
        'Metoder og verktøy for å lese steder, teste forslag og formidle komplekse landskapsforhold tydelig.',
      more: 'Mer',
      less: 'Mindre',
      modal: {
        detailsTitle: 'Prosjektdetaljer',
        close: 'Lukk prosjekt',
        prev: 'Forrige bilde',
        next: 'Neste bilde',
      },
    },
    lab: {
      kicker: 'Landskap / innsamling / modell',
      title: 'LAB',
      intro:
        'Her prøver jeg ut måter å registrere, gjenskape og vise terreng på, med droner, skanning og 3D. Flere av forsøkene er uferdige.',
      heroAlt: 'Punktskyrekonstruksjon av terreng og vegetasjon ved Kjenesskreda',
      lenses: [
        { label: 'Innsamling', value: 'Drone · bilde · skann' },
        { label: 'Bearbeiding', value: 'Sky · mesh · terreng' },
        { label: 'Visning', value: 'Web · modell · sekvens' },
      ],
      indexKicker: 'Felttester',
      indexTitle: 'Pågående eksperimenter',
      indexIntro: 'Forsøk med materiale fra egne prosjekter.',
      inDevelopment: 'Viewer forberedes',
      prototype: 'Prototyp',
      viewer: {
        open: 'Åpne viewer',
        retry: 'Prøv igjen',
        close: 'Lukk viewer',
        expand: 'Utvid til hele vinduet',
        shrink: 'Tilbake til sidestørrelse',
        expandedHint: 'Dra for å rotere og vippe. Rull eller knip for å zoome.',
        loading: 'Laster punkter…',
        failed: 'Vieweren kunne ikke starte, så stillbildet vises i stedet.',
        hint: 'Dra for å rotere. Knip, eller hold Ctrl eller Cmd og rull, for å zoome.',
        controls: 'Kontroller for viewer',
        turnLeft: 'Roter mot venstre',
        turnRight: 'Roter mot høyre',
        zoomIn: 'Zoom inn',
        zoomOut: 'Zoom ut',
        reset: 'Nullstill',
      },
      note: 'Under arbeid.',
      experiments: [
        {
          number: '01',
          meta: 'Kjenesskreda · fotogrammetri · WebGPU',
          title: 'Gaussian splat-viewer',
          description: 'Et forsøk på å gjenskape Kjenesskreda i 3D fra drone- og bakkebilder.',
          image: '/projects/impermanence-maintenance/01-drone-overview-bw.webp',
          alt: 'Droneblikk over skredløpet ved Kjenesskreda',
          caption: 'Kildemateriale · Kjenesskreda, 2025',
        },
        {
          number: '02',
          meta: 'Kjenesskreda · LiDAR · punktsky',
          title: 'Terreng som punkter',
          description: 'Laserdata av fjellsiden ved Kjenesskreda og Esefjorden nedenfor. Utsnittet er 2,2 × 3,6 km. Skogen vises som tette punkter, mens fjorden er svart fordi punktene fra vannflaten er fjernet.',
          image: '/projects/impermanence-maintenance/00-point-cloud-aho.webp',
          alt: 'Monokrom punktsky av det bratte terrenget ved Kjenesskreda',
          caption: 'Punktskystudie · Kjenesskreda, 2025',
          pointCloud: {
            src: '/lab-data/esefjorden-points.bin',
            size: '2,4 MB',
            openCaption: 'Esefjorden · 400 000 av 3,1 millioner punkter',
            credit: {
              label: 'LiDAR ©Kartverket',
              url: 'https://www.kartverket.no/',
              license: 'CC BY 4.0',
              licenseUrl: 'https://creativecommons.org/licenses/by/4.0/deed.no',
            },
          },
        },
      ],
    },
    studies: {
      kicker: 'Feltarbeid, materialer og verksteder',
      title: 'Studier og verksteder',
      intro:
        'Ved siden av de større prosjektene har jeg arbeidet med foto, materialprøver og verksteder. Her er et utvalg.',
      fieldworkLabel: 'Feltarbeid og fotografi',
      materialLabel: 'Materialstudier',
      workshopLabel: 'Verksteder',
      transitionsCategory: 'Selvinitiert fotografisk studie',
      projectTitle: 'Transitions — Portugal, 2025',
      description:
        '36 fotografier fra en studietur til Portugal i 2025, vist i to hastigheter.',
      comparisonLabel: 'Transitions vist i to animasjonshastigheter',
      slowLabel: '0,5 fps',
      slowDetail: '36 fotografier · 72 sekunder per runde',
      slowAlt: 'Transitions-fotoserien fra Portugal avspilt med 0,5 bilder per sekund',
      fastLabel: '2 fps',
      fastDetail: '36 fotografier · 18 sekunder per runde',
      fastAlt: 'Transitions-fotoserien fra Portugal avspilt med 2 bilder per sekund',
      play: 'Spill av',
      pause: 'Pause',
      aquateketCategory: 'Materialstudie, verksted, AHO 2021',
      aquateketTitle: 'Aquateket',
      aquateketDescription:
        'En serie forsøk på å vise bølgende, fossende og skummende vann med maling, vann, betong og organisk materiale.',
      aquateketImages: [
        { alt: 'Bølgete, maling dratt med pinne og skrapt med skarp gjenstand', label: 'Bølgete\n"Maling dratt med pinne og skrapt med skarp gjenstand"' },
        { alt: 'Bølgete, maling dratt med pinne i horisontale drag', label: 'Bølgete\n"Maling dratt med pinne i horisontale drag"' },
        { alt: 'Bølgete, olje og maling påført med pensel i horisontale drag', label: 'Bølgete\n"Olje, maling, pensel i horisontale drag"' },
        { alt: 'Fossende, maling dratt med pinne på betong', label: 'Fossende\n"Maling dratt med pinne på betong"' },
        { alt: 'Fossende, maling stemplet med reinlav', label: 'Fossende\n"Stemplet med Reinlav"' },
        { alt: 'Skummende, maling og vann rennende og tørket', label: 'Skummende\n"Maling og vann rennende og tørket"' },
        { alt: 'Skummende, maling og vann rennende og tørket', label: 'Skummende\n"Maling og vann rennende og tørket"' },
        { alt: 'Skummende, maling og vann rennende og tørket', label: 'Skummende\n"Maling og vann rennende og tørket"' },
      ],
    },
    about: {
      title: 'Om meg',
      p1:
        'Jeg er landskapsarkitekt fra AHO og er særlig nysgjerrig på hvordan digitale verktøy kan brukes til å forstå steder, utvikle ideer og formidle prosjekter.',
      p2:
        'Jeg arbeider analytisk og utforskende, fra kartlegging til modell og detalj, og er opptatt av at det jeg tegner skal fungere i praksis, se bra ut og være mulig å bygge og vedlikeholde.',
      p3:
        'Nå ser jeg etter et fagmiljø der jeg kan bruke både landskapsfaget og digitale verktøy, og lære av andre.',
    },
    contact: {
      title: 'Ta kontakt',
      intro:
        'Vil du samarbeide, diskutere en rolle eller snakke om et prosjekt? Send en melding, så hører du fra meg.',
      form: {
        name: 'Navn',
        email: 'E-post',
        message: 'Melding',
        send: 'Send melding',
        sent: 'Åpner e-post…',
      },
      infoTitle: 'Kontaktinfo',
      connectTitle: 'Lenker',
      availabilityTitle: 'Tilgjengelighet',
      availabilityText:
        'Jeg er særlig interessert i kartlegging, visualisering og designforskning.',
      availabilityBadge: 'Åpen for roller',
    },
  },
} as const;

export function t<L extends keyof typeof content.en>(lang: Language, path: string): any {
  // Simple helper if you want it later. For now we access content directly.
  return (content as any)[lang];
}
