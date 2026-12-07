const express = require('express')
const UserRoutes = require('./userRoutes')
const MailRoutes = require('./mailRoutes')
const DriverRoutes = require('./driverRoutes')
const VehicleRoutes = require('./vehicleRoutes')
const AuthRoutes = require('./authRoutes')
const EvidenceRoutes = require('./evidenceRoutes')
const PreOperationalRoutes = require('./preOperationalRoutes')
const AgencyRoutes = require('./agencyRoutes')
const PesvRoutes = require('./pesvRoutes')
const FilesDriverRoutes = require('./filesDriverRoutes')
const FilesVehicleRoutes = require('./filesVehicleRoutes')
const IturanRoutes = require('./ituranRoutes')
const NotificationRoutes = require('./notificationRoutes')
const OmnRoutes = require('./omRoutes')
const FallasOmRoutes = require('./fallasOmRoutes')

function routerApi(app) {
    const router = express.Router()

    app.use('/api/v1/', router)

    router.use('/auth', AuthRoutes)
    router.use('/users', UserRoutes)
    router.use('/mail', MailRoutes)
    router.use('/drivers', DriverRoutes)
    router.use('/vehicles', VehicleRoutes)
    router.use('/upload', EvidenceRoutes)
    router.use('/preoperational', PreOperationalRoutes)
    router.use('/agencies', AgencyRoutes)
    router.use('/pesv', PesvRoutes)
    router.use('/files/driver', FilesDriverRoutes)
    router.use('/files/vehicle', FilesVehicleRoutes)
    router.use('/ituran', IturanRoutes)
    router.use('/notification', NotificationRoutes)
    router.use('/om', OmnRoutes)
    router.use('/fallasom', FallasOmRoutes)

}

module.exports = routerApi