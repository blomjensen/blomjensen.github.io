export type LocalizedText = {
  en: string;
  no: string;
};

export type ProjectImage = {
  src: string;
  animationSrc?: string;
  caption?: LocalizedText;
  fit?: 'cover' | 'contain' | 'dark-contain' | 'wide';
};

export type ProjectImageRow = {
  title?: LocalizedText;
  subtitle?: LocalizedText;
  quote?: { text: LocalizedText; attribution: LocalizedText };
  columns?: 1 | 2 | 3 | 4;
  compact?: boolean;
  naturalAspect?: boolean;
  matchHorizontalHeight?: boolean;
  uniformAspect?: 'portrait';
  carousel?: boolean;
  images: ProjectImage[];
};

export type ProjectVideo = {
  src: string;
  // Small, low-bitrate copy for the project list thumbnail. Must have the
  // same duration as `src`, since the playback position is shared.
  previewSrc?: string;
  poster?: string;
  caption?: LocalizedText;
};

export type ProjectModelViewer = {
  modelSrc: string;
  title: LocalizedText;
  caption?: LocalizedText;
};

export type ProjectFact = {
  label: LocalizedText;
  value: LocalizedText;
};

export type Project = {
  id: number;
  title: LocalizedText;
  category: LocalizedText;
  description: LocalizedText;
  fullDescription: LocalizedText;
  facts: ProjectFact[];
  images: ProjectImage[];
  video?: ProjectVideo;
  modelViewers?: ProjectModelViewer[];
  processImages?: ProjectImage[];
  imageRows?: ProjectImageRow[];
};

export const projects: Project[] = [
  {
    id: 1,
    title: { en: 'Impermanence & Maintenance', no: 'Impermanence & Maintenance' },
    category: { en: 'Diploma project, AHO, Spring 2026', no: 'Diplomprosjekt, AHO, vår 2026' },
    description: {
      en: 'Avalanche protection for FV55 at Kjenesskreda, with maintenance as a visible part of the structure.',
      no: 'Rassikring av FV55 ved Kjenesskreda, med vedlikeholdet som en synlig del av anlegget.',
    },
    fullDescription: {
      en: 'At Kjenesskreda near Balestrand, FV55 is squeezed between a steep mountainside and the fjord, and is exposed to avalanches. The project looks at how the existing road can be better protected, and how that protection can become a visible part of the landscape. Modular walls, a gallery and an avalanche dam slow, redirect and collect snow and debris, so that the maintenance can be seen as well. We worked our way there through terrain mapping, point clouds, digital simulations and 1:200 models.',
      no: 'Ved Kjenesskreda nær Balestrand ligger FV55 klemt mellom en bratt fjellside og fjorden, og er utsatt for skred. Prosjektet undersøker hvordan den eksisterende veien kan sikres bedre, og hvordan sikringen kan bli en synlig del av landskapet. Modulære vegger, et skredgalleri og en skredvoll bremser, leder og samler snø og løsmasser, slik at også vedlikeholdet blir synlig. Vi arbeidet oss fram gjennom terrengkartlegging, punktskyer, digitale simuleringer og modeller i 1:200.',
    },
    facts: [
      { label: { en: 'Period', no: 'Periode' }, value: { en: 'Spring 2026', no: 'Vår 2026' } },
      {
        label: { en: 'Course', no: 'Kurs' },
        value: { en: '12.803. Diploma Landscape Architecture', no: '12.803. Diplom landskapsarkitektur' },
      },
      {
        label: { en: 'Site', no: 'Sted' },
        value: { en: 'Kjenesskreda, Esefjorden / FV55', no: 'Kjenesskreda, Esefjorden / FV55' },
      },
      { label: { en: 'Team', no: 'Team' }, value: { en: 'With Trong Le', no: 'Med Trong Le' } },
      { label: { en: 'Supervisor', no: 'Veileder' }, value: { en: 'Luis Callejas', no: 'Luis Callejas' } },
    ],
    video: {
      src: '/projects/impermanence-maintenance/aho-models/working-model.mp4',
      previewSrc: '/projects/impermanence-maintenance/aho-models/working-model-thumb.mp4',
      poster: '/projects/impermanence-maintenance/aho-models/working-model-poster.webp',
      caption: {
        en: 'Working model 1:200',
        no: 'Arbeidsmodell 1:200',
      },
    },
    modelViewers: [
      {
        modelSrc: '/tests/diplom-modell-test.glb',
        title: {
          en: 'Interactive diploma model',
          no: 'Interaktiv diplommodell',
        },
        caption: {
          en: 'RealityCapture model',
          no: 'RealityCapture-modell',
        },
      },
    ],
    images: [
      {
        src: '/projects/impermanence-maintenance/10-plan-aho.webp',
        caption: {
          en: 'Plan',
          no: 'Plan',
        },
        fit: 'wide',
      },
      {
        src: '/projects/impermanence-maintenance/00-point-cloud-aho.webp',
        caption: {
          en: 'Point cloud, Kjenesskreda',
          no: 'Punktsky, Kjenesskreda',
        },
      },
      {
        src: '/projects/impermanence-maintenance/11-model-bw-aho.webp',
        caption: {
          en: 'Model work',
          no: 'Modellarbeid',
        },
      },
      {
        src: '/projects/impermanence-maintenance/12-drone-aho.webp',
        caption: {
          en: 'Avalanche at Kjenesskreda, drone photo',
          no: 'Skred ved Kjenesskreda, dronefoto',
        },
      },
      {
        src: '/projects/impermanence-maintenance/13-maintenance-model-aho.webp',
        caption: {
          en: 'Model 1:200',
          no: 'Modell 1:200',
        },
      },
      {
        src: '/projects/impermanence-maintenance/05-gallery-detail.webp',
        caption: {
          en: 'Gallery, model 1:200',
          no: 'Skredgalleri, modell 1:200',
        },
      },
      {
        src: '/projects/impermanence-maintenance/06-gallery-luis.webp',
        caption: {
          en: 'Gallery, model 1:200',
          no: 'Skredgalleri, modell 1:200',
        },
      },
    ],
    processImages: [
      {
        src: '/projects/impermanence-maintenance/process-01-risk-map.webp',
        caption: {
          en: 'Avalanche hazard points in Norway',
          no: 'Skredutsatte punkter i Norge',
        },
        fit: 'contain',
      },
    ],
    imageRows: [
      {
        columns: 3,
        compact: true,
        naturalAspect: true,
        images: [
          {
            src: '/projects/impermanence-maintenance/07-cc-bottom.webp',
            caption: {
              en: 'Point cloud, from below',
              no: 'Punktsky, nedenfra',
            },
          },
          {
            src: '/projects/impermanence-maintenance/08-cc-top.webp',
            caption: {
              en: 'Point cloud, from above',
              no: 'Punktsky, ovenfra',
            },
          },
          {
            src: '/projects/impermanence-maintenance/09-cc-side.webp',
            caption: {
              en: 'Point cloud, from the side',
              no: 'Punktsky, fra siden',
            },
          },
        ],
      },
      {
        columns: 2,
        images: [
          {
            src: '/projects/impermanence-maintenance/aho-models/model-detail.webp',
            caption: {
              en: 'Gallery and gallery portal',
              no: 'Galleri og galleriportal',
            },
          },
          {
            src: '/projects/impermanence-maintenance/aho-models/model-wide.webp',
            caption: {
              en: 'Working model 1:200',
              no: 'Arbeidsmodell 1:200',
            },
          },
          {
            src: '/projects/impermanence-maintenance/aho-models/model-aerial.webp',
            caption: {
              en: 'Working model 1:200',
              no: 'Arbeidsmodell 1:200',
            },
          },
          {
            src: '/projects/impermanence-maintenance/aho-models/model-outside.webp',
            caption: {
              en: 'Working model 1:200',
              no: 'Arbeidsmodell 1:200',
            },
          },
        ],
      },
    ],
  },

  {
    id: 2,
    title: { en: 'The Road', no: 'The Road' },
    category: { en: 'AHO studio, Autumn 2025', no: 'AHO-studio, høst 2025' },
    description: {
      en: 'Road protection in steep terrain along Rv13 at Lonavatnet.',
      no: 'Veisikring i bratt terreng langs Rv13 ved Lonavatnet.',
    },
    fullDescription: {
      en: 'The course The Road looked at roads as landscapes, including their materials, ecology and social side. We worked with a steep stretch of Rv13 at Lonavatnet and used detailed site mapping and physical models to try out a series of protective structures along the road.',
      no: 'Kurset The Road tok for seg veier som landskap, med materialer, økologi og sosiale forhold. Vi arbeidet med en bratt strekning av Rv13 ved Lonavatnet, og brukte detaljert stedskartlegging og fysiske modeller til å prøve ut en rekke sikringskonstruksjoner langs veien.',
    },
    facts: [
      { label: { en: 'Period', no: 'Periode' }, value: { en: 'Autumn 2025', no: 'Høst 2025' } },
      { label: { en: 'Course', no: 'Kurs' }, value: { en: '60.540. The Road', no: '60.540. The Road' } },
      { label: { en: 'Site', no: 'Sted' }, value: { en: 'Lonavatnet / Rv13, Norway', no: 'Lonavatnet / Rv13, Norge' } },
      { label: { en: 'Team', no: 'Team' }, value: { en: 'Pair project with Trong Le', no: 'Parprosjekt med Trong Le' } },
    ],
    images: [
      {
        src: '/projects/the_road/01_model_overview.webp',
        caption: {
          en: 'Model',
          no: 'Modell',
        },
      },
      {
        src: '/projects/the_road/02_map.webp',
        caption: {
          en: 'Map 1:10,000',
          no: 'Kart 1:10 000',
        },
        fit: 'contain',
      },
      {
        src: '/projects/the_road/04_render.webp',
        caption: {
          en: 'Render',
          no: 'Visualisering',
        },
      },
    ],
    processImages: [
      {
        src: '/projects/the_road/process_01_study.webp',
        caption: {
          en: 'Protective structures, model',
          no: 'Sikringskonstruksjoner, modell',
        },
      },
      {
        src: '/projects/the_road/01_model_detail.webp',
        caption: {
          en: 'Model, detail',
          no: 'Modell, detalj',
        },
      },
    ],
  },

  {
    id: 3,
    title: { en: 'Borgeskogen', no: 'Borgeskogen' },
    category: { en: 'AHO studio, Spring 2025', no: 'AHO-studio, vår 2025' },
    description: {
      en: 'Terrain, water and everyday access at Borgeskogen.',
      no: 'Terreng, vann og hverdagsadkomst i Borgeskogen.',
    },
    fullDescription: {
      en: 'The project moves from the large terrain at Borgeskogen down to the individual detail. With relief maps, models seen at eye level and a 1:50 construction section, we tested how ground, vegetation, drainage and local stone can meet where people move through the site.',
      no: 'Prosjektet går fra det store terrenget i Borgeskogen og ned til den enkelte detaljen. Med relieffkart, modeller sett i øyehøyde og et konstruksjonssnitt i 1:50 prøvde vi ut hvordan terreng, vegetasjon, drenering og lokal stein kan møtes der folk ferdes.',
    },
    facts: [
      { label: { en: 'Period', no: 'Periode' }, value: { en: '2025', no: '2025' } },
      {
        label: { en: 'Course', no: 'Kurs' },
        value: {
          en: '60.619. Systems: Hydropolis',
          no: '60.619. Systems: Hydropolis',
        },
      },
      { label: { en: 'Site', no: 'Sted' }, value: { en: 'Borgeskogen, Norway', no: 'Borgeskogen, Norge' } },
      { label: { en: 'Team', no: 'Team' }, value: { en: 'With Dimitra', no: 'Med Dimitra' } },
      {
        label: { en: 'Methods', no: 'Metoder' },
        value: { en: 'Terrain mapping, physical model, 1:50 section', no: 'Terrengkartlegging, fysisk modell, snitt 1:50' },
      },
    ],
    images: [
      {
        src: '/projects/borgeskogen/01_scene.webp',
        caption: {
          en: 'Model',
          no: 'Modell',
        },
      },
      {
        src: '/projects/borgeskogen/03_detail_section.webp',
        caption: {
          en: 'Section 1:50. Red granite, birch, poplar and rowan',
          no: 'Snitt 1:50. Rød granitt, bjørk, poppel og rogn',
        },
        fit: 'contain',
      },
      {
        src: '/projects/borgeskogen/02_scapemap.webp',
        caption: {
          en: 'Scapemap',
          no: 'Scapemap',
        },
        fit: 'contain',
      },
    ],
    processImages: [
      {
        src: '/projects/borgeskogen/process_01_board.webp',
        caption: {
          en: 'Aerial photo and terrain drawing',
          no: 'Flyfoto og terrengtegning',
        },
        fit: 'contain',
      },
    ],
  },

  {
    id: 4,
    title: {
      en: 'Røst',
      no: 'Røst',
    },
    category: {
      en: 'AHO studio, Spring 2023',
      no: 'AHO-studio, vår 2023',
    },
    description: {
      en: 'Settlement, stone walls and cultural landscape on Røstlandet.',
      no: 'Bebyggelse, steinmurer og kulturlandskap på Røstlandet.',
    },
    fullDescription: {
      en: 'The project began as group work in spring 2023, about Røstlandet and the pressure on its bird cliffs and cultural landscape. I continued it on my own in spring 2024. By laying orthophotos, relief, settlement and registered stone walls over each other, I looked at how terrain and water have shaped both the boundaries and the way people move around.',
      no: 'Prosjektet begynte som gruppearbeid våren 2023, og handlet om Røstlandet og presset på fuglefjellene og kulturlandskapet. Våren 2024 arbeidet jeg videre med det alene. Ved å legge ortofoto, relieff, bebyggelse og registrerte steinmurer over hverandre så jeg på hvordan terreng og vann har formet både grensene og måten folk ferdes på.',
    },
    facts: [
      {
        label: {
          en: 'Period',
          no: 'Periode',
        },
        value: {
          en: 'Spring 2023 / continued spring 2024',
          no: 'Vår 2023 / videreført vår 2024',
        },
      },
      {
        label: {
          en: 'Course',
          no: 'Kurs',
        },
        value: {
          en: '61.160. Commons – Place and territories in the north',
          no: '61.160. Fellesrom – Sted og territorier i nord',
        },
      },
      {
        label: {
          en: 'Site',
          no: 'Sted',
        },
        value: {
          en: 'Røstlandet, Røst',
          no: 'Røstlandet, Røst',
        },
      },
      {
        label: {
          en: 'Format',
          no: 'Format',
        },
        value: {
          en: 'Group C / independent continuation',
          no: 'Gruppe C / selvstendig videreføring',
        },
      },
    ],
    images: [
      {
        src: '/projects/rost/04-house-landscape.webp',
        caption: {
          en: 'House on Røstlandet',
          no: 'Hus på Røstlandet',
        },
      },
    ],
    imageRows: [
      {
        title: {
          en: 'Cartography',
          no: 'Kartografi',
        },
        subtitle: {
          en: 'Module 4 · Maps and territorial studies',
          no: 'Modul 4 · Kart og territorielle studier',
        },
        naturalAspect: true,
        images: [
          {
            src: '/projects/rost/10-site-plan-1-1000.webp',
            caption: {
              en: 'Site plan 1:1000',
              no: 'Situasjonsplan 1:1000',
            },
            fit: 'contain',
          },
          {
            src: '/projects/rost/16-settlement-section.webp',
            caption: {
              en: 'Settlement section',
              no: 'Bebyggelsessnitt',
            },
            fit: 'contain',
          },
          {
            src: '/projects/rost/13-cartography-settlement.webp',
            caption: {
              en: 'Røstlandet – settlement and landscape',
              no: 'Røstlandet – bebyggelse og landskap',
            },
            fit: 'contain',
          },
          {
            src: '/projects/rost/14-cartography-relief.webp',
            caption: {
              en: 'Relief and settlement',
              no: 'Relieff og bebyggelse',
            },
            fit: 'contain',
          },
          {
            src: '/projects/rost/09-settlement-change-analysis.webp',
            caption: {
              en: 'Settlement change 1:5000',
              no: 'Endring av bosetning 1:5000',
            },
            fit: 'contain',
          },
          {
            src: '/projects/rost/15-storm-surge-baseline.webp',
            caption: {
              en: 'Baseline and 200-year storm surge, 2023',
              no: 'Utgangspunkt og 200-års stormflo, 2023',
            },
            fit: 'contain',
            animationSrc: '/projects/rost/15-storm-surge-comparison.gif',
          },
          {
            src: '/projects/rost/17-grav-territorial-context.webp',
            caption: {
              en: 'Grav on Røstlandet',
              no: 'Grav på Røstlandet',
            },
            fit: 'contain',
          },
        ],
      },
      {
        title: {
          en: 'Grav – site and terrain',
          no: 'Grav – sted og terreng',
        },
        carousel: true,
        images: [
          {
            src: '/projects/rost/18-grav-study.webp',
            caption: {
              en: 'Grav – closer study',
              no: 'Grav – nærstudie',
            },
            fit: 'contain',
          },
          {
            src: '/projects/rost/08-terrain-model.webp',
            caption: {
              en: 'Terrain model',
              no: 'Terrengmodell',
            },
            fit: 'contain',
          },
        ],
      },
      {
        images: [
          {
            src: '/projects/rost/11-physical-model-overview.webp',
            caption: {
              en: 'Model 1:1000',
              no: 'Modell 1:1000',
            },
          },
          {
            src: '/projects/rost/12-physical-model-detail.webp',
            caption: {
              en: 'Model 1:1000, detail',
              no: 'Modell 1:1000, detalj',
            },
          },
        ],
      },
      {
        title: {
          en: 'A hidden cultural landscape',
          no: 'Et gjemt kulturlandskap',
        },
        subtitle: {
          en: 'The story of Røstlandet · Charcoal drawings and photographs',
          no: 'Røstlandets beretning · Kulltegninger og fotografier',
        },
        naturalAspect: true,
        images: [
          {
            src: '/projects/rost/19-charcoal-01.webp',
            caption: {
              en: 'Grav towards Hammer – charcoal drawing',
              no: 'Grav mot Hammer – kulltegning',
            },
            fit: 'contain',
          },
          {
            src: '/projects/rost/19-charcoal-02.webp',
            caption: {
              en: 'By the school and Querinihallen – charcoal drawing',
              no: 'Ved skolen og Querinihallen – kulltegning',
            },
            fit: 'contain',
          },
          {
            src: '/projects/rost/19-charcoal-03.webp',
            caption: {
              en: 'The causeway by Klippen chapel – charcoal drawing',
              no: 'Spongen ved Klippen bedehus – kulltegning',
            },
            fit: 'contain',
          },
          {
            src: '/projects/rost/20-causeway-01.webp',
            caption: {
              en: 'Traces in the grass',
              no: 'Spor i gresset',
            },
          },
          {
            src: '/projects/rost/20-causeway-02.webp',
            caption: {
              en: 'The causeway extending into the water',
              no: 'Spongen ut i vannet',
            },
          },
          {
            src: '/projects/rost/06-stone-causeway.webp',
            caption: {
              en: 'Stone causeway',
              no: 'Steinbygd spong',
            },
          },
          {
            src: '/projects/rost/20-causeway-04.webp',
            caption: {
              en: 'Stone, lichen and grass',
              no: 'Stein, lav og gress',
            },
          },
          {
            src: '/projects/rost/07-spatial-drawing.webp',
            caption: {
              en: 'Røst church – drawing',
              no: 'Røst kirke – tegning',
            },
            fit: 'contain',
          },
        ],
      },
      {
        title: {
          en: 'Field photographs',
          no: 'Feltfotografier',
        },
        quote: {
          text: {
            en: 'It’s a hell of a life, that’s why it’s dying out',
            no: 'Det er jo et hælvettes liv, det er derfor det dør ut',
          },
          attribution: {
            en: 'Roy, fisherman on Røst',
            no: 'Roy, fisker på Røst',
          },
        },
        naturalAspect: true,
        images: [
          {
            src: '/projects/rost/21-roy-finn.webp',
            caption: {
              en: 'Roy and Finn baiting fishing lines. Photo: Kamil Benon Rød',
              no: 'Roy og Finn på snurra. Foto: Kamil Benon Rød',
            },
          },
          {
            src: '/projects/rost/05-settlement-stone-walls.webp',
            caption: {
              en: 'Stone walls by Røst church',
              no: 'Steinmurer ved Røst kirke',
            },
          },
          {
            src: '/projects/rost/22-field-atmosphere.webp',
            caption: {
              en: 'Light over Røstlandet',
              no: 'Lys over Røstlandet',
            },
          },
          {
            src: '/projects/rost/23-coastal-horizon.webp',
            caption: {
              en: 'Water, islets and a low horizon',
              no: 'Vann, holmer og lav horisont',
            },
          },
        ],
      },
    ],
  },

  {
    id: 5,
    title: { en: 'Edge Landscape', no: 'Edge Landscape' },
    category: { en: 'AHO studio, Autumn 2024', no: 'AHO-studio, høst 2024' },
    description: {
      en: 'A blue-green park system linking forest edge, hidden streams and post-war housing at Rødtvet.',
      no: 'Et blågrønt parksystem som knytter sammen skogkant, skjulte bekker og etterkrigsbebyggelse på Rødtvet.',
    },
    fullDescription: {
      en: 'Rødtvet has been farmland, was built up with housing after the war, and is today a multicultural neighbourhood. Through fieldwork and aerial mapping we followed how forest edges, streams, housing, schools and roads shape everyday life there. “Structure Spaces of Tomorrow” proposes rain paths, community gardens and meeting places that connect the area and bring the hidden streams and the traces of farming back into view.',
      no: 'Rødtvet har vært jordbruksland, ble bygget ut med boliger etter krigen og er i dag et flerkulturelt nærmiljø. Gjennom feltarbeid og kartlegging fra flyfoto fulgte vi hvordan skogkanter, bekker, boliger, skoler og veier preger hverdagen der. «Structure Spaces of Tomorrow» foreslår regnveier, felleshager og møteplasser som binder området sammen og henter fram igjen de skjulte bekkene og sporene etter jordbruket.',
    },
    facts: [
      { label: { en: 'Period', no: 'Periode' }, value: { en: 'Autumn 2024', no: 'Høst 2024' } },
      {
        label: { en: 'Course', no: 'Kurs' },
        value: {
          en: '60.526. AHO 2024 Edge Landscape: Innovative Park Systems in Contemporary Cities',
          no: '60.526. AHO 2024 Edge Landscape: Innovative Park Systems in Contemporary Cities',
        },
      },
      { label: { en: 'Site', no: 'Sted' }, value: { en: 'Rødtvet, Oslo', no: 'Rødtvet, Oslo' } },
      {
        label: { en: 'Team', no: 'Team' },
        value: { en: 'With Maria Ólöf Sigurðardsdóttir', no: 'Med Maria Ólöf Sigurðardsdóttir' },
      },
    ],
    images: [
      {
        src: '/projects/edge-landscape/01-structure-plan.webp',
        caption: {
          en: 'Overall plan',
          no: 'Helhetsplan',
        },
      },
      {
        src: '/projects/edge-landscape/01-rain-path-collage.webp',
        caption: {
          en: 'Rain path – collage',
          no: 'Regnvei – collage',
        },
        fit: 'contain',
      },
      {
        src: '/projects/edge-landscape/04-community-garden.webp',
        caption: {
          en: 'Community Garden – collage',
          no: 'Felleshagen – collage',
        },
        fit: 'contain',
      },
      {
        src: '/projects/edge-landscape/05-existing-proposed-section.webp',
        fit: 'contain',
      },
    ],
    imageRows: [
      {
        columns: 3,
        naturalAspect: true,
        matchHorizontalHeight: true,
        images: [
          {
            src: '/projects/edge-landscape/06-field-study-01.webp',
            caption: {
              en: 'Field study 01',
              no: 'Feltstudie 01',
            },
          },
          {
            src: '/projects/edge-landscape/07-field-study-02.webp',
            caption: {
              en: 'Field study 02',
              no: 'Feltstudie 02',
            },
          },
          {
            src: '/projects/edge-landscape/08-field-study-03.webp',
            caption: {
              en: 'Field study 03',
              no: 'Feltstudie 03',
            },
          },
        ],
      },
      {
        naturalAspect: true,
        images: [
          {
            src: '/projects/edge-landscape/10-annotated-site-reading.webp',
            caption: {
              en: 'Site analysis - Rødtvet',
              no: 'Stedsanalyse - Rødtvet',
            },
          },
          {
            src: '/projects/edge-landscape/11-settlement-structure.webp',
            caption: {
              en: 'Settlement structure',
              no: 'Bebyggelsesstruktur',
            },
          },
          {
            src: '/projects/edge-landscape/12-routes-community-structure.webp',
            caption: {
              en: 'Routes and community',
              no: 'Ruter og fellesskap',
            },
          },
          {
            src: '/projects/edge-landscape/13-barriers-connections.webp',
            caption: {
              en: 'Barriers and connections',
              no: 'Barrierer og forbindelser',
            },
          },
          {
            src: '/projects/edge-landscape/14-future-landscape-structure.webp',
            caption: {
              en: 'Landscape structure',
              no: 'Landskapsstruktur',
            },
          },
        ],
      },
    ],
  },

  {
    id: 7,
    title: { en: 'Design by Entropy', no: 'Design by Entropy' },
    category: { en: 'Pre-diploma, AHO, Autumn 2025', no: 'Prediplom, AHO, høst 2025' },
    description: {
      en: 'How materials change over time, and what that means for the upkeep of Oslo\'s parks.',
      no: 'Hvordan materialer endrer seg over tid, og hva det betyr for driften av parker i Oslo.',
    },
    fullDescription: {
      en: 'The starting point was that wear and ageing can be part of the design, not just faults to be repaired. I looked at how weather, use, maintenance and detailing have left their mark on three parks in Oslo, talked to Bymiljøetaten and Sagene district, and read Parkinstruks. The work led to the Patina Card, a small tool to use in the field, and became the basis for the diploma project.',
      no: 'Utgangspunktet var at slitasje og aldring kan være en del av designet, og ikke bare feil som skal repareres. Jeg så på hvordan vær, bruk, drift og detaljering har satt spor i tre parker i Oslo, snakket med Bymiljøetaten og Bydel Sagene og leste Parkinstruks. Arbeidet førte til Patina Card, et lite verktøy til bruk i felt, og ble grunnlaget for diplomprosjektet.',
    },
    facts: [
      { label: { en: 'Period', no: 'Periode' }, value: { en: 'Autumn 2025', no: 'Høst 2025' } },
      {
        label: { en: 'Course', no: 'Kurs' },
        value: {
          en: '60.701. Pre-diploma for Urbanism and Landscape Architecture',
          no: '60.701. Prediplom for urbanisme og landskapsarkitektur',
        },
      },
      {
        label: { en: 'Cases', no: 'Case' },
        value: {
          en: 'Alexander Kiellands plass, Lakkegata Aktivitetspark, Rudolf Nilsens plass',
          no: 'Alexander Kiellands plass, Lakkegata Aktivitetspark, Rudolf Nilsens plass',
        },
      },
      {
        label: { en: 'Methods', no: 'Metoder' },
        value: {
          en: 'Interviews, field surveys, Patina Cards',
          no: 'Intervjuer, feltstudier, Patina Cards',
        },
      },
    ],
    images: [
      {
        src: '/projects/design-by-entropy/01-cover.webp',
        caption: {
          en: 'Cover',
          no: 'Forside',
        },
      },
    ],
    imageRows: [
      {
        columns: 2,
        naturalAspect: true,
        images: [
          {
            src: '/projects/design-by-entropy/02-case-page.webp',
            caption: {
              en: 'Case C – Rudolf Nilsens plass',
              no: 'Case C – Rudolf Nilsens plass',
            },
          },
          {
            src: '/projects/design-by-entropy/03-patina-cards.webp',
            caption: {
              en: 'Materials and wear in the parks',
              no: 'Materialer og slitasje i parkene',
            },
          },
        ],
      },
      {
        columns: 4,
        naturalAspect: true,
        uniformAspect: 'portrait',
        images: [
          {
            src: '/projects/design-by-entropy/04-detail-card.webp',
            caption: {
              en: 'AKP 01 - Granite fountain framing.',
              no: 'AKP 01 - Granittinnramming ved fontenen.',
            },
          },
          {
            src: '/projects/design-by-entropy/05-card-stone-feature.webp',
            caption: {
              en: 'AKP 02 - Wood railing.',
              no: 'AKP 02 - Trerekkverk.',
            },
          },
          {
            src: '/projects/design-by-entropy/06-card-climbing-wall.webp',
            caption: {
              en: 'AKP 03 - Stone feature and geomembrane liner.',
              no: 'AKP 03 - Steinelement og geomembran.',
            },
          },
          {
            src: '/projects/design-by-entropy/07-card-colored-benches.webp',
            caption: {
              en: 'LAP 01 - Pergola.',
              no: 'LAP 01 - Pergola.',
            },
          },
          {
            src: '/projects/design-by-entropy/08-card-lap-concrete-bench.webp',
            caption: {
              en: 'LAP 02 - Concrete bench.',
              no: 'LAP 02 - Betongbenk.',
            },
          },
          {
            src: '/projects/design-by-entropy/09-card-lap-climbing-wall.webp',
            caption: {
              en: 'LAP 03 - Concrete painted climbing wall.',
              no: 'LAP 03 - Klatrevegg i malt betong.',
            },
          },
          {
            src: '/projects/design-by-entropy/10-card-rnp-colored-benches.webp',
            caption: {
              en: 'RNP 01 - Colored concrete benches.',
              no: 'RNP 01 - Fargede betongbenker.',
            },
          },
          {
            src: '/projects/design-by-entropy/11-card-rnp-red-gravel.webp',
            caption: {
              en: 'RNP 02 - Red gravel.',
              no: 'RNP 02 - Rød grus.',
            },
          },
        ],
      },
    ],
  },

  {
    id: 6,
    title: { en: 'Perspective Engine', no: 'Perspective Engine' },
    category: { en: 'Decoding, Spring 2025', no: 'Decoding, vår 2025' },
    description: {
      en: 'An object in wood and acrylic that changes with where you stand.',
      no: 'Et objekt i tre og akryl som endrer seg med hvor du står.',
    },
    fullDescription: {
      en: 'Four laser-engraved acrylic panels overlap, each with its own viewpoint: human, animal, artificial and speculative. What you see depends on where you stand. I developed the object in dialogue with AI, to find out what it adds and where it falls short when it gets a say in design choices, proportions, fabrication and presentation.',
      no: 'Fire lasergraverte akrylplater overlapper hverandre, hver med sitt perspektiv: menneskelig, animalsk, kunstig og spekulativt. Hva du ser, avhenger av hvor du står. Jeg utviklet objektet i dialog med KI, for å finne ut hva den tilfører og hvor den kommer til kort når den får være med på designvalg, proporsjoner, fabrikasjon og presentasjon.',
    },
    facts: [
      { label: { en: 'Period', no: 'Periode' }, value: { en: 'Spring 2025', no: 'Vår 2025' } },
      { label: { en: 'Course', no: 'Kurs' }, value: { en: 'Decoding', no: 'Decoding' } },
      {
        label: { en: 'Format', no: 'Format' },
        value: { en: 'Independent physical artefact', no: 'Selvstendig fysisk objekt' },
      },
      {
        label: { en: 'Process', no: 'Prosess' },
        value: { en: 'AI-assisted design dialogue and fabrication', no: 'KI-støttet designdialog og fabrikasjon' },
      },
    ],
    images: [
      {
        src: '/projects/perspective-engine/01-artifact-oblique.webp',
        fit: 'dark-contain',
        caption: {
          en: 'Oblique view',
          no: 'Sett på skrå',
        },
      },
      {
        src: '/projects/perspective-engine/02-artifact-front.webp',
        fit: 'dark-contain',
        caption: {
          en: 'Front view',
          no: 'Sett forfra',
        },
      },
    ],
  },
];
