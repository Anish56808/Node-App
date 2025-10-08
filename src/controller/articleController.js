const Article = require("../models/article");

exports.createArticle = async (req, res) => {
  try {
    const { title, content } = req.body;
    const article = await Article.create({
      title,
      content,
      authorId: req.user.id,
    });
    res.status(201).json(article);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getArticles = async (req, res) => {
  const articles = await Article.findAll({ include: ["author"] });
  res.json(articles);
};

exports.deleteArticle = async (req, res) => {
  const { id } = req.params;
  const article = await Article.findByPk(id);
  if (!article) return res.status(404).json({ message: "Article not found" });
  await article.destroy();
  res.json({ message: "Article deleted" });
};
