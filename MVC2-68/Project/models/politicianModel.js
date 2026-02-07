const fs = require('fs');
const FILE = './data/politicians.csv';

function getAllPoliticians() {
  const data = fs.readFileSync(FILE, 'utf-8').trim().split('\n');
  return data.slice(1).map(line => {
    const [id, name, party] = line.split(',');
    return { id, name, party };
  });
}

module.exports = { getAllPoliticians };
