const express = require('express')
const passport = require('passport')
const FallasOmController = require('../../controllers/fallasOmController')
const { checkRoles } = require('../../middlewares/authHandler')

const router = express.Router()

router.use(
  passport.authenticate('jwt', { session: false })
)

router
  .get('/', FallasOmController.findAllFallas)
  .get('/:id', FallasOmController.findOneFalla)
  .post('/', checkRoles("admin", "jefe", "usuario"), FallasOmController.createFalla)
  .patch('/:id', checkRoles("admin", "jefe", "usuario"), FallasOmController.updateFalla)
  .delete('/id/:id', checkRoles("admin"), FallasOmController.deleteFalla)

module.exports = router