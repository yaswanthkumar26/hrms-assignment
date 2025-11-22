'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Organisation extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      this.hasMany(models.User, { foreignKey: 'organisation_id' });
      this.hasMany(models.Employee, { foreignKey: 'organisation_id' });
      this.hasMany(models.Team, { foreignKey: 'organisation_id' });
    }
  }
  Organisation.init({
    name: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'Organisation',
  });
  return Organisation;
};