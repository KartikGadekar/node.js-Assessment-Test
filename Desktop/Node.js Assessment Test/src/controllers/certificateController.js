const certificateService = require('../services/certificateService');

function isBlank(value) {
  return typeof value !== 'string' || value.trim() === '';
}

function getCertificatePayload(body) {
  return {
    CertificateId: body.CertificateId,
    recipientName: body.recipientName || body['reci[ientName'],
    CourceName: body.CourceName || body.CourseName,
    issuedate: body.issuedate,
    description: body.description
  };
}

function validateCertificate(body) {
  const payload = getCertificatePayload(body);
  const errors = [];

  if (isBlank(payload.CertificateId)) {
    errors.push('CertificateId is required');
  }

  if (isBlank(payload.recipientName)) {
    errors.push('recipientName is required');
  }

  if (isBlank(payload.CourceName)) {
    errors.push('CourceName is required');
  }

  if (isBlank(payload.issuedate)) {
    errors.push('issuedate is required');
  }

  if (isBlank(payload.description)) {
    errors.push('description is required');
  }

  return {
    errors,
    payload
  };
}

async function createCertificate(req, res, next) {
  const { errors, payload } = validateCertificate(req.body);

  if (errors.length > 0) {
    return res.status(400).json({
      message: 'Validation Failed',
      errors
    });
  }

  try {
    const certificate = await certificateService.create(payload);

    return res.status(201).json({
      message: 'Certificate Created Successfully',
      data: certificate
    });
  } catch (error) {
    return next(error);
  }
}

async function getCertificates(req, res, next) {
  try {
    const certificates = await certificateService.findAll();

    return res.status(200).json({
      message: 'Certificates Fetched Successfully',
      data: certificates
    });
  } catch (error) {
    return next(error);
  }
}

async function getCertificateById(req, res, next) {
  try {
    const certificate = await certificateService.findById(req.params.id);

    if (!certificate) {
      return res.status(404).json({
        message: 'Certificate Not Found'
      });
    }

    return res.status(200).json({
      message: 'Certificate Fetched Successfully',
      data: certificate
    });
  } catch (error) {
    return next(error);
  }
}

async function updateCertificate(req, res, next) {
  const { errors, payload } = validateCertificate(req.body);

  if (errors.length > 0) {
    return res.status(400).json({
      message: 'Validation Failed',
      errors
    });
  }

  try {
    const certificate = await certificateService.update(req.params.id, payload);

    if (!certificate) {
      return res.status(404).json({
        message: 'Certificate Not Found'
      });
    }

    return res.status(200).json({
      message: 'Certificate Updated Successfully',
      data: certificate
    });
  } catch (error) {
    return next(error);
  }
}

async function deleteCertificate(req, res, next) {
  try {
    const deleted = await certificateService.remove(req.params.id);

    if (!deleted) {
      return res.status(404).json({
        message: 'Certificate Not Found'
      });
    }

    return res.status(200).json({
      message: 'Certificate Deleted Successfully'
    });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  createCertificate,
  getCertificates,
  getCertificateById,
  updateCertificate,
  deleteCertificate
};
