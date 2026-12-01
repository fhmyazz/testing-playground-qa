const request = require('supertest');
const app = require('../../../chatgpt/Testing-Playground-readytotest/app/src/app.js');

module.exports = request(app);