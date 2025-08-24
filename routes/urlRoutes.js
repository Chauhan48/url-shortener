const urlController = require('../controller/urlController')

async function urlRoutes(fastify) {

  fastify.get('/hello', urlController.hello);

}

module.exports = urlRoutes;