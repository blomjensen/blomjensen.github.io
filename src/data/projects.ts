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
      en: 'Avalanche protection for FV55 at Kjenesskreda, Balestrand.',
      no: 'Skredsikring av FV55 ved Kjenesskreda, Balestrand.',
    },
    fullDescription: {
      en: 'At Kjenesskreda near Balestrand, FV55 follows the narrow edge of Esefjorden, where avalanches, debris and runoff come down towards the road. A bridge across the fjord has been discussed for decades. We looked instead at how the existing road can be protected. Modular walls, a gallery and an avalanche dam slow, redirect and collect snow and debris. Parts can be replaced, and the clearing and repair work stays visible from the road. We used terrain data, point clouds, avalanche registrations and simulations, and tested the design in a 1:200 working model.',
      no: 'Ved Kjenesskreda nær Balestrand følger FV55 den smale kanten langs Esefjorden, der snøskred, løsmasser og avrenning kommer ned mot veien. En bro over fjorden har vært diskutert i flere tiår. Vi så i stedet på hvordan den eksisterende veien kan sikres. Modulære vegger, et skredgalleri og en skredvoll bremser, leder og samler snø og løsmasser. Deler kan skiftes ut, og arbeidet med å rydde og reparere er synlig fra veien. Vi brukte terrengdata, punktskyer, skredregistreringer og simuleringer, og prøvde ut forslaget i en arbeidsmodell i 1:200.',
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
      en: 'Road protection along Rv13 at Lonavatnet.',
      no: 'Veisikring langs Rv13 ved Lonavatnet.',
    },
    fullDescription: {
      en: 'The project is about protecting Rv13 where the road runs close to Lonavatnet. We mapped the site and built physical models of the slope, the road and the protective structures.',
      no: 'Prosjektet handler om sikring av Rv13 der veien går tett langs Lonavatnet. Vi kartla stedet og bygde fysiske modeller av skråningen, veien og sikringskonstruksjonene.',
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
      en: 'Terrain, planting and local stone at Borgeskogen.',
      no: 'Terreng, beplantning og lokal stein i Borgeskogen.',
    },
    fullDescription: {
      en: 'The project goes from relief maps of the terrain to a 1:50 construction section. The section shows a planted berm with birch, rowan and upright beech, built up on rocks that drain the water and give the roots something to hold on to. The gravel is local red granite and the curb is tønsbergite, a stone from the area.',
      no: 'Prosjektet går fra relieffkart over terrenget til et konstruksjonssnitt i 1:50. Snittet viser en beplantet voll med bjørk, rogn og søylebøk, bygget opp på stein som drenerer vannet og gir røttene feste. Grusen er lokal rød granitt, og kantsteinen er tønsbergitt, en stein fra området.',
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
      en: 'The project began as group work about Røstlandet in spring 2023, and I continued it on my own in spring 2024. It is about the cultural landscape on the island, and includes maps of relief, settlement and registered stone walls, along with models, charcoal drawings and photographs. One study compares the present situation with a 200-year storm surge.',
      no: 'Prosjektet begynte som gruppearbeid om Røstlandet våren 2023, og våren 2024 arbeidet jeg videre med det alene. Det handler om kulturlandskapet på øya, og består av kart over relieff, bebyggelse og registrerte steinmurer, sammen med modeller, kulltegninger og foto. En av studiene sammenligner dagens situasjon med en 200 års stormflo.',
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
      en: 'Rain paths and community gardens at Rødtvet, Oslo.',
      no: 'Regnveier og felleshager på Rødtvet i Oslo.',
    },
    fullDescription: {
      en: 'Rødtvet lies between the forest edge and the main road, with villas, small houses and apartment blocks side by side. We did fieldwork and mapped the streams Sandåsbekken and Veitvetbekken, the types of housing, the paths and the barriers. Among other things we noted that one of the housing courtyards faces inwards, and that a wall of trees closes off the view of Groruddalen. “Structure Spaces of Tomorrow” proposes rain paths and community gardens for the area.',
      no: 'Rødtvet ligger mellom skogkanten og hovedveien, med villaer, småhus og blokker side om side. Vi gjorde feltarbeid og kartla Sandåsbekken og Veitvetbekken, boligtypene, gangforbindelsene og barrierene. Vi noterte blant annet at et av boligtunene vender innover, og at en vegg av trær stenger for utsikten mot Groruddalen. «Structure Spaces of Tomorrow» foreslår regnveier og felleshager i området.',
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
      en: 'Material change as a starting point for design, studied in three Oslo parks.',
      no: 'Materialendring som utgangspunkt for design, undersøkt i tre parker i Oslo.',
    },
    fullDescription: {
      en: 'The project uses material change as a starting point for design. I surveyed details in three Oslo parks, talked to Bymiljøetaten and Sagene district, and read Parkinstruks. The result is the Patina Cards. Each card takes one detail and describes the material, how it looks and works today, what is likely to wear it down, and what can be learned for the next design.',
      no: 'Prosjektet bruker materialendring som utgangspunkt for design. Jeg undersøkte detaljer i tre parker i Oslo, snakket med Bymiljøetaten og Bydel Sagene og leste Parkinstruks. Resultatet er Patina Cards. Hvert kort tar for seg én detalj og beskriver materialet, hvordan den ser ut og fungerer i dag, hva som trolig sliter på den, og hva man kan ta med seg til neste design.',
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
      en: 'An object in wood and acrylic, developed in dialogue with AI.',
      no: 'Et objekt i tre og akryl, utviklet i dialog med KI.',
    },
    fullDescription: {
      en: 'Four laser-engraved acrylic panels stand one behind the other in a wooden base. They represent a human, an animal, an artificial and a speculative viewpoint, and the lines overlap differently depending on where you stand. I developed the object in dialogue with AI, from design choices to fabrication, to test both the possibilities and the limits of working that way.',
      no: 'Fire lasergraverte akrylplater står bak hverandre i en trefot. De representerer et menneskelig, et animalsk, et kunstig og et spekulativt perspektiv, og linjene overlapper ulikt etter hvor du står. Jeg utviklet objektet i dialog med KI, fra designvalg til fabrikasjon, for å teste både mulighetene og begrensningene ved å arbeide slik.',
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
