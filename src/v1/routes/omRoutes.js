const express = require('express')
const passport = require('passport')
const OmController = require('../../controllers/omController')
const { checkRoles } = require('../../middlewares/authHandler')

const router = express.Router()

router.use(
  passport.authenticate('jwt', { session: false })
)

router
  .get('/', OmController.findAllOrdenes)
  .get('/pendientes', OmController.findAllOrdenesPend)
  .get('/:id', OmController.findOneOrden)
  .get('/co/:co', OmController.findAllByCoPend)
  .get('/co/pendientes/:co', OmController.findAllByCo)
  .get('/user/:username', OmController.findAllByUsername)
  .get('/consulta/juan/pablo', OmController.findAllOrdenesJuanPablo)
  .get('/consulta/juan/pablo/pendientes', OmController.findAllOrdenesJuanPabloPend)
  .post('/', checkRoles("admin", "jefe", "usuario"), OmController.createOrden)
  .patch('/:id', checkRoles("admin", "jefe", "usuario"), OmController.updateOrden)
  .delete('/id/:id', checkRoles("admin"), OmController.deleteOrden)

module.exports = router