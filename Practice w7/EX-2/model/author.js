export default (sequelize, DataTypes) => {
  const author = sequelize.define(
    "author",
    {
      name: {
        type: DataTypes.STRING(25),
        allowNull: false,
      },
      birthYear: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
    },
    {
      tableName: "author_tbl",
      timestamps: false,
    },
  );

  author.associate = (models) => {
    author.hasMany(models.book, {
      foreignKey: {
        name: "author_Id",
        allowNull: false,
      },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    })
  }
  return author;
};
