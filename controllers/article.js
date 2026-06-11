const Sequelize = require('sequelize');

const models = require('../models');

const sequelize = new Sequelize(
  'mysql://root:YOUR_PASSWORD@localhost:3306/joga_sequelize'
);

async function getAllArticles(req, res) {
  try {
    const articles = await models.Article.findAll();
    return res.status(200).json({ articles });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}

async function getArticleBySlug(req, res) {
  try {
    const article = await models.Article.findOne({
      where: { slug: req.params.slug },
      include: [
        { model: models.Author },
        {
          model: models.Tag,
          through: { model: models.ArticleTag },
        },
      ],
    });

    return res.status(200).json({ article });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}

async function getAuthorArticles(req, res) {
  try {
    const author = await models.Author.findByPk(req.params.id, {
      include: [{ model: models.Article }],
    });

    return res.status(200).json({ author });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}

module.exports = {
  getAllArticles,
  getArticleBySlug,
  getAuthorArticles,
  sequelize,
};
