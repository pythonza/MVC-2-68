const fs = require('fs');
const FILE = './data/campaigns.csv';

function getAllCampaigns() {
  const data = fs.readFileSync(FILE, 'utf-8').trim().split('\n');
  return data.slice(1).map(line => {
    const [id, year, district] = line.split(',');
    return { id, year, district };
  });
}

function getCampaignById(id) {
  return getAllCampaigns().find(c => c.id === id);
}

module.exports = { getAllCampaigns, getCampaignById };
