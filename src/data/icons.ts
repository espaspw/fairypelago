import { GameIcons, ItemTierIcons, ItemIcons } from '../types/icon-types.js'

import { actIcons } from './matchers/act.js'
import { adokuIcons } from './matchers/adoku.js'
import { ahitItemIcons } from './matchers/ahit.js'
import { alttpIcons } from './matchers/alttp.js'
import { btIcons } from './matchers/bt.js'
import { bingoIcons } from './matchers/bingo.js'
import { celeste64Icons } from './matchers/celeste64.js'
import { celesteIcons } from './matchers/celeste.js'
import { celestejamIcons } from './matchers/celestejam.js'
import { csIcons } from './matchers/cs.js'
import { csm64Icons } from './matchers/csm64.js'
import { elementipelagoIcons } from './matchers/elementipelago.js'
import { gooseIcons } from './matchers/goose.js'
import { hkIcons } from './matchers/hk.js'
import { hksIcons } from './matchers/hks.js'
import { hl2Icons } from './matchers/hl2.js'
import { kh2Icons } from './matchers/kh2.js'
import { kssIcons } from './matchers/kss.js'
import { ladxIcons } from './matchers/ladx.js'
import { lmIcons } from './matchers/lm.js'
import { lwnIcons } from './matchers/lwn.js'
import { mcIcons } from './matchers/mc.js'
import { mcdigIcons } from './matchers/mcdig.js'
import { mmIcons } from './matchers/mm.js'
import { mfIcons } from './matchers/mf.js'
import { mlssIcons } from './matchers/mlss.js'
import { mzmIcons } from './matchers/mzm.js'
import { noitaIcons } from './matchers/noita.js'
import { ootIcons } from './matchers/oot.js'
import { ootSohIcons } from './matchers/ootSoh.js'
import { orct2Icons } from './matchers/orct2.js'
import { paintIcons } from './matchers/paint.js'
import { pcIcons } from './matchers/pc.js'
import { ppwiiIcons } from './matchers/ppwii.js'
import { pikminIcons } from './matchers/pikmin.js'
import { pikmin2Icons } from './matchers/pikmin2.js'
import { rasIcons } from './matchers/ras.js'
import { refunctIcons } from './matchers/refunct.js'
import { ror2Icons } from './matchers/ror2.js'
import { rrIcons } from './matchers/rr.js'
import { sm64Icons } from './matchers/sm64.js'
import { smoIcons } from './matchers/smo.js'
import { smsIcons } from './matchers/sms.js'
import { smwIcons } from './matchers/smw.js'
import { smIcons } from './matchers/sm.js'
import { smMapRandoIcons } from './matchers/smMapRando.js'
import { smz3Icons } from './matchers/smz3.js'
import { spmy64Icons } from './matchers/spmy64.js'
import { terrariaIcons } from './matchers/terraria.js'
import { th6Icons } from './matchers/th6.js'
import { tlozalttpIcons } from './matchers/tlozalttp.js'
import { tmcIcons } from './matchers/tmc.js'
import { ttydIcons } from './matchers/ttyd.js'
import { twwIcons } from './matchers/tww.js'
import { ucgIcons } from './matchers/ucg.js'
import { undertaleIcons } from './matchers/undertale.js'
import { unfairflipsIcons } from './matchers/unfairflips.js'
import { ttIcons } from './matchers/tt.js'
import { wl4Icons } from './matchers/wl4.js'
import { wikiIcons } from './matchers/wiki.js'
import { wordIcons } from './matchers/word.js'
import { yachtDiceIcons } from './matchers/yachtDice.js'
import { zoracleaIcons } from './matchers/zoraclea.js'
import { zoraclesIcons } from './matchers/zoracles.js'

export const gameIcons: GameIcons = {
  'A Hat in Time': 'ahit',
  'A Link to the Past': 'alttp',
  'Another Crabs Treasure': 'act',
  'APBingo': ':8ball:',
  'Archipeladoku': ':1234:',
  'Banjo-Tooie': 'banjo',
  'Cave Story': 'cs',
  'Celeste 64': 'celeste64',
  'Celeste (Open World)': 'celeste',
  'Celeste Modded': 'celeste',
  'Cursed Mario 64': 'sm64alt',
  'Elementipelago': ':test_tube:',
  'Half-Life 2': 'hl2',
  'Hollow Knight': 'hk',
  'Hollow Knight: Silksong': 'hks',
  'Kingdom Hearts 2': 'kh2',
  'Kirby Super Star': 'kss',
  "Link's Awakening DX": 'ladx',
  "Luigi's Mansion": 'lm_alticon',
  'Little Witch Nobeta': 'lwn',
  "Majora's Mask Recompiled": 'mm',
  'Mario & Luigi Superstar Saga': 'mlss',
  'Metroid Fusion': 'mf',
  'Metroid Zero Mission': 'mzm',
  'Minecraft': 'mc',
  'Minecraft Dig': 'mc',
  'Noita': 'noita',
  'Ocarina of Time': 'oot_timetravel',
  'OpenRCT2': 'rct2',
  'Paint': ':paintbrush:',
  'Pokemon Crystal': 'pc',
  'PokePark': 'ppwii',
  'Pikmin': 'pikmin',
  'Pikmin 2': 'pikmin2',
  'Rabbit and Steel': 'ras',
  'Rabi-Ribi': 'rr',
  'Refunct': ':seedling:',
  'Risk of Rain 2': 'ror2',
  'Ship of Harkinian': 'oot_timetravel',
  'SM64: Spicy Mycena 64': 'sm64alt',
  'Super Mario 64': 'sm64alt',
  'Super Mario Odyssey': 'smo',
  'Super Mario Sunshine': 'sms',
  'Super Mario World': 'smw',
  'Super Metroid': 'sm',
  'Super Metroid Map Rando': 'smmr',
  'SMZ3': 'smz3',
  'Terraria': 'terraria',
  'Touhou Koumakyou ~ the Embodiment of Scarlet Devil': 'th6',
  'The Legend of Zelda: A Link to the Past': 'alttp',
  'The Legend of Zelda - Oracle of Ages': 'zoraclea',
  'The Legend of Zelda - Oracle of Seasons': 'zoracles',
  'The Minish Cap': 'tmc',
  'The Wind Waker': 'tww',
  'Uncanny Cat Golf': 'ucg',
  'Undertale': 'undertale',
  'Unfair Flips': ':coin:',
  'Untitled Goose Game': 'goose',
  'Toontown': 'tt',
  'Paper Mario: The Thousand-Year Door': 'ttyd',
  'Wario Land 4': 'wl4',
  'Wikipelago': ':globe_with_meridians:',
  'Wordipelago': ':memo:',
  'Yacht Dice': 'yd',
}

export const itemIcons: ItemIcons = {
  'A Hat in Time': ahitItemIcons,
  'A Link to the Past': alttpIcons,
  'Another Crabs Treasure': actIcons,
  'APBingo': bingoIcons,
  'Archipeladoku': adokuIcons,
  'Banjo-Tooie': btIcons,
  'Cave Story': csIcons,
  'Celeste 64': celeste64Icons,
  'Celeste (Open World)': celesteIcons,
  'Celeste Modded': celestejamIcons,
  'Cursed Mario 64': csm64Icons,
  'Elementipelago': elementipelagoIcons,
  'Half-Life 2': hl2Icons,
  'Hollow Knight': hkIcons,
  'Hollow Knight: Silksong': hksIcons,
  'Kingdom Hearts 2': kh2Icons,
  'Kirby Super Star': kssIcons,
  "Link's Awakening DX": ladxIcons,
  "Luigi's Mansion": lmIcons,
  'Little Witch Nobeta': lwnIcons,
  "Majora's Mask Recompiled": mmIcons,
  'Mario & Luigi Superstar Saga': mlssIcons,
  'Metroid Fusion': mfIcons,
  'Metroid Zero Mission': mzmIcons,
  'Minecraft': mcIcons,
  'Minecraft Dig': mcdigIcons,
  'Noita': noitaIcons,
  'Ocarina of Time': ootIcons,
  'OpenRCT2': orct2Icons,
  'Paint': paintIcons,
  'Pokemon Crystal': pcIcons,
  'PokePark': ppwiiIcons,
  'Rabbit and Steel': rasIcons,
  'Refunct': refunctIcons,
  'Pikmin': pikminIcons,
  'Pikmin 2': pikmin2Icons,
  'Rabi-Ribi': rrIcons,
  'Risk of Rain 2': ror2Icons,
  'Ship of Harkinian': ootSohIcons,
  'SM64: Spicy Mycena 64': spmy64Icons,
  'Super Mario 64': sm64Icons,
  'Super Mario Odyssey': smoIcons,
  'Super Mario Sunshine': smsIcons,
  'Super Mario World': smwIcons,
  'Super Metroid': smIcons,
  'Super Metroid Map Rando': smMapRandoIcons,
  'SMZ3': smz3Icons,
  'Terraria': terrariaIcons,
  'Touhou Koumakyou ~ the Embodiment of Scarlet Devil': th6Icons,
  'The Legend of Zelda: A Link to the Past': tlozalttpIcons,
  'The Legend of Zelda - Oracle of Ages': zoracleaIcons,
  'The Legend of Zelda - Oracle of Seasons': zoraclesIcons,
  'The Minish Cap': tmcIcons,
  'The Wind Waker': twwIcons,
  'Uncanny Cat Golf': ucgIcons,
  'Undertale': undertaleIcons,
  'Unfair Flips': unfairflipsIcons,
  'Untitled Goose Game': gooseIcons,
  'Toontown': ttIcons,
  'Paper Mario: The Thousand-Year Door': ttydIcons,
  'Wario Land 4': wl4Icons,
  'Wikipelago': wikiIcons,
  'Wordipelago': wordIcons,
  'Yacht Dice': yachtDiceIcons,
}

export const itemTierIcons: ItemTierIcons = {
  'progression': 'circle_progression',
  'useful': 'circle_useful',
  'filler': 'circle_junk',
  'trap': 'circle_trap',
}
