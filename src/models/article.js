const { DataTypes } = require("sequelize")

const sequelize = require("../config/db");
const User = require("./user");

const Article = sequelize.define("Article", {
    id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true},
    title: {
        type: DataTypes.STRING,
        allowNull: false
    },
    content: {
        type: DataTypes.TEXT,
        allowNull: false
    },
}, {
    tableName: "articles",
    timestamps: false
});

Article.belongsTo(User, { as: "author", foreignKey: "authorId" });
User.hasMany(Article, { as: "articles", foreignKey: "authorId" });

module.exports = Article;