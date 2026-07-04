export default (sequelize, DataTypes) => {
  const Student = sequelize.define(
    "student",
    {
      firstName: {
        type: DataTypes.STRING(50),
        allowNull: false,
      },
      lastName: {
        type: DataTypes.STRING(50),
        allowNull: false,
      },
      email: {
        type: DataTypes.STRING(100),
        allowNull: true,
      },
      dateOfBirth: {
        type: DataTypes.DATEONLY,
        allowNull: true,
      },
    },
    {
      tableName: "students",
      timestamps: true,
    }
  );

  Student.associate = (models) => {
    Student.hasMany(models.attendanceRecord, {
      foreignKey: {
        name: "studentId",
        allowNull: false,
      },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    });
  };

  return Student;
};
