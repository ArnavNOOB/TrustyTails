const express = require('express');
const router = express.Router();
const {
  getMyPets,
  getPetById,
  addPet,
  updatePet,
  deletePet
} = require('../controllers/petController');
const { protect, authorize } = require('../middleware/auth');

router.use(protect);

router.get('/my-pets', authorize('owner'), getMyPets);
router.post('/', authorize('owner'), addPet);
router.route('/:id')
  .get(getPetById)
  .put(authorize('owner'), updatePet)
  .delete(authorize('owner'), deletePet);

module.exports = router;
