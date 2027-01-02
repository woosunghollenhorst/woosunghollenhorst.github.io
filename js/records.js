/* ------------------------------------------------------------------
   THE RECORDS
   What the site says, in English. The German texts are in
   js/records-de.js, the places on the map in js/places.js.

   Each { ... } block below is one record on the wall, in order.
   To add a record: copy a whole block, paste it where you want it,
   and change the text. The wall makes room for it by itself.

   id       short name for the link, letters and hyphens only (yoursite/#id)
   title    name under the record
   short    a shorter name for phones (optional)
   about    one line under the title: what it is
   vinyl    colour of the record. Two colours make a half-and-half record:
            ['#2c4c9c', '#f3e4dc']
   label    colour of the round paper label
   mark     one short word or number for the middle of the label
   tune     name and file of the music. Any .mp3 in the music folder works.
            Leave it out and the record borrows one of the others.
            With by, the musician stands under the tune and at the end of
            the sleeve.
            It can also say when it was recorded (year), link to the
            musician (url) and name a licence such as 'CC BY 4.0'.
   heading  big title on the sleeve (leave out to reuse the title)
   intro    the line below it
   cover    the picture on the sleeve, drawn from your numbers. Choose one:
              { photo: 'images/file.jpg', alt: 'what it shows' }
              { words: ['Hello', 'Hallo'] }       words written in circles
              { squares: 500 }                    one square per thing
              { dots: 145, light: 118 }           dots, some of them lit
              { rings: 33 }                       one ring per thing
              { arcs: [80, 74.8, 68.3] }          percentages
              { bars: [4, 9, 6] }                 any numbers
              { pins: [6, 6] }                    rows of pins
              { fibres: 3 }                       lines leaving one point
              { spans: [['2018-10', '2024-06']] } periods on a timeline
              { wave: [8, 30, 90, 40] }           the shape of a sound
              { duel: { … } }                     the guessing game on “BERT vs Gemma”
   facts    short label: answer pairs
   notes    the text. Each part can have heading, when, text, list,
            bars (a small chart; add true to make a row stand out),
            jobs (CV entries), skills or images.
   links    buttons at the end

   The entries of the CV can also have
   from, to    '2027-02', and to: 'now' while it is still going on.
               They draw the groove on the big record.
   month       for something finished within one month
   groove      a shorter name for the record. Without room for it, the groove shows the mark
   record      the id of the record that tells more about it
   colour      the colour of the groove, if not that of the record
   Each of its skills is a name and the ids of the records where it was used.
   ------------------------------------------------------------------ */

window.OWNER = {
  name: 'Woo-Sung Hollenhorst',
  email: 'woohollenhorst@gmail.com',
  linkedin: 'https://www.linkedin.com/in/woo-sung-hollenhorst-b05386220/',
  github: 'https://github.com/woosunghollenhorst'
};

window.RECORDS = [
  {
    id: 'hello',
    title: 'Hello',
    about: 'Who I am',
    vinyl: '#c83f27',
    label: '#fbe7c8',
    mark: 'Hi',
    tune: { name: 'Vincent in Paris', file: 'music/vincent-in-paris.mp3', by: 'Justin Allan Arnold', url: 'https://www.ifnessfreemusic.com', licence: 'CC BY 4.0' },
    heading: 'Hello, I’m Woo-Sung',
    intro: 'Business analytics graduate with a background in sales and project management.',
    cover: { words: ['Hello', '안녕하세요', 'Hallo'] },
    notes: [
      { text: 'I’m German-Korean and grew up between the two countries. I’ve studied in South Korea, Germany and Ireland, and worked in Germany and Poland.' },
      { text: 'My first jobs were in project management, business intelligence and B2B sales. They taught me how to turn complex ideas into action, and that’s still what I want from a forecast or a dashboard: it should help someone decide.' },
      {
        heading: 'What I work with',
        list: [
          'Python (pandas, scikit-learn, PyTorch), SQL, Power BI and Excel',
          'Forecasting, machine learning and language models',
          'German, Korean and English, all fluent'
        ]
      },
      { heading: 'Away from the desk', text: 'I love to travel. The map on the wall shows every place I’ve been to.' }
    ],
    links: [
      { text: 'Email me', url: 'mailto:woohollenhorst@gmail.com' },
      { text: 'LinkedIn', url: 'https://www.linkedin.com/in/woo-sung-hollenhorst-b05386220/' }
    ]
  },

  {
    id: 'now',
    title: 'Now recording',
    short: 'Now',
    about: 'Current work',
    vinyl: '#f6ecdb',
    label: '#c83f27',
    mark: 'REC',
    tune: { name: 'Night in Venice', file: 'music/night-in-venice.mp3', by: 'Kevin MacLeod', url: 'https://incompetech.com', licence: 'CC BY 4.0' },
    intro: 'My new job, and what I’m building in my free time.',
    cover: { wave: [13, 33, 53, 51, 55, 63, 75, 73, 88, 67, 81, 69, 75, 72, 80, 75, 86, 76, 82, 72, 80, 70, 87, 73, 92, 71, 91, 86, 82, 86, 86, 92, 100, 83, 96, 87, 100, 71, 71, 22] },
    facts: { 'Last updated': 'December 2026' },
    notes: [
      { heading: 'A new job', text: 'In early 2027 I start as a Partner Manager at Accenture in Dublin.' },
      { heading: 'On my own time', text: 'I’m building a forecast for ten stocks from different countries and industries. It will collect the news about each company, judge whether it’s good or bad, as in my BERT project, and show the result in Power BI.' }
    ]
  },

  {
    id: 'cv',
    title: 'The CV',
    short: 'CV',
    about: 'Work and studies',
    vinyl: '#211c1a',
    label: '#eeb031',
    mark: 'CV',
    tune: { name: 'Backbay Lounge', file: 'music/backbay-lounge.mp3', by: 'Kevin MacLeod', url: 'https://incompetech.com', licence: 'CC BY 4.0' },
    heading: 'Curriculum vinyl',
    intro: 'Business analytics graduate with experience in business intelligence, sales and project management.',
    cover: { career: true },
    links: [
      { text: 'Download the CV (PDF)', url: 'cv/Woo-Sung-Hollenhorst-CV.pdf' },
      { text: 'Email me', url: 'mailto:woohollenhorst@gmail.com' },
      { text: 'LinkedIn', url: 'https://www.linkedin.com/in/woo-sung-hollenhorst-b05386220/' }
    ],
    notes: [
      { heading: 'Profile', text: 'I’m comfortable taking analytics work from end to end: data cleaning, forecasting and machine learning, through to Power BI dashboards and recommendations that non-technical teams can act on. My experience comes from Germany, Poland and Ireland, and I’m fluent in English, German and Korean.' },
      {
        heading: 'Education',
        groove: 1,
        jobs: [
          {
            role: 'MSc Business Analytics', place: 'Dublin City University, Ireland', when: 'September 2025 to September 2026',
            from: '2025-09', to: '2026-09', mark: 'MSc',
            list: ['Upper second-class honours (2.1), equivalent to a German grade of 1.2.', 'Core work in SQL, Python, Power BI, Quarto and machine learning.']
          },
          {
            role: 'BA International Business', place: 'Karlshochschule International University, Karlsruhe, Germany', when: 'October 2018 to June 2024',
            from: '2018-10', to: '2024-06', record: 'thesis', colour: '#f1dcba',
            list: [
              'Intercultural management, with a semester at Youngsan University in South Korea.',
              'German grade 2.3, equivalent to a 2.1 honours degree.',
              'Thesis: “The impact of the Covid-19 pandemic on the consumer behaviour of online shopping in Germany”.'
            ]
          },
          {
            role: 'International Baccalaureate Diploma', place: 'Busan International Foreign School, South Korea', when: '2011 to 2018', mark: 'IB',
            list: ['Higher level: chemistry, physics and Korean. Standard level: English, mathematics and psychology.']
          }
        ]
      },
      {
        heading: 'Selected projects',
        groove: 3,
        jobs: [
          {
            role: 'Predictive inventory optimisation', place: 'Agvance and Animal Farmacy, with Python, Power BI, Shopify and Streamlit', when: 'August 2026',
            month: '2026-08', groove: 'Predictive inventory', record: 'agvance',
            list: [
              'In a team of six, built a dashboard for demand forecasting and inventory optimisation. It covers around 500 products of two firms that share a warehouse, and follows the CRISP-DM process.',
              'Compared forecasting methods from statistics, machine learning and deep learning (ARIMA, SARIMA, XGBoost, LSTM), including products with intermittent demand, based on a systematic literature review (PRISMA).',
              'Prototyped it in Power BI and Streamlit and delivered the final version in Streamlit for warehouse and purchasing staff.'
            ]
          },
          {
            role: 'LLM sentiment analysis', place: 'A comparison of two language models, with Python and machine learning', when: 'April 2026',
            month: '2026-04', record: 'sentiment',
            list: ['Fine-tuned and benchmarked a BERT model against a Gemma model for sentiment classification, running the full pipeline on my own computer.']
          },
          {
            role: 'Fraud detection dashboard', place: 'Coursework, with Power BI, Excel and SQL', when: 'November 2025',
            month: '2025-11', record: 'dashboards',
            list: ['Designed an interactive Power BI dashboard that brings out patterns in transaction data.']
          }
        ]
      },
      {
        heading: 'Experience',
        groove: 2,
        jobs: [
          {
            role: 'Sales Representative, DACH region', place: 'LS Cable & System, Dzierżoniów, Poland', when: 'February to July 2023',
            from: '2023-02', to: '2023-07', groove: 'Sales Representative', record: 'ls-cable',
            list: [
              'Handled fibre-optic cable sales across Germany, Austria and Switzerland as the main English- and German-speaking contact for customers.',
              'Prepared pricing offers, resolved technical and commercial queries, and built relationships with multiple accounts.'
            ]
          },
          {
            role: 'Business Intelligence Analyst, Marketing', place: 'TE Connectivity, Bensheim, Germany', when: 'August 2022 to January 2023',
            from: '2022-08', to: '2023-01', groove: 'Business Intelligence', record: 'te',
            list: [
              'Analysed competitor, customer and market data to support product managers, sales and strategy teams.',
              'Built Power BI and Excel dashboards that turned raw data into visual market insights, and maintained the internal market-insights website.'
            ]
          },
          {
            role: 'Project Management Execution Excellence', place: 'TE Connectivity, Bensheim, Germany', when: 'February to July 2022',
            from: '2022-02', to: '2022-07', groove: 'Project Management', record: 'te',
            list: [
              'Supported internal and external projects using agile methods.',
              'Organised and helped deliver several PMP and project-management training sessions.',
              'Contributed to building an online project-management training platform.'
            ]
          }
        ]
      },
      {
        heading: 'Skills, and where I used them',
        text: 'Each small record is a job or a project. Click one to read more.',
        skills: [
          ['Python', ['agvance', 'sentiment']],
          ['SQL', ['dashboards']],
          ['Power BI', ['te', 'agvance', 'dashboards']],
          ['Excel', ['te', 'dashboards']],
          ['PyTorch', ['sentiment']],
          ['Streamlit', ['agvance']],
          ['Machine learning', ['agvance', 'sentiment']],
          ['Time-series forecasting', ['agvance']],
          ['NLP and LLMs', ['sentiment']],
          ['Data visualisation', ['te', 'agvance', 'dashboards']],
          ['Business intelligence', ['te', 'dashboards']],
          ['Agile project management', ['te']]
        ]
      },
      {
        facts: {
          'Also': 'pandas, scikit-learn, Quarto, Git and GitHub, Looker, predictive modelling, stakeholder communication, cross-cultural collaboration, problem solving',
          'Languages': 'English, German and Korean, all fluent',
          'Nationality': 'German',
          'References': 'Available on request',
          'Email': OWNER.email
        }
      }
    ]
  },

  {
    id: 'agvance',
    title: 'One shared warehouse',
    short: 'Warehouse',
    about: 'Forecasting',
    vinyl: '#2d6a49',
    label: '#f5d38f',
    mark: '500',
    tune: { name: 'Apero Hour', file: 'music/apero-hour.mp3', by: 'Kevin MacLeod', url: 'https://incompetech.com', licence: 'CC BY 4.0' },
    intro: 'Demand forecasting and stock planning for Agvance and Animal Farmacy.',
    cover: { squares: 500 },
    facts: {
      'My part': 'One of a consultancy team of six',
      'When': 'Finished in August 2026',
      'Where': 'MSc consultancy project, Dublin City University',
      'Tools': 'Python, Streamlit, Power BI, Google Cloud, Shopify data'
    },
    notes: [
      { heading: 'The question', text: 'Agvance and Animal Farmacy are two firms that keep about 500 products in the same warehouse. They wanted to see what to reorder, and when, before a shelf runs empty.' },
      {
        heading: 'What we did',
        list: [
          'Followed the CRISP-DM process from the business question to a working tool.',
          'Compared ARIMA, SARIMA, XGBoost and LSTM forecasts, including for products that only sell now and then.',
          'Backed the choice of methods with a systematic literature review (PRISMA).',
          'Prototyped the dashboard in Power BI and Streamlit, then delivered it in Streamlit, with one view for managers and one for the warehouse.'
        ]
      },
      { heading: 'How it turned out', text: 'Both firms got a dashboard made for their warehouse and purchasing staff. On the System Usability Scale it scored 82 out of 100 with five outside experts, and 80 with the client.' }
    ]
  },

  {
    id: 'sentiment',
    title: 'BERT vs Gemma',
    short: 'BERT',
    about: 'Sentiment analysis',
    vinyl: ['#2c4c9c', '#f2d9d0'],
    label: '#fff6ea',
    mark: '80%',
    tune: { name: 'Cool Vibes', file: 'music/cool-vibes.mp3', by: 'Kevin MacLeod', url: 'https://incompetech.com', licence: 'CC BY 4.0' },
    intro: 'Can a small, fine-tuned model read financial news better than a larger general one?',
    cover: {
      /* The guessing game. For another sentence, copy one line: the text in both languages, the site it is from,
         what it is, and what each of the two said (positive, neutral or negative). */
      duel: {
        sides: ['Gemma', 'BERT'],
        news: [
          { en: 'There’s no telling if Starboard will prevail in a looming proxy fight with Yahoo.', de: 'Ob sich Starboard in einem drohenden Machtkampf mit Yahoo durchsetzt, lässt sich nicht sagen.', from: 'venturebeat.com', is: 'neutral', BERT: 'neutral', Gemma: 'negative' },
          { en: '… growth strategy that looks a lot like some successful investments of the past decade.', de: '… Wachstumsstrategie, die stark an einige erfolgreiche Investments der letzten zehn Jahre erinnert.', from: 'fool.com', is: 'positive', BERT: 'neutral', Gemma: 'positive' },
          { en: 'These three telecom operators are not generating substantial increase in revenues.', de: 'Diese drei Telekomanbieter erzielen kein nennenswertes Umsatzwachstum.', from: 'telecomlead.com', is: 'negative', BERT: 'negative', Gemma: 'neutral' },
          { en: '… the new grapple increases productivity in thinning or heavy load applications.', de: '… der neue Greifer steigert die Produktivität beim Durchforsten und bei schweren Lasten.', from: 'rockroadrecycle.com', is: 'positive', BERT: 'neutral', Gemma: 'positive' },
          { en: '… the plan’s compensation was insufficient both in size and in who the plan benefited.', de: '… die Entschädigung reiche nicht aus, weder in der Höhe noch beim Kreis der Begünstigten.', from: 'topclassactions.com', is: 'negative', BERT: 'negative', Gemma: 'neutral' }
        ],
        end: {
          en: 'These are sentences where the two disagreed. Over all 500 in the test, BERT got 400 right and Gemma 374.',
          de: 'Bei diesen Sätzen waren sich die beiden nicht einig. Von allen 500 im Test hat BERT 400 richtig erkannt und Gemma 374.'
        }
      }
    },
    facts: {
      'When': 'April 2026',
      'Where': 'MSc coursework, Dublin City University',
      'Data': '10,000 news sentences from the NOSIBLE financial sentiment set',
      'Tools': 'Python, PyTorch, Hugging Face, Optuna, run on my own RTX 4080'
    },
    notes: [
      { heading: 'The question', text: 'I compared two ways of sorting financial news into positive, neutral and negative. One was to fine-tune BERT on the task. The other was to simply ask Gemma 4, with and without a few examples.' },
      {
        bars: {
          title: 'Accuracy, in per cent',
          max: 100,
          rows: [['BERT, fine-tuned', 80.0], ['Gemma 4, no examples', 74.8], ['Gemma 4, with examples', 68.3]]
        }
      },
      {
        heading: 'What I found',
        list: [
          'BERT was the most accurate and about nine times faster: 11 milliseconds per sentence, against 101 for Gemma.',
          'The gap came from neutral news. In testing, BERT recognised 79 per cent of it and Gemma 59.',
          'Giving Gemma examples did not help here. Its accuracy went down.'
        ]
      }
    ]
  },

  {
    id: 'dashboards',
    title: 'Power BI dashboards',
    short: 'Power BI',
    about: 'Sales and fraud',
    vinyl: '#e9ab25',
    label: '#4a2a1a',
    mark: 'BI',
    tune: { name: 'Hep Cats', file: 'music/hep-cats.mp3', by: 'Kevin MacLeod', url: 'https://incompetech.com', licence: 'CC BY 4.0' },
    intro: 'Interactive reports on sales and fraud, built in Power BI.',
    cover: { bars: [4794.35, 3722.62, 3250.13, 2936.60, 2052.75] },
    facts: {
      'Tools': 'Power BI, SQL, Excel'
    },
    notes: [
      {
        heading: 'Sales performance',
        text: 'BuildRight is a made-up company that sells across five regions. The report has five pages: an overview, customers and markets, products, sales, and every single transaction. You can filter all of them by year, category and region.',
        images: [
          { src: 'images/dashboard-overview.webp', alt: 'BuildRight overview page with sales, profit, discount and tax figures, charts by channel and region, and a sales target gauge', caption: 'The overview page' },
          { src: 'images/dashboard-sales.webp', alt: 'BuildRight sales page with sales by representative, monthly trend and sales target', caption: 'The sales page' }
        ]
      },
      { heading: 'Fraud detection', text: 'A coursework project from November 2025: an interactive dashboard that brings out patterns in transaction data, built with Power BI, Excel and SQL.' }
    ]
  },

  {
    id: 'te',
    title: 'TE Connectivity',
    short: 'TE',
    about: 'BI and projects',
    vinyl: '#df6f1f',
    label: '#fff1dc',
    mark: 'TE',
    tune: { name: 'Deuces', file: 'music/deuces.mp3', by: 'Kevin MacLeod', url: 'https://incompetech.com', licence: 'CC BY 4.0' },
    intro: 'A year in project management and business intelligence in Bensheim.',
    cover: { pins: [6, 6] },
    facts: {
      'When': 'February 2022 to January 2023',
      'Where': 'Bensheim, Germany',
      'Tools': 'Power BI, Excel, SharePoint'
    },
    notes: [
      {
        heading: 'Business intelligence, Marketing',
        when: 'August 2022 to January 2023',
        list: [
          'Analysed competitor, customer and market data for product managers, sales and strategy teams.',
          'Built Power BI and Excel dashboards that turned raw data into market insights.',
          'Looked after the internal market-insights website and edited its monthly newsletter.',
          'Followed the news from four markets: automotive, commercial vehicles, industrial and medical.'
        ]
      },
      {
        heading: 'Project management, Execution Excellence',
        when: 'February to July 2022',
        list: [
          'Supported internal and external projects using agile methods.',
          'Organised and helped deliver PMP and project-management training sessions.',
          'Helped build an online platform for project-management training.'
        ]
      }
    ]
  },

  {
    id: 'ls-cable',
    title: 'LS Cable & System',
    short: 'LS Cable',
    about: 'B2B sales',
    vinyl: '#1a7b78',
    label: '#ffe3b8',
    mark: 'LS',
    tune: { name: 'Lobby Time', file: 'music/lobby-time.mp3', by: 'Kevin MacLeod', url: 'https://incompetech.com', licence: 'CC BY 4.0' },
    intro: 'Selling fibre-optic cable to Germany, Austria and Switzerland.',
    cover: { fibres: 3 },
    facts: {
      'My part': 'Sales Representative, DACH region',
      'When': 'February to July 2023',
      'Where': 'Dzierżoniów, Poland'
    },
    notes: [
      {
        heading: 'What I did',
        list: [
          'Was the main English- and German-speaking contact for customers in three countries.',
          'Prepared pricing offers.',
          'Sorted out technical and commercial questions.',
          'Built relationships with multiple accounts.'
        ]
      }
    ]
  },

  {
    id: 'thesis',
    title: 'Shopping in lockdown',
    short: 'Lockdown',
    about: 'Bachelor thesis',
    vinyl: '#7b2f55',
    label: '#f7c9bd',
    mark: '191',
    tune: { name: 'Worried and Lonesome Blues', file: 'music/worried-and-lonesome-blues.mp3', by: 'James P. Johnson', year: 1923 },
    intro: 'How Covid-19 changed online shopping in Germany.',
    cover: { dots: 145, light: 118 },
    facts: {
      'When': '2024',
      'Where': 'Karlshochschule International University, Karlsruhe',
      'Method': 'Survey and in-depth interviews'
    },
    notes: [
      { heading: 'How I did it', text: 'I collected 191 survey answers, many of them by stopping people on the streets of Bensheim, Frankfurt and Heidelberg, and held six in-depth interviews. I analysed the 145 answers from people who had lived mainly in Germany during the pandemic.' },
      {
        bars: {
          title: 'Online shopping compared with before Covid-19, in per cent of answers',
          max: 60,
          rows: [['Much more', 24.8, true], ['A little more', 56.6, true], ['The same', 13.8], ['A little less', 3.4], ['Much less', 1.4]]
        }
      },
      {
        heading: 'What I found',
        list: [
          '81 per cent shopped online more often.',
          'Home and garden more than tripled: 45 people bought it online, up from 13.',
          'The main reasons were limited access to shops and safety concerns.',
          '61 per cent planned to keep shopping online as much as they did then.'
        ]
      },
      { heading: 'What I would change', text: 'The sample leaned young, which limits what it says about older shoppers. Next time I would reach a wider mix of people and do more interviews.' }
    ]
  },

  {
    id: 'swapfiets',
    title: 'Swapfiets in winter',
    short: 'Swapfiets',
    about: 'Marketing strategy',
    vinyl: '#3f97cf',
    label: '#fdf3e2',
    mark: '33',
    tune: { name: 'George Street Shuffle', file: 'music/george-street-shuffle.mp3', by: 'Kevin MacLeod', url: 'https://incompetech.com', licence: 'CC BY 4.0' },
    intro: 'A plan to win bike subscribers in Karlsruhe during the cold months.',
    cover: { rings: 33 },
    facts: {
      'My part': 'Led a team of five',
      'When': 'January 2020',
      'Where': 'Company project with Swapfiets, Karlshochschule'
    },
    notes: [
      { heading: 'The question', text: 'Swapfiets offers bikes by subscription. You can spot them by the blue front tyre. How could they find new customers in Karlsruhe in winter?' },
      {
        heading: 'What we did',
        list: [
          'Ran a street survey in Karlsruhe.',
          'Grouped people with the Sinus-Milieus model and estimated the market for the most promising groups.',
          'Chose the “Escapist” group as the target: a potential market of about 29,000 people in the city, and a good fit with the service.',
          'Proposed posters and guerrilla marketing, including mural art and a cycling parade.'
        ]
      },
      { heading: 'How it turned out', text: 'Winter tyres were the most requested extra overall, with 33 answers. The company later carried out a similar strategy.' }
    ]
  }
];
