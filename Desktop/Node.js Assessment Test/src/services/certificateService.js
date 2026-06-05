const Certificate = require('../models/certificateModel');
const mongoose = require('mongoose');

function isValidId(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

function buildCertificate(payload) {
  return {
    CertificateId: payload.CertificateId,
    recipientName: payload.recipientName,
    CourceName: payload.CourceName,
    issuedate: payload.issuedate,
    description: payload.description
  };
}

async function create(payload) {
  return Certificate.create(buildCertificate(payload));
}

async function findAll() {
  return Certificate.find().sort({ createdAt: -1 });
}

async function findById(id) {
  if (!isValidId(id)) {
    return null;
  }

  return Certificate.findById(id);
}

async function update(id, payload) {
  if (!isValidId(id)) {
    return null;
  }

  return Certificate.findByIdAndUpdate(id, buildCertificate(payload), {
    new: true,
    runValidators: true
  });
}

async function remove(id) {
  if (!isValidId(id)) {
    return null;
  }

  return Certificate.findByIdAndDelete(id);
}

module.exports = {
  create,
  findAll,
  findById,
  update,
  remove
};
