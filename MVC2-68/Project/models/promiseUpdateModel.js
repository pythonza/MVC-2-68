const fs = require('fs');
const FILE = './data/promise_updates.csv';

function getUpdatesByPromiseId(pid) {
  const data = fs.readFileSync(FILE, 'utf-8').trim().split('\n');
  return data.slice(1)
    .map(l => {
      const [id, date, detail] = l.split(',');
      return { id, date, detail };
    })
    .filter(u => u.id === pid);
}

function addUpdate(pid, date, detail) {
  fs.appendFileSync(FILE, `\n${pid},${date},${detail}`);
}

module.exports = { getUpdatesByPromiseId, addUpdate };
