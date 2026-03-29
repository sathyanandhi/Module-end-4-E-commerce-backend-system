const express = require('express');
const router = express.Router();
const { 
    addOrderItems, 
    getOrderById, 
    updateOrderToDelivered, 
    getMyOrders 
} = require("../controllers/generation/orderController");
// Assume protect is a middleware for authentication
const {protect} = require("../middleware/authMiddleware");
router.post('/add',protect,addOrderItems);
router.get('/myorders',protect,getMyOrders);
router.get('/:id',protect,getOrderById);
router.put('/:id/deliver',protect,updateOrderToDelivered);

module.exports = router;
