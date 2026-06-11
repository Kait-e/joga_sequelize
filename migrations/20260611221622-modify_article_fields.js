'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.changeColumn('Articles', 'id', {
      type: Sequelize.INTEGER,
      autoIncrement: true,
      primaryKey: true,
      allowNull: false,
    });
    await queryInterface.changeColumn('Articles', 'name', {
      type: Sequelize.STRING,
      allowNull: false,
    });
    await queryInterface.changeColumn('Articles', 'slug', {
      type: Sequelize.STRING,
      allowNull: false,
      unique: true,
    });
    await queryInterface.changeColumn('Articles', 'image', {
      type: Sequelize.STRING,
      allowNull: false,
    });
    await queryInterface.changeColumn('Articles', 'body', {
      type: Sequelize.TEXT,
      allowNull: false,
    });
    await queryInterface.changeColumn('Articles', 'published', {
      type: Sequelize.DATE,
      allowNull: false,
    });
    await queryInterface.changeColumn('Articles', 'author_id', {
      type: Sequelize.INTEGER,
      allowNull: true,
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Articles');

    await queryInterface.createTable('Articles', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },
      name: {
        type: Sequelize.STRING,
      },
      slug: {
        type: Sequelize.STRING,
      },
      image: {
        type: Sequelize.STRING,
      },
      body: {
        type: Sequelize.TEXT,
      },
      published: {
        type: Sequelize.DATE,
      },
      author_id: {
        type: Sequelize.INTEGER,
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },
    });
  },
};
