const AiMessage = require('../models/AiMessage');
const Client = require('../models/Client');
const askClaude = require('../utils/askClaude');
const AppError = require('../utils/AppError');

async function findClient(id) {
  const client = await Client.findByPk(id);
  if (!client) throw new AppError(404, 'NOT_FOUND', 'Client not found');
  return client;
}

// only this client's messages
const historyOf = (clientId) => AiMessage.findAll({ where: { clientId }, order: [['id', 'ASC']] });

async function list(req, res) {
  const client = await findClient(req.params.id);
  res.json(await historyOf(client.id));
}

async function send(req, res) {
  const client = await findClient(req.params.id);
  const content = String(req.body?.content || '').trim();
  if (!content) throw new AppError(400, 'VALIDATION_ERROR', 'Message is empty');

  const old = (await historyOf(client.id)).slice(-10);
  const system = `You are a marketing assistant for the company "${client.companyName}".
Industry: ${client.industry || 'unknown'}. Content plan: ${client.contentPlan || 'none'}.`;
  const reply = await askClaude(system, [
    ...old.map((m) => ({ role: m.role.toLowerCase(), content: m.content })),
    { role: 'user', content },
  ]);

  const base = { clientId: client.id, userId: req.user.id };
  await AiMessage.create({ ...base, role: 'USER', content });
  res.status(201).json(await AiMessage.create({ ...base, role: 'ASSISTANT', content: reply }));
}

module.exports = { list, send };
