const { Model, DataTypes, Sequelize } = require("sequelize");

const FALLAS_OM_TABLE = 'fallasom'

const FallasOmSchema = {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  idOm: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: "id_om"
  },
  description: {
    type: DataTypes.STRING,
    allowNull: false
  },
  respuestaPo: {
    type: DataTypes.STRING,
    allowNull: false,
    field: "respuesta_po"
  },
  estado: {
    type: DataTypes.STRING,
    allowNull: false
  },
  createdAt: {
    type: DataTypes.DATE,
    allowNull: false,
    field: 'created_at',
    defaultValue: Sequelize.NOW
  },
  responsable: {
    type: DataTypes.STRING,
    allowNull: false
  },
  respuestaResponsable: {
    type: DataTypes.STRING,
    allowNull: true,
    field: "respuesta_responsable"
  },
  fechaRespuesta: {
    type: DataTypes.DATE,
    allowNull: true,
    field: 'fecha_respuesta',
  },
  resueltoPor: {
    type: DataTypes.STRING,
    allowNull: true,
    field: 'resuelto_por',
  },
  calificacionConductor: {
    type: DataTypes.INTEGER,
    allowNull: true,
    field: 'calificacion_conductor',
  },
  fechaCalificacionConductor: {
    type: DataTypes.DATE,
    allowNull: true,
    field: 'fecha_calificacion_conductor',
  },
  calificacionJefe: {
    type: DataTypes.INTEGER,
    allowNull: true,
    field: 'calificacion_jefe',
  },
  fechaCalificacionJefe: {
    type: DataTypes.DATE,
    allowNull: true,
    field: 'fecha_calificacion_jefe',
  },
  comentarioConductor: {
    type: DataTypes.TEXT,
    allowNull: true,
    field: 'comentario_conductor',
  },
  comentarioJefe: {
    type: DataTypes.TEXT,
    allowNull: true,
    field: 'comentario_jefe',
  }
}

class FallasOm extends Model {
  static associate(models) {
    this.belongsTo(models.OrdenMantenimiento, {
      as: 'orden',
      foreignKey: "idOm",
      targetKey: 'id'
    });
  }

  static config(sequelize) {
    return {
      sequelize,
      tableName: FALLAS_OM_TABLE,
      modelName: 'FallasOm',
      timestamps: false
    }
  }
}

module.exports = {
  FALLAS_OM_TABLE,
  FallasOmSchema,
  FallasOm
}