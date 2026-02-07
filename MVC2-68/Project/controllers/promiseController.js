const PromiseModel = require('../models/promiseModel');
const UpdateModel = require('../models/promiseUpdateModel');
const CampaignModel = require('../models/campaignModel');

//ดึงสัญญามาแสดง เรียงตามวันที่
function list(req, res) {
  const promises = PromiseModel.getAllPromises()
    .sort((a, b) => new Date(a.date) - new Date(b.date));

  const role = req.session.role || 'guest';   // ดึงจาก session

  res.render('promises', { promises, role });
}

function detail(req, res) {
  const promise = PromiseModel.getPromiseById(req.params.id);
  const updates = UpdateModel.getUpdatesByPromiseId(req.params.id);
  const campaign = CampaignModel.getCampaignById(promise.campaignId) || null;

  res.render('promiseDetail', { promise, updates, campaign });
}

function updateForm(req, res) {
  const promise = PromiseModel.getPromiseById(req.params.id);

  if (promise.status === 'เงียบหาย') {
    return res.send("ไม่สามารถอัปเดตได้ (สถานะเงียบหาย)");
  }

  res.render('promiseUpdate', { promise });
}

function addUpdate(req, res) {
  const id = req.params.id;
  const promise = PromiseModel.getPromiseById(id);

  if (promise.status === 'เงียบหาย') {
    return res.send("ไม่สามารถอัปเดตได้ (สถานะเงียบหาย)");
  }

  const date = new Date().toISOString().split('T')[0];
  UpdateModel.addUpdate(id, date, req.body.detail);
  PromiseModel.updateStatus(id, "กำลังดำเนินการ");

  res.redirect('/promises/' + id);
}

module.exports = { list, detail, updateForm, addUpdate };
