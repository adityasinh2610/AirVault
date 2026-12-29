const express = require('express');
const {
  createAdmin,
  getOverview,
  getCustomers,
  getCustomerById,
  getAdmins,
} = require('../controllers/adminController');
const { authenticate, authorize } = require('../middleware/auth');

const router = express.Router();

// Every admin route requires a valid JWT AND role === 'admin'
router.use(authenticate, authorize('admin'));

router.get('/overview', getOverview);
router.get('/customers', getCustomers);
router.get('/customers/:id', getCustomerById);
router.get('/admins', getAdmins);
router.post('/create', createAdmin);

module.exports = router;
