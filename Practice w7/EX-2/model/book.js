export default (sequelize, DataTypes) => {
  const book = sequelize.define("Book", {
    title: {
      type: DataTypes.STRING(250),
      allowNull: false,
    },
    publicationDate: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    pages: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  });

  book.associate = (models) => {
    book.belongsTo(models.author, {
      foreignKey: {
        name: "author_Id",
        allowNull: false,
      },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    })
  }
  return book;
};
