const boom = require('@hapi/boom')
const { models } = require("../libs/sequelize");

const find = async () => {
  const ordenes = await models.OrdenMantenimiento.findAll({
    include: [
      'fallas', 'agency'
    ],
    order: [["id", "DESC"]],
  });
  return ordenes;
};

const findPendientes = async () => {
  const ordenes = await models.OrdenMantenimiento.findAll({
    include: [
      {
        association: 'fallas',
        as: 'fallas',
        required: true,
        where: {
          estado: "ABIERTO"
        }
      }, 'agency'
    ],
    order: [["id", "DESC"]],
  });
  return ordenes;
};


const findJuanPablo = async () => {
  const ordenes = await models.OrdenMantenimiento.findAll({
    order: [["id", "DESC"]],
    include: [{
      association: 'fallas',
      as: "fallas",
      required: true,
      where: {
        responsable: 'JUAN PABLO'
      }
    }, 'agency']
  });
  return ordenes;
};
const findJuanPabloPend = async () => {
  const ordenes = await models.OrdenMantenimiento.findAll({
    order: [["id", "DESC"]],
    include: [{
      association: 'fallas',
      as: "fallas",
      required: true,
      where: {
        responsable: 'JUAN PABLO',
        estado: "ABIERTO"
      }
    }, 'agency']
  });
  return ordenes;
};

const findOne = async (id) => {
  const orden = await models.OrdenMantenimiento.findOne({
    where: {
      id
    },
    include: [
      'fallas', 'agency'
    ]
  });

  if (!orden) throw boom.notFound("OrdenMantenimiento not found");

  return orden;
};

const findByAgency = async (co) => {
  const ordenes = await models.OrdenMantenimiento.findAll({
    order: [["id", "DESC"]],
    where: {
      co: co
    },
    include: [
      "fallas", 'agency'
    ],
    order: [["id", "DESC"]],
  });

  if (!ordenes) throw boom.notFound("Ordenes not found");

  return ordenes;
};
const findByAgencyPend = async (co) => {
  const ordenes = await models.OrdenMantenimiento.findAll({
    order: [["id", "DESC"]],
    where: {
      co: co
    },
    include: [
      {
        association: "fallas",
        where: {
          estado: "ABIERTO"
        }
      }, 'agency'
    ],
    order: [["id", "DESC"]],
  });

  if (!ordenes) throw boom.notFound("Ordenes not found");

  return ordenes;
};

const findByUsername = async (username) => {
  const orders = await models.OrdenMantenimiento.findAll({
    order: [["id", "DESC"]],
    where: {
      createdBy: username
    },
    include: [
      "fallas", 'agency'
    ],
    order: [["id", "DESC"]],
  });

  if (!orders) throw boom.notFound("orders not found");

  return orders;
};

const findOneByRowId = async (rowId) => {
  const orden = await models.OrdenMantenimiento.findOne({
    order: [["id", "DESC"]],
    where: {
      rowId
    }
  });

  if (!orden) throw boom.notFound("OrdenMantenimiento not found");

  return orden;
};


const findBy = async (cedula) => {
  const orden = await models.OrdenMantenimiento.findOne({
    where: {
      rowId: cedula
    }
  });

  if (!orden) throw boom.notFound("OrdenMantenimiento not found");

  return orden;
};

const create = async (body) => {
  const orden = await models.OrdenMantenimiento.create(body);

  return orden;
};

const update = async (id, changes) => {
  const orden = await findOne(id)
  const updatedOrden = await orden.update(changes)

  return updatedOrden
}

const remove = async(id)=>{
    const orden = findOne(id)
    ;(await orden).destroy(id)
}

module.exports = {
  find,
  findPendientes,
  findOne,
  findByAgency,
  findByAgencyPend,
  findByUsername,
  findOneByRowId,
  findJuanPablo,
  findJuanPabloPend,
  findBy,
  create,
  update,
  remove,
};
