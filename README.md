# Record box portfolio

The portfolio of Woo-Sung Hollenhorst: a record box that opens to a turntable and a wall of records. Each record is a project or a chapter, with its own jazz tune.

It is a plain website with no build step. Open `index.html` in a browser and it runs.

## Where it is online

GitHub Pages shows the `main` branch of this repository at [woosunghollenhorst.github.io](https://woosunghollenhorst.github.io). Every change that is committed here appears on the site by itself, usually within a few minutes. The setting is under **Settings**, **Pages**: deploy from a branch, `main`, `/ (root)`.

## Change something later

You can do all of this on github.com, also on a phone. Open the file in your repository, press the pencil, change the text and press **Commit changes**. The site updates by itself a few minutes later.

**A new place on the map:** open `js/places.js` and type the country on a new line, in English or German. The map fills it with its flag and counts it. A few words after it are optional:

```
Canada
Canada: Toronto and the lakes. | Toronto und die Seen.
```

**What you are working on now:** open `js/records.js`, find `id: 'now'` and change the text and the date. The German version is in `js/records-de.js`, under `'now'`.

**A new job on the CV:** open `js/records.js`, find `id: 'cv'` and copy one of the entries under `Experience`. With `from` and `to` it also becomes a groove on the big record. Do the same in `js/records-de.js`.

```js
{
  role: 'Job title', place: 'Company, city, country', when: 'Since February 2027',
  from: '2027-02', to: 'now', mark: 'Co',
  list: ['What you do.', 'What came out of it.']
},
```

**Any other text:** English is in `js/records.js`, German in `js/records-de.js`. A text that is missing in German is shown in English.

**The language switch:** the small flag record is drawn in `js/language.js`, under `SIDES`. `middle` is the colour behind the letters.

## Add a record

Copy this into the list in `js/records.js` and change it. Only `id`, `title`, `about`, `vinyl` and `label` are required. The top of the file explains each field.

```js
{
  id: 'new-project',
  title: 'New project',
  about: 'What it is',
  vinyl: '#5b6f3a',
  label: '#fbe7c8',
  mark: 'NP',
  tune: { name: 'Cool Vibes', file: 'music/cool-vibes.mp3', by: 'Kevin MacLeod', url: 'https://incompetech.com', licence: 'CC BY 4.0' },
  intro: 'One sentence about it.',
  cover: { bars: [3, 5, 9, 12] },
  facts: { 'When': '2027', 'Tools': 'Python, SQL' },
  notes: [
    { heading: 'The question', text: 'What needed solving?' },
    { heading: 'What I did', list: ['First step.', 'Second step.'] },
    { heading: 'How it turned out', text: 'The result.' }
  ],
  links: [{ text: 'See the code', url: 'https://github.com/...' }]
},
```

Every block ends with a comma. If a comma or quotation mark goes missing, the page tells you. Once it is online, it also names the line.

## Another sentence for “BERT vs Gemma”

The five sentences of the guessing game are in `js/records.js`, under `duel`. Copy one line and change it:

```js
{ en: 'The text in English.', de: 'Der Text auf Deutsch.', from: 'website.com', is: 'positive', BERT: 'neutral', Gemma: 'positive' },
```

`is` is the right answer, `BERT` and `Gemma` are what the two models said. The count and the score change by themselves. Keep each text short, name where it is from, and only use sentences both models have really judged.

## Decorations through the year

The vase on the sideboard changes with the date on the visitor's device. To look at another day, add it to the address: `https://woosunghollenhorst.github.io/?day=2027-03-28`.

| When | What |
| --- | --- |
| 1 to 26 December | Fir with lights, and lights on the wall |
| 27 December to the end of February | Fir with red berries |
| 31 December to 2 January | Sparklers, a lucky pig, and fireworks in the painting |
| Korean New Year | Plum blossom and a lucky pouch |
| Hari Raya | Ketupat and two small lamps |
| 17 March | Shamrocks in the clay pot |
| March to May | Buds, then blossom from 20 March |
| Easter, from a week before | Painted eggs |
| June to August | Sunflowers |
| 10 July | A small cake with candles, and coloured flags along the wall |
| Oktoberfest | A gingerbread heart, a pretzel and a blue and white bow |
| Chuseok | Lantern flowers, and a full moon in the painting |
| September to November | Lantern flowers |
| Deepavali | Marigolds and clay lamps |
| 28 to 31 October | A pumpkin |

It is all in `js/seasons.js`. Easter and Oktoberfest are worked out for every year. Korean New Year, Hari Raya, Chuseok and Deepavali follow the moon, so their dates are listed at the top of that file until 2032. Add new years there. Each of them is shown from the day before to the day after.

Phones have no room for the vase. There, only what hangs on the wall changes: lights, flags and the painting.

## Links for applications

| Address | Opens |
| --- | --- |
| `https://woosunghollenhorst.github.io/#cv` | the CV |
| `https://woosunghollenhorst.github.io/?lang=de#cv` | the CV in German |
| `https://woosunghollenhorst.github.io/#map` | the world map |

Any record works the same way with its `id`. Without `?lang=`, German browsers start in German and all others in English.

## Change the music

Put the `.mp3` in the `music` folder and change `tune` for that record in `js/records.js`. With `by`, the player shows the musician under the tune and the sleeve names them at the end, which licences like CC BY ask for. `year`, `url` and `licence` are optional.

```js
tune: { name: 'Worried and Lonesome Blues', file: 'music/worried-and-lonesome-blues.mp3', by: 'James P. Johnson', year: 1923 },
```

The site and this repository are public, so only add a file once the tune and the recording are both free to use.

**Saved for new records.** US protection for these two ends on 31 December 2026, so they can be added from 1 January 2027.

| Tune | Who plays | Length | Where it is |
| --- | --- | --- | --- |
| The Pearls | Jelly Roll Morton, piano, 1926 | 3:28 | [Internet Archive](https://archive.org/details/JV-2197-1926-QmY4F6a6CoKxG3vtZ1vuGBPVo5SUNATFq7hJuAMFn11gXn.mp3) |
| Sweetheart O’ Mine | Jelly Roll Morton, piano, 1926 | 2:55 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Vocalion-v1019-e2866.ogg) |

## Replace the CV

Save the new version as `cv/Woo-Sung-Hollenhorst-CV.pdf`. Take out the address, phone number and date of birth first, since anyone can open it.

## What is where

| File or folder | What it holds |
| --- | --- |
| `js/places.js` | The places on the map |
| `js/records.js` | The English texts, colours and tunes |
| `js/records-de.js` | The German texts |
| `js/language.js` | The words on the buttons in both languages, and the flag record that switches between them |
| `js/covers.js` | The sleeve pictures, drawn from numbers |
| `js/career.js` | The big record on the CV, drawn from its dates |
| `js/duel.js` | The guessing game on “BERT vs Gemma” |
| `js/player.js` | How the box, player and records behave |
| `js/pictures.js` | The Power BI pictures, large, after a click |
| `js/room.js` | The lamp, the telephone, the painting and the plants |
| `js/map.js` | The world map, small on the wall and large when it opens |
| `js/seasons.js` | The decorations through the year |
| `js/world.js`, `js/flags.js` | The outlines of the countries and their flags |
| `css/style.css` | How it looks |
| `images`, `music`, `fonts`, `cv` | The files the site uses |

## Credits

**Music:** “Night in Venice”, “Backbay Lounge”, “Apero Hour”, “Cool Vibes”, “Hep Cats”, “Deuces”, “Lobby Time” and “George Street Shuffle” by Kevin MacLeod ([incompetech.com](https://incompetech.com)) and “Vincent in Paris” by Justin Allan Arnold ([ifnessfreemusic.com](https://www.ifnessfreemusic.com)), all licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). “Worried and Lonesome Blues” played by James P. Johnson, recorded on 28 June 1923, public domain ([Internet Archive](https://archive.org/details/JV-615-1923-QmbyUrWRnD1rYD3Tmzh2rG4pQU5vgvi2MqtubTsAhfSsyu.mp3)). The volume of all tunes is matched, and the silence at both ends is trimmed.

**Everything else:** Fonts: Righteous, Libre Franklin and a few letters of Gugi, all under the SIL Open Font License (see `fonts/OFL.txt`). Country outlines: Natural Earth, public domain. Flags: country-flag-icons, MIT licence (see `js/flags.js`).
