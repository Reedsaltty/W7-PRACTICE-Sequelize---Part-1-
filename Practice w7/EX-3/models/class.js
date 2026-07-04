export default (sequelize, DataTypes) => {
  const Class = sequelize.define(
    "class",
    {
      className: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      roomNumber: {
        type: DataTypes.STRING(50),
        allowNull: true,
      },
      schedule: {
        type: DataTypes.STRING(100),
        allowNull: true,
      },
    },
    {
      tableName: "classes",
      timestamps: true,
    }
  );

  Class.associate = (models) => {
    Class.hasMany(models.attendanceRecord, {
      foreignKey: {
        name: "classId",
        allowNull: false,
      },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    });
  };

  return Class;
};
