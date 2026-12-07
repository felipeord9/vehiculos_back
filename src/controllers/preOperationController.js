const PreOperationalService = require("../services/preOperationService");
const OmService = require("../services/omService");
const FallasOmService = require("../services/fallasOmService");
const { models } = require("../libs/sequelize");

const findAllRecords = async (req, res, next) => {
  try {
    const data = await PreOperationalService.find();

    res.status(200).json({
      message: "OK",
      data,
    });
  } catch (error) {
    next(error);
  }
};

const findOneRecord = async (req, res, next) => {
  try {
    const { params: { id } } = req
    const data = await PreOperationalService.findOne(id)

    res.status(200).json({
      message: 'OK',
      data
    })
  } catch (error) {
    next(error)
  }
}

const findByCedula = async (req, res, next) => {
  try {
    const { params: { cedula } } = req

    console.log(cedula)

    const data = await PreOperationalService.findBy(cedula)

    res.status(200).json({
      message: 'OK',
      data
    })
  } catch (error) {
    next(error)
  }
}

const findAllByCo = async (req, res, next) => {
  try {
    const { params: { co } } = req

    console.log(co)

    const data = await PreOperationalService.findByAgency(co)

    res.status(200).json({
      message: 'OK',
      data
    })
  } catch (error) {
    console.log(error)
    next(error)
  }
}

const findAllByUsername = async (req, res, next) => {
  try {
    const { params: { username } } = req

    console.log(username)

    const data = await PreOperationalService.findByUsername(username)

    res.status(200).json({
      message: 'OK',
      data
    })
  } catch (error) {
    next(error)
  }
}

const createRecord = async (req, res, next) => {
  try {
    const { body } = req

    console.log(JSON.stringify(body))

    const dataVerification = body?.dataVerification || {};

    const data = await PreOperationalService.create({
        plate: body.platesSeleccionado.plate,
        typeVehicle: body.platesSeleccionado.typeVehicle,
        rowId: body.driverSeleccionado.rowId,
        driver: body.driverSeleccionado.name,
        health: body.health,
        diagnosis: body?.diagnosis,
        co: body?.platesSeleccionado.co,
        createdAt: new Date(),
        createdBy: body.createdBy,
        lastKm: body?.dataVerification ? body?.dataVerification.ultimoKilometraje : null,
        licenciaConduccion: body?.dataVerification ? body?.dataVerification.portaLicenciaConduccion : null,
        licenciaTransito: body?.dataVerification ? body?.dataVerification.portaLicenciaTransito : null,
        soat: body?.dataVerification ? body?.dataVerification.portaSOAT : null,
        tecno: body?.dataVerification ? body?.dataVerification.portaTecnicoMecanica : null,
        cedula: body?.dataVerification ? body?.dataVerification.portaCedula : null,
        aceiteMotor: body?.dataVerification ? body?.dataVerification.aceiteMotor : null,
        liquidoFrenos: body?.dataVerification ? body?.dataVerification.liquidoFrenos : null,
        nivelCombustuble: body?.dataVerification ? body?.dataVerification.nivelCombustible : null,
        liquidoRefrigerante: body?.dataVerification ? body?.dataVerification.liquidoRefrigerante : null,
        llantas: body?.dataVerification ? body?.dataVerification.estadoLlantas : null,
        lucesPrincipales: body?.dataVerification ? body?.dataVerification.lucesPrincipales : null,
        lucesDireccionales: body?.dataVerification ? body?.dataVerification.lucesDireccionales : null,
        luzStop: body?.dataVerification ? body?.dataVerification.lucesStop : null,
        estadoFrenos: body?.dataVerification ? body?.dataVerification.frenosGeneral : null,
        maniguetaFrenos: body?.dataVerification ? body?.dataVerification.ManiguetaFreno : null,
        casco: body?.dataVerification ? body?.dataVerification.casco : null,
        calzado: body?.dataVerification ? body?.dataVerification.calzado : null,
        chaleco: body?.dataVerification ? body?.dataVerification.chaleco : null,
        impermeable: body?.dataVerification ? body?.dataVerification.impermeable : null,
        guardabarros: body?.dataVerification ? body?.dataVerification.guardabarros : null,
        sillin: body?.dataVerification ? body?.dataVerification.sillin : null,
        reposaPies: body?.dataVerification ? body?.dataVerification.Reposapies : null,
        espejoLateral: body?.dataVerification ? body?.dataVerification.Espejos : null,
        pito: body?.dataVerification ? body?.dataVerification.Pito : null,
        cadena: body?.dataVerification ? body?.dataVerification.cadena : null,
        pataEncendido: body?.dataVerification ? body?.dataVerification.pata : null,
        protectorExhosto: body?.dataVerification ? body?.dataVerification.protectorExhosto : null,
        maletin: body?.dataVerification ? body?.dataVerification.maletin : null,
        velocimetro: body?.dataVerification ? body?.dataVerification.velocimetro : null,
        placa: body?.dataVerification ? body?.dataVerification.placa : null,
        clutch: body?.dataVerification ? body?.dataVerification.clutch : null,
        motorThermo: body?.dataVerification ? body?.dataVerification.motorThermo : null,
        temperaturaThermo: body?.dataVerification ? body?.dataVerification.temperaturaThermo : null,
        novedadesMotor: body?.dataVerification ? body?.dataVerification.novedadesMotor : null,
        novedadesLatoneria: body?.dataVerification ? body?.dataVerification.novedadesLatoneria : null,
        kitCarretera: body?.dataVerification ? body?.dataVerification.kitCarretera : null,
        fallas: body?.tieneFalla ? body?.tieneFalla : null,
        resumenFallas: body?.resumen ? body?.resumen : null,
        evidencia: body?.evidencia ? body?.evidencia : null,
        firmaConductor: body?.firmaConductor ? body?.firmaConductor: null,
    })

    //detectar fallas
    const fallasDetectadas = verificaciones
      .filter(verificacion => {
        const respuesta = dataVerification[verificacion.campo];

        if (
          respuesta === null ||
          respuesta === undefined ||
          String(respuesta).trim() === ""
        ) {
          return false;
        }

        return (
          String(respuesta).trim().toUpperCase() ===
          verificacion.respuestaFalla
        );
      })
      .map(verificacion => ({
        description: verificacion.description,
        respuestaPo: verificacion.respuestaFalla,
        responsable: verificacion.responsable,
        estado: "ABIERTO",
      }));

    // Consultar todas las fallas abiertas de la placa
    const ordenesAbiertas = await models.OrdenMantenimiento.findAll({
      where: {
        plate: body.platesSeleccionado.plate
      },
      attributes: ["id", "plate"],
      include: [
        {
          association: "fallas",
          required: true,
          where: {
            estado: "ABIERTO"
          }
        }
      ]
    });

    //obtener todas las abiertas
    const fallasAbiertas = ordenesAbiertas.flatMap(
      orden => orden.fallas
    );

    // COMPARAR CON LAS NUEVAS FALLAS
    const fallasPendientesCrear = fallasDetectadas.filter(nuevaFalla => {

      const yaExiste = fallasAbiertas.some(fallaExistente => {

        const mismaDescripcion =
          String(fallaExistente.description || "").trim().toUpperCase() ===
          String(nuevaFalla.description || "").trim().toUpperCase();

        return mismaDescripcion;
      });

      return !yaExiste;
    });

    //crear orden de mantenimiento
    let ordenMantenimiento = null;

    if (fallasPendientesCrear.length > 0) {

      const infoOm = {
        plate: body.platesSeleccionado.plate,
        typeVehicle: body.platesSeleccionado.typeVehicle,
        idDriver: body.driverSeleccionado.rowId,
        nameDriver: body.driverSeleccionado.name,
        co: body.platesSeleccionado.co,
        createdAt: new Date(),
        createdBy: body.createdBy,
        numeroFallas: fallasPendientesCrear.length
      }

      ordenMantenimiento = await OmService.create(infoOm);

      for(let falla of fallasPendientesCrear) {
        await FallasOmService.create({
          idOm: ordenMantenimiento.id,
          description: falla.description,
          respuestaPo: falla.respuestaPo,
          estado: falla.estado,
          responsable: falla.responsable,
          createdAt: new Date(),
        })
      }
    }

    res.status(201).json({
      message: 'Created',
      data
    })
  } catch (error) {
    console.log(error)
    next(error)
  }
}

const updateRecord =async (req, res, next) => {
  try {
    const { body, params: { id } } = req
    const data = await PreOperationalService.update(id, body)

    res.status(200).json({
      message: 'Updated',
      data
    })
  } catch (error) {
    next(error)
  }
}

const deleteRecord = async(req,res,next)=>{
  try{
    const { params: { id } } = req

    console.log(id)

    const data = await PreOperationalService.remove(id)
    res.status(200).json({
      message:'Deleted',
      data
    })
  } catch(error){
    next(error)
  }
}

const verificaciones = (co) = [
  {
    campo: "aceiteMotor",
    description: "Aceite de Motor",
    responsable: "JUAN PABLO",
    respuestaFalla: "MALO"
  },
  {
    campo: "liquidoFrenos",
    description: "Líquido de Frenos",
    responsable: "JUAN PABLO",
    respuestaFalla: "MALO"
  },
  {
    campo: "estadoLlantas",
    description: "Estado de Llantas y sus componentes",
    responsable: "JUAN PABLO",
    respuestaFalla: "MALO"
  },
  {
    campo: "lucesPrincipales",
    description: "Funcionamiento Luces Principales",
    responsable: "AGENCIA",
    respuestaFalla: "MALO"
  },
  {
    campo: "lucesDireccionales",
    description: "Funcionamiento Luces Direccionales",
    responsable: "AGENCIA",
    respuestaFalla: "MALO"
  },
  {
    campo: "lucesStop",
    description: "Funcionamiento Luz Stop o Freno",
    responsable: "AGENCIA",
    respuestaFalla: "MALO"
  },
  {
    campo: "frenosGeneral",
    description: "Funcionamiento General de Frenos",
    responsable: "JUAN PABLO",
    respuestaFalla: "MALO"
  },
  {
    campo: "ManiguetaFreno",
    description: "Manigueta de Freno",
    responsable: "JUAN PABLO",
    respuestaFalla: "MALO"
  },
  {
    campo: "casco",
    description: "Casco Certificado",
    responsable: "AGENCIA",
    respuestaFalla: "MALO"
  },
  {
    campo: "chaleco",
    description: "Chaleco Reflectivo",
    responsable: "AGENCIA",
    respuestaFalla: "MALO"
  },
  {
    campo: "impermeable",
    description: "Equipo Impermeable",
    responsable: "AGENCIA",
    respuestaFalla: "MALO"
  },
  {
    campo: "guardabarros",
    description: "Guardabarros",
    responsable: "AGENCIA",
    respuestaFalla: "MALO"
  },
  {
    campo: "sillin",
    description: "Sillín",
    responsable: "AGENCIA",
    respuestaFalla: "MALO"
  },
  {
    campo: "Reposapies",
    description: "Reposapiés",
    responsable: "AGENCIA",
    respuestaFalla: "MALO"
  },
  {
    campo: "Espejos",
    description: "Espejos Laterales",
    responsable: "AGENCIA",
    respuestaFalla: "MALO"
  },
  {
    campo: "Pito",
    description: "Pito",
    responsable: "AGENCIA",
    respuestaFalla: "MALO"
  },
  {
    campo: "cadena",
    description: "Cadena",
    responsable: "AGENCIA",
    respuestaFalla: "MALO"
  },
  {
    campo: "pata",
    description: "Pata de Encendido",
    responsable: "AGENCIA",
    respuestaFalla: "MALO"
  },
  {
    campo: "protectorExhosto",
    description: "Protector de Exhosto",
    responsable: "AGENCIA",
    respuestaFalla: "MALO"
  },
  {
    campo: "maletin",
    description: "Maletín o Canasta de Transporte",
    responsable: "AGENCIA",
    respuestaFalla: "MALO"
  },
  {
    campo: "velocimetro",
    description: "Velocímetro",
    responsable: "AGENCIA",
    respuestaFalla: "MALO"
  },
  {
    campo: "placa",
    description: "Placa",
    responsable: "AGENCIA",
    respuestaFalla: "MALO"
  },
  {
    campo: "clutch",
    description: "Clutch o Embrague",
    responsable: "AGENCIA",
    respuestaFalla: "MALO"
  },
  {
    campo: "temperaturaThermo",
    description: "Temperatura del Thermo igual o inferior a -15 grados",
    responsable: "JUAN PABLO",
    respuestaFalla: "NO"
  },
  {
    campo: "novedadesMotor",
    description: "Novedades en el motor",
    responsable: "JUAN PABLO",
    respuestaFalla: "SI"
  },
  {
    campo: "novedadesLatoneria",
    description: "Daños o desgaste en latonería",
    responsable: "AGENCIA",
    respuestaFalla: "SI"
  },
  {
    campo: "motorThermo",
    description: "Sonido mecánico en el motor",
    responsable: "JUAN PABLO",
    respuestaFalla: "SI"
  },
  {
    campo: "kitCarretera",
    description: "Extintor y botiquín al día",
    responsable: "AGENCIA",
    respuestaFalla: "NO"
  }
];

module.exports = {
  findAllRecords,
  findOneRecord,
  findByCedula,
  findAllByCo,
  findAllByUsername,
  createRecord,
  updateRecord,
  deleteRecord,
}