const express = require('express');
const certificateController = require('../controllers/certificateController');

const router = express.Router();

router.post('/certificates', certificateController.createCertificate);
router.get('/certificates', certificateController.getCertificates);
router.get('/certificate/:id', certificateController.getCertificateById);
router.put('/certificate/:id', certificateController.updateCertificate);
router.delete('/certificate/:id', certificateController.deleteCertificate);

module.exports = router;
