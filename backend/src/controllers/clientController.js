const { Op } = require('sequelize');
const Client = require('../models/Client');
const AppError = require('../utils/AppError');

const FIELDS = ['companyName', 'industry', 'contactName', 'contactPhone', 'contentPlan'];

// take only the allowed fields from the request body
const pick = (body = {}) =>
  Object.fromEntries(FIELDS.filter((f) => body[f] !== undefined).map((f) => [f, body[f]]));

async function findClient(id) {
  const client = await Client.findByPk(id);
  if (!client) throw new AppError(404, 'NOT_FOUND', 'Client not found');
  return client;
}

async function list(req, res) {
  const where = { isArchived: req.query.archived === 'true' };
  if (req.query.search) where.companyName = { [Op.like]: `%${req.query.search}%` };
  res.json(await Client.findAll({ where, order: [['companyName', 'ASC']] }));
}

async function create(req, res) {
  const data = pick(req.body);
  if (!String(data.companyName || '').trim()) {
    throw new AppError(400, 'VALIDATION_ERROR', 'Company name is required');
  }
  res.status(201).json(await Client.create({ ...data, createdBy: req.user.id }));
}

async function getOne(req, res) {
  res.json(await findClient(req.params.id));
}

async function update(req, res) {
  const client = await findClient(req.params.id);
  res.json(await client.update(pick(req.body)));
}

// clients are archived, never deleted
async function archive(req, res) {
  const client = await findClient(req.params.id);
  res.json(await client.update({ isArchived: true }));
}

module.exports = { list, create, getOne, update, archive };
