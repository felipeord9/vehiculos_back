const OmService = require("../services/omService");

const findAllOrdenes = async (req, res, next) => {
  try {
    const data = await OmService.find();

    res.status(200).json({
      message: "OK",
      data,
    });
  } catch (error) {
    console.log(error)
    next(error);
  }
};

const findAllOrdenesPend = async (req, res, next) => {
  try {
    const data = await OmService.findPendientes();

    res.status(200).json({
      message: "OK",
      data,
    });
  } catch (error) {
    console.log(error)
    next(error);
  }
};

const findAllOrdenesJuanPablo = async (req, res, next) => {
  try {
    const data = await OmService.findJuanPablo();

    res.status(200).json({
      message: "OK",
      data,
    });
  } catch (error) {
    console.log(error)
    next(error);
  }
};
const findAllOrdenesJuanPabloPend = async (req, res, next) => {
  try {
    const data = await OmService.findJuanPabloPend();

    res.status(200).json({
      message: "OK",
      data,
    });
  } catch (error) {
    console.log(error)
    next(error);
  }
};

const findOneOrden = async (req, res, next) => {
  try {
    const { params: { id } } = req
    const data = await OmService.findOne(id)

    res.status(200).json({
      message: 'OK',
      data
    })
  } catch (error) {
    console.log(error)
    next(error)
  }
}

const findAllByCo = async (req, res, next) => {
  try {
    const { params: { co } } = req

    console.log(co)

    const data = await OmService.findByAgency(co)

    res.status(200).json({
      message: 'OK',
      data
    })
  } catch (error) {
    console.log(error)
    next(error)
  }
}
const findAllByCoPend = async (req, res, next) => {
  try {
    const { params: { co } } = req

    console.log(co)

    const data = await OmService.findByAgencyPend(co)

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

    const data = await OmService.findByUsername(username)

    res.status(200).json({
      message: 'OK',
      data
    })
  } catch (error) {
    next(error)
  }
}

const createOrden = async (req, res, next) => {
  try {
    const { body } = req

    console.log(JSON.stringify(body))

    const data = await OmService.create(body)

    res.status(201).json({
      message: 'Created',
      data
    })
  } catch (error) {
    next(error)
  }
}

const updateOrden =async (req, res, next) => {
  try {
    const { body, params: { id } } = req
    const data = await OmService.update(id, body)

    res.status(200).json({
      message: 'Updated',
      data
    })
  } catch (error) {
    next(error)
  }
}

const deleteOrden = async(req,res,next)=>{
  try{
    const { params: { id } } = req

    console.log(id)

    const data = await OmService.remove(id)
    res.status(200).json({
      message:'Deleted',
      data
    })
  } catch(error){
    next(error)
  }
}

module.exports = {
  findAllOrdenes,
  findAllOrdenesPend,
  findOneOrden,
  findAllByCo,
  findAllByCoPend,
  findAllByUsername,
  findAllOrdenesJuanPablo,
  findAllOrdenesJuanPabloPend,
  createOrden,
  updateOrden,
  deleteOrden,
}