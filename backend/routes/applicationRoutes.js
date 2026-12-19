const express = require('express');
const router = express.Router();
const validateId = require('../middleware/validateId');
const {
  getApplications,
  createApplication,
  updateApplication,
  deleteApplication,
} = require('../controllers/applicationController');

router.get('/', getApplications);
router.post('/', createApplication);
router.put('/:id', validateId, updateApplication);
router.delete('/:id', validateId, deleteApplication);

module.exports = router;
