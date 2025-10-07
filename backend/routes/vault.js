const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const controller = require('../controllers/vaultController');


router.use(auth);
router.get('/', controller.getItems);
router.post('/', controller.createItem);
router.put('/:id', controller.updateItem);
router.delete('/:id', controller.deleteItem);


module.exports = router;