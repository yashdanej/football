export const players = [
  { id: 1, name: 'M. Alves', pos: 'CM', readiness: 91, hrv: 78, sleep: 8.1, sprint: 612, sore: 2, load: [310, 420, 380, 450, 300, 410, 360], rec: [82, 76, 78, 72, 85, 80, 88] },
  { id: 2, name: 'L. Okafor', pos: 'ST', readiness: 64, hrv: 61, sleep: 6.4, sprint: 884, sore: 6, load: [420, 510, 480, 560, 520, 590, 540], rec: [74, 66, 62, 58, 55, 52, 58] },
  { id: 3, name: 'T. Nakamura', pos: 'RW', readiness: 83, hrv: 72, sleep: 7.5, sprint: 930, sore: 3, load: [350, 440, 400, 470, 380, 450, 420], rec: [80, 74, 76, 75, 79, 78, 82] },
  { id: 4, name: 'D. Hassan', pos: 'CB', readiness: 38, hrv: 49, sleep: 5.6, sprint: 410, sore: 8, load: [480, 530, 560, 590, 610, 580, 600], rec: [68, 60, 54, 48, 44, 40, 38] },
  { id: 5, name: 'J. Moreau', pos: 'GK', readiness: 95, hrv: 84, sleep: 8.4, sprint: 120, sore: 1, load: [180, 220, 200, 240, 190, 210, 200], rec: [90, 88, 91, 89, 92, 93, 95] },
  { id: 6, name: 'R. Silva', pos: 'LB', readiness: 72, hrv: 66, sleep: 7.0, sprint: 780, sore: 4, load: [390, 460, 430, 500, 470, 480, 450], rec: [78, 72, 70, 68, 70, 71, 74] },
]
export const status = (r) => (r >= 80 ? 'go' : r >= 55 ? 'watch' : 'rest')
export const statusColor = { go: '#3FA66B', watch: '#F2A33A', rest: '#F26B38' }
