const PoliticianModel = require('../models/politicianModel');
const PromiseModel = require('../models/promiseModel');

function list(req, res) {
  const politicians = PoliticianModel.getAllPoliticians();
  const promises = PromiseModel.getAllPromises();

  politicians.forEach(p => {
    p.promises = promises.filter(pr => pr.politicianId === p.id);
  });

  res.render('politicians', { politicians });
}

module.exports = { list };
