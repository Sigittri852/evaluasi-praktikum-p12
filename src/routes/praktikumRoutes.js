const express = require('express');
const router = express.Router();
const praktikumController = require('../controllers/praktikumController');

router.get('/status', praktikumController.getStatus);
router.get('/mahasiswa-eksternal', praktikumController.getExternalUsers);

module.exports = router;