const fs = require('fs');
const FILE = './data/promises.csv';

function getAllPromises() {
  const data = fs.readFileSync(FILE, 'utf-8').trim().split('\n');

  return data.slice(1).map(line => {
    const [id, politicianId, campaignId, desc, date, status] =
      line.split(',').map(x => x.trim());   

    return { id, politicianId, campaignId, desc, date, status };
  });
}

function getPromiseById(id) {
  return getAllPromises().find(p => p.id === id);
}

function updateStatus(id, status) {
  let lines = fs.readFileSync(FILE, 'utf-8').trim().split('\n');
  let header = lines.shift();

  lines = lines.map(line => {
    let parts = line.split(',').map(x => x.trim());
    if (parts[0] === id) parts[5] = status;
    return parts.join(',');
  });

  fs.writeFileSync(FILE, [header, ...lines].join('\n'));
}

module.exports = { getAllPromises, getPromiseById, updateStatus };
