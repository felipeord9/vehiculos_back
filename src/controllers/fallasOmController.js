const FallasOmService = require("../services/fallasOmService");

const findAllFallas = async (req, res, next) => {
  try {
    const data = await FallasOmService.find();

    res.status(200).json({
      message: "OK",
      data,
    });
  } catch (error) {
    next(error);
  }
};

const findOneFalla = async (req, res, next) => {
  try {
    const { params: { id } } = req
    const data = await FallasOmService.findOne(id)

    res.status(200).json({
      message: 'OK',
      data
    })
  } catch (error) {
    next(error)
  }
}

const createFalla = async (req, res, next) => {
  try {
    const { body } = req

    console.log(JSON.stringify(body))

    const data = await FallasOmService.create(body)

    res.status(201).json({
      message: 'Created',
      data
    })
  } catch (error) {
    next(error)
  }
}

const updateFalla =async (req, res, next) => {
  try {
    const { body, params: { id } } = req
    const data = await FallasOmService.update(id, body)

    res.status(200).json({
      message: 'Updated',
      data
    })
  } catch (error) {
    next(error)
  }
}

const deleteFalla = async(req,res,next)=>{
  try{
    const { params: { id } } = req

    console.log(id)

    const data = await FallasOmService.remove(id)
    res.status(200).json({
      message:'Deleted',
      data
    })
  } catch(error){
    next(error)
  }
}

module.exports = {
  findAllFallas,
  findOneFalla,
  createFalla,
  updateFalla,
  deleteFalla,
}