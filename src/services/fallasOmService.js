const boom = require('@hapi/boom')
const { models } = require("../libs/sequelize");

const find = async () => {
  const fallas = await models.FallasOm.findAll();
  return fallas;
};

const findOne = async (id) => {
  const falla = await models.FallasOm.findByPk(id);

  if (!falla) throw boom.notFound("FallasOm not found");

  return falla;
};

const findOneByRowId = async (rowId) => {
  const falla = await models.FallasOm.findOne({
    where: {
      rowId
    }
  });

  if (!falla) throw boom.notFound("FallasOm not found");

  return falla;
};


const findBy = async (cedula) => {
  const falla = await models.FallasOm.findOne({
    where: {
      rowId: cedula
    }
  });

  if (!falla) throw boom.notFound("FallasOm not found");

  return falla;
};

const create = async (body) => {
  const falla = await models.FallasOm.create(body);

  return falla;
};

const update = async (id, changes) => {
  const falla = await findOne(id)
  const updatedFalla= await falla.update(changes)

  return updatedFalla
}

const remove = async(id)=>{
    const falla = findOne(id)
    ;(await falla).destroy(id)
}

module.exports = {
  find,
  findOne,
  findOneByRowId,
  findBy,
  create,
  update,
  remove,
};
