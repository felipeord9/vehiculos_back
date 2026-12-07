const { Model, DataTypes, Sequelize } = require("sequelize");

const ORDEN_MANTENIMIENTO_TABLE = 'ordenmantenimiento'

const OrdenMantenimientoSchema = {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  plate: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  typeVehicle: {
    type: DataTypes.STRING,
    allowNull: false,
    field: 'type_vehicle'
  },
  idDriver: {
    type: DataTypes.BIGINT,
    allowNull: false,
    field: 'id_driver'
  },
  nameDriver: {
    type: DataTypes.STRING,
    allowNull: false,
    field: 'name_driver'
  },
  co: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  createdAt: {
    type: DataTypes.DATE,
    allowNull: false,
    field: 'created_at',
    defaultValue: Sequelize.NOW
  },
  createdBy: {
    type: DataTypes.STRING,
    allowNull: false,
    field: 'created_by',
  },
  numeroFallas: {
    type: DataTypes.INTEGER,
    allowNull: true,
  }
}

class OrdenMantenimiento extends Model {
  static associate(models) {
    this.hasMany(models.FallasOm, {
      as: 'fallas',
      foreignKey: "idOm", //llave de fallasOm
      sourceKey: 'id'  //tabla actual
    });
    this.belongsTo(models.Agency, {
      as: 'agency',
      foreignKey: 'co',  // Campo en Record
      targetKey: 'rowId'     // Campo objetivo en Agency
    });
  }

  static config(sequelize) {
    return {
      sequelize,
      tableName: ORDEN_MANTENIMIENTO_TABLE,
      modelName: 'OrdenMantenimiento',
      timestamps: false
    }
  }
}

module.exports = {
  ORDEN_MANTENIMIENTO_TABLE,
  OrdenMantenimientoSchema,
  OrdenMantenimiento
}