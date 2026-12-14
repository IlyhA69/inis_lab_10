const { Router } = require('express');
const controller = require('../controllers/articleController');
const comments = require('../controllers/commentController');

const router = Router();

router.get('/', controller.list);
router.get('/:id', controller.getById);
router.post('/', controller.create);
router.put('/:id', controller.update);
router.delete('/:id', controller.remove);
router.post('/:id/like', controller.like);

router.get('/:id/comments', comments.list);
router.post('/:id/comments', comments.create);

module.exports = router;
