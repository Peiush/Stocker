const {positionsSchema} = require('../schemas/PostionsSchema');
const mongoose = require('mongoose');

const position = mongoose.model('position', positionsSchema);

module.exports = {position};