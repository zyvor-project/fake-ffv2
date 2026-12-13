# fake-ffv2

![version](https://img.shields.io/npm/v/zyvor-fakeffv2)
![downloads](https://img.shields.io/npm/dm/zyvor-fakeffv2?label=downloads)
![license](https://img.shields.io/badge/license-MIT-green)

Fake Free Fire lobby card generator — support bot WA, Telegram, website, dan lainnya.

## Preview

<img src="https://raw.githubusercontent.com/zyvor-project/fake-ffv2/master/assets/lobby/solo/1.jpg" width="250"/>

## Installation

```bash
npm install github:zyvor-project/fake-ffv2
```

## Usage

```javascript
const generateFF = require('fakeff')
const { generateSquad, generateSquad4, generateSquad5 } = require('fakeff')

// 1. Solo: custom username & lobby (1-30, kosong = random)
const solo = await generateFF({
  username: 'Zyyvor',
  lobby: 5
})

// 2. Squad (auto-deteksi 4 atau 5 slot dari jumlah usernames)
const autoSquad = await generateSquad({
  usernames: ['JMK FUAD', 'JMK AMBA', 'JMK GATOT', 'JMK RUSDI']
})

// 3. Squad 4 orang (lobby 1-17)
const squad4 = await generateSquad4({
  usernames: ['Player1', 'Player2', 'Player3', 'Player4'],
  lobby: 11
})

// 4. Squad 5 orang (lobby 1-24), kosongkan slot dengan '' atau null
const squad5 = await generateSquad5({
  usernames: ['Player1', 'Player2', 'Leader', '', 'Player5'],
  lobby: 1,
  outputDir: './output'
})

console.log(solo)
// {
//   status: 'success',
//   code: 200,
//   username: 'Zyyvor',
//   lobby: 5,
//   result: './fake-ff/Zyyvor.jpg'
// }

console.log(squad4)
// {
//   status: 'success',
//   code: 200,
//   mode: 'squad4',
//   usernames: ['Player1', 'Player2', 'Player3', 'Player4'],
//   lobby: 11,
//   result: './fake-ff/Player1-squad4.jpg'
// }
```

## Parameters

| Parameter    | Type     | Required | Default | Description |
|--------------|----------|----------|---------|-------------|
| `username`   | string   | No       | Player  | Nama player solo (max 20 karakter) |
| `usernames`  | string[] | No       | -       | List nama squad (4 untuk `squad4`, 5 untuk `squad5`) |
| `mode`       | string   | No       | solo    | `'solo'`, `'squad4'`, `'squad5'`, atau `'squad'` (auto) |
| `lobby`      | number   | No       | random  | Nomor lobby (`solo`: 1-30, `squad4`: 1-17, `squad5`: 1-24) |
| `outputDir`  | string   | No       | ./      | Folder output file JPG |

## Available Lobbies

### Solo (1–30)

| Lobby | Preview |
|-------|---------|
| 1 | <img src="https://raw.githubusercontent.com/zyvor-project/fake-ffv2/master/assets/lobby/solo/1.jpg" width="150"/> |
| 2 | <img src="https://raw.githubusercontent.com/zyvor-project/fake-ffv2/master/assets/lobby/solo/2.jpg" width="150"/> |
| 3 | <img src="https://raw.githubusercontent.com/zyvor-project/fake-ffv2/master/assets/lobby/solo/3.jpg" width="150"/> |
| 4 | <img src="https://raw.githubusercontent.com/zyvor-project/fake-ffv2/master/assets/lobby/solo/4.jpg" width="150"/> |
| 5 | <img src="https://raw.githubusercontent.com/zyvor-project/fake-ffv2/master/assets/lobby/solo/5.jpg" width="150"/> |
| 6 | <img src="https://raw.githubusercontent.com/zyvor-project/fake-ffv2/master/assets/lobby/solo/6.jpg" width="150"/> |
| 7 | <img src="https://raw.githubusercontent.com/zyvor-project/fake-ffv2/master/assets/lobby/solo/7.jpg" width="150"/> |
| 8 | <img src="https://raw.githubusercontent.com/zyvor-project/fake-ffv2/master/assets/lobby/solo/8.jpg" width="150"/> |
| 9 | <img src="https://raw.githubusercontent.com/zyvor-project/fake-ffv2/master/assets/lobby/solo/9.jpg" width="150"/> |
| 10 | <img src="https://raw.githubusercontent.com/zyvor-project/fake-ffv2/master/assets/lobby/solo/10.jpg" width="150"/> |
| 11 | <img src="https://raw.githubusercontent.com/zyvor-project/fake-ffv2/master/assets/lobby/solo/11.jpg" width="150"/> |
| 12 | <img src="https://raw.githubusercontent.com/zyvor-project/fake-ffv2/master/assets/lobby/solo/12.jpg" width="150"/> |
| 13 | <img src="https://raw.githubusercontent.com/zyvor-project/fake-ffv2/master/assets/lobby/solo/13.jpg" width="150"/> |
| 14 | <img src="https://raw.githubusercontent.com/zyvor-project/fake-ffv2/master/assets/lobby/solo/14.jpg" width="150"/> |
| 15 | <img src="https://raw.githubusercontent.com/zyvor-project/fake-ffv2/master/assets/lobby/solo/15.jpg" width="150"/> |
| 16 | <img src="https://raw.githubusercontent.com/zyvor-project/fake-ffv2/master/assets/lobby/solo/16.jpg" width="150"/> |
| 17 | <img src="https://raw.githubusercontent.com/zyvor-project/fake-ffv2/master/assets/lobby/solo/17.jpg" width="150"/> |
| 18 | <img src="https://raw.githubusercontent.com/zyvor-project/fake-ffv2/master/assets/lobby/solo/18.jpg" width="150"/> |
| 19 | <img src="https://raw.githubusercontent.com/zyvor-project/fake-ffv2/master/assets/lobby/solo/19.jpg" width="150"/> |
| 20 | <img src="https://raw.githubusercontent.com/zyvor-project/fake-ffv2/master/assets/lobby/solo/20.jpg" width="150"/> |
| 21 | <img src="https://raw.githubusercontent.com/zyvor-project/fake-ffv2/master/assets/lobby/solo/21.jpg" width="150"/> |
| 22 | <img src="https://raw.githubusercontent.com/zyvor-project/fake-ffv2/master/assets/lobby/solo/22.jpg" width="150"/> |
| 23 | <img src="https://raw.githubusercontent.com/zyvor-project/fake-ffv2/master/assets/lobby/solo/23.jpg" width="150"/> |
| 24 | <img src="https://raw.githubusercontent.com/zyvor-project/fake-ffv2/master/assets/lobby/solo/24.jpg" width="150"/> |
| 25 | <img src="https://raw.githubusercontent.com/zyvor-project/fake-ffv2/master/assets/lobby/solo/25.jpg" width="150"/> |
| 26 | <img src="https://raw.githubusercontent.com/zyvor-project/fake-ffv2/master/assets/lobby/solo/26.jpg" width="150"/> |
| 27 | <img src="https://raw.githubusercontent.com/zyvor-project/fake-ffv2/master/assets/lobby/solo/27.jpg" width="150"/> |
| 28 | <img src="https://raw.githubusercontent.com/zyvor-project/fake-ffv2/master/assets/lobby/solo/28.jpg" width="150"/> |
| 29 | <img src="https://raw.githubusercontent.com/zyvor-project/fake-ffv2/master/assets/lobby/solo/29.jpg" width="150"/> |
| 30 | <img src="https://raw.githubusercontent.com/zyvor-project/fake-ffv2/master/assets/lobby/solo/30.jpg" width="150"/> |

### Squad 4 (1–17)

| Lobby | Preview |
|-------|---------|
| 1 | <img src="https://raw.githubusercontent.com/zyvor-project/fake-ffv2/master/assets/lobby/squad4/1.jpeg" width="250"/> |
| 2 | <img src="https://raw.githubusercontent.com/zyvor-project/fake-ffv2/master/assets/lobby/squad4/2.jpeg" width="250"/> |
| 3 | <img src="https://raw.githubusercontent.com/zyvor-project/fake-ffv2/master/assets/lobby/squad4/3.jpeg" width="250"/> |
| 4 | <img src="https://raw.githubusercontent.com/zyvor-project/fake-ffv2/master/assets/lobby/squad4/4.jpeg" width="250"/> |
| 5 | <img src="https://raw.githubusercontent.com/zyvor-project/fake-ffv2/master/assets/lobby/squad4/5.jpeg" width="250"/> |
| 6 | <img src="https://raw.githubusercontent.com/zyvor-project/fake-ffv2/master/assets/lobby/squad4/6.jpeg" width="250"/> |
| 7 | <img src="https://raw.githubusercontent.com/zyvor-project/fake-ffv2/master/assets/lobby/squad4/7.jpeg" width="250"/> |
| 8 | <img src="https://raw.githubusercontent.com/zyvor-project/fake-ffv2/master/assets/lobby/squad4/8.jpeg" width="250"/> |
| 9 | <img src="https://raw.githubusercontent.com/zyvor-project/fake-ffv2/master/assets/lobby/squad4/9.jpeg" width="250"/> |
| 10 | <img src="https://raw.githubusercontent.com/zyvor-project/fake-ffv2/master/assets/lobby/squad4/10.jpeg" width="250"/> |
| 11 | <img src="https://raw.githubusercontent.com/zyvor-project/fake-ffv2/master/assets/lobby/squad4/11.jpeg" width="250"/> |
| 12 | <img src="https://raw.githubusercontent.com/zyvor-project/fake-ffv2/master/assets/lobby/squad4/12.jpeg" width="250"/> |
| 13 | <img src="https://raw.githubusercontent.com/zyvor-project/fake-ffv2/master/assets/lobby/squad4/13.jpeg" width="250"/> |
| 14 | <img src="https://raw.githubusercontent.com/zyvor-project/fake-ffv2/master/assets/lobby/squad4/14.jpeg" width="250"/> |
| 15 | <img src="https://raw.githubusercontent.com/zyvor-project/fake-ffv2/master/assets/lobby/squad4/15.jpeg" width="250"/> |
| 16 | <img src="https://raw.githubusercontent.com/zyvor-project/fake-ffv2/master/assets/lobby/squad4/16.jpeg" width="250"/> |
| 17 | <img src="https://raw.githubusercontent.com/zyvor-project/fake-ffv2/master/assets/lobby/squad4/17.jpeg" width="250"/> |

### Squad 5 (1–24)

| Lobby | Preview |
|-------|---------|
| 1 | <img src="https://raw.githubusercontent.com/zyvor-project/fake-ffv2/master/assets/lobby/squad5/1.jpeg" width="250"/> |
| 2 | <img src="https://raw.githubusercontent.com/zyvor-project/fake-ffv2/master/assets/lobby/squad5/2.jpeg" width="250"/> |
| 3 | <img src="https://raw.githubusercontent.com/zyvor-project/fake-ffv2/master/assets/lobby/squad5/3.jpeg" width="250"/> |
| 4 | <img src="https://raw.githubusercontent.com/zyvor-project/fake-ffv2/master/assets/lobby/squad5/4.jpeg" width="250"/> |
| 5 | <img src="https://raw.githubusercontent.com/zyvor-project/fake-ffv2/master/assets/lobby/squad5/5.jpeg" width="250"/> |
| 6 | <img src="https://raw.githubusercontent.com/zyvor-project/fake-ffv2/master/assets/lobby/squad5/6.jpeg" width="250"/> |
| 7 | <img src="https://raw.githubusercontent.com/zyvor-project/fake-ffv2/master/assets/lobby/squad5/7.jpeg" width="250"/> |
| 8 | <img src="https://raw.githubusercontent.com/zyvor-project/fake-ffv2/master/assets/lobby/squad5/8.jpeg" width="250"/> |
| 9 | <img src="https://raw.githubusercontent.com/zyvor-project/fake-ffv2/master/assets/lobby/squad5/9.jpeg" width="250"/> |
| 10 | <img src="https://raw.githubusercontent.com/zyvor-project/fake-ffv2/master/assets/lobby/squad5/10.jpeg" width="250"/> |
| 11 | <img src="https://raw.githubusercontent.com/zyvor-project/fake-ffv2/master/assets/lobby/squad5/11.jpeg" width="250"/> |
| 12 | <img src="https://raw.githubusercontent.com/zyvor-project/fake-ffv2/master/assets/lobby/squad5/12.jpeg" width="250"/> |
| 13 | <img src="https://raw.githubusercontent.com/zyvor-project/fake-ffv2/master/assets/lobby/squad5/13.jpeg" width="250"/> |
| 14 | <img src="https://raw.githubusercontent.com/zyvor-project/fake-ffv2/master/assets/lobby/squad5/14.jpeg" width="250"/> |
| 15 | <img src="https://raw.githubusercontent.com/zyvor-project/fake-ffv2/master/assets/lobby/squad5/15.jpeg" width="250"/> |
| 16 | <img src="https://raw.githubusercontent.com/zyvor-project/fake-ffv2/master/assets/lobby/squad5/16.jpeg" width="250"/> |
| 17 | <img src="https://raw.githubusercontent.com/zyvor-project/fake-ffv2/master/assets/lobby/squad5/17.jpeg" width="250"/> |
| 18 | <img src="https://raw.githubusercontent.com/zyvor-project/fake-ffv2/master/assets/lobby/squad5/18.jpeg" width="250"/> |
| 19 | <img src="https://raw.githubusercontent.com/zyvor-project/fake-ffv2/master/assets/lobby/squad5/19.jpeg" width="250"/> |
| 20 | <img src="https://raw.githubusercontent.com/zyvor-project/fake-ffv2/master/assets/lobby/squad5/20.jpeg" width="250"/> |
| 21 | <img src="https://raw.githubusercontent.com/zyvor-project/fake-ffv2/master/assets/lobby/squad5/21.jpeg" width="250"/> |
| 22 | <img src="https://raw.githubusercontent.com/zyvor-project/fake-ffv2/master/assets/lobby/squad5/22.jpeg" width="250"/> |
| 23 | <img src="https://raw.githubusercontent.com/zyvor-project/fake-ffv2/master/assets/lobby/squad5/23.jpeg" width="250"/> |
| 24 | <img src="https://raw.githubusercontent.com/zyvor-project/fake-ffv2/master/assets/lobby/squad5/24.jpeg" width="250"/> |

## License

MIT © zyvor-project
