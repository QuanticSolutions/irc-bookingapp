const express = require('express');
const router = express.Router();
const { notifications } = require('../data/data');

router.get('/', async (req, res) => {
    try {
      const notification_res = notifications.filter(n=>n.read == false);
      res.status(200).json({ success: true, notifications: notification_res });
    } catch (error) {
      console.error('Error fetching notifications:', error);
      res.status(500).json({ success: false, error: 'Failed to fetch notifications' });
    }
});

module.exports = router;
