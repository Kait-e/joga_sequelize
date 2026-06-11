const Sequelize = require('sequelize');

const models = require('../../models');

const sequelize = new Sequelize(
  'mysql://root:YOUR_PASSWORD@localhost:3306/joga_sequelize'
);

async function createArticle(req, res) {
  try {
    const { name, slug, image, body } = req.body;

    await models.Article.create({
      name,
      slug,
      image,
      body,
      published: new Date().toISOString().slice(0, 19).replace('T', ' '),
    });

    return res.status(200).json({ message: 'New article is added' });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}

async function updateArticle(req, res) {
  try {
    if (req.method === 'GET') {
      const [article, authors] = await Promise.all([
        models.Article.findByPk(req.params.id),
        models.Author.findAll(),
      ]);

      return res.status(200).json({ article, authors });
    }

    const { name, slug, image, body, author_id } = req.body;

    await models.Article.update(
      { name, slug, image, body, author_id },
      { where: { id: req.params.id } }
    );

    return res.status(200).json({ message: 'Article updated' });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}

async function deleteArticle(req, res) {
  try {
    await models.Article.destroy({ where: { id: req.params.id } });
    return res.status(200).json({ message: 'Article deleted' });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}

module.exports = {
  createArticle,
  updateArticle,
  deleteArticle,
  sequelize,
};
