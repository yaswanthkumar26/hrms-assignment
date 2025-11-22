'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Team extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      this.belongsTo(models.Organisation, { foreignKey: 'organisation_id' });
      this.belongsToMany(models.Employee, { through: 'EmployeeTeams', foreignKey: 'team_id' });
    }
  }
  Team.init({
    name: DataTypes.STRING,
    organisation_id: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'Team',
  });
  return Team;
};