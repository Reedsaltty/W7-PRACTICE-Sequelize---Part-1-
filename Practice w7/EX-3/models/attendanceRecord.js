export default (sequelize, DataTypes) => {
  const AttendanceRecord = sequelize.define(
    "attendanceRecord",
    {
      date: {
        type: DataTypes.DATEONLY,
        allowNull: false,
      },
      status: {
        type: DataTypes.ENUM("Present", "Absent", "Late", "Excused"),
        allowNull: false,
        defaultValue: "Present",
      },
    },
    {
      tableName: "attendance_records",
      timestamps: true,
    }
  );

  AttendanceRecord.associate = (models) => {
    AttendanceRecord.belongsTo(models.student, {
      foreignKey: {
        name: "studentId",
        allowNull: false,
      },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    });

    AttendanceRecord.belongsTo(models.class, {
      foreignKey: {
        name: "classId",
        allowNull: false,
      },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    });
  };

  return AttendanceRecord;
};
