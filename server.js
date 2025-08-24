const fastify = require('fastify')({ logger: true });
const fastifyView = require("@fastify/view")
const path = require('path');

fastify.register(fastifyView, {
  engine: {
    ejs: require("ejs")
  },
  root: path.join(__dirname, 'views')
})

fastify.register(require('./routes/urlRoutes'))

fastify.listen({ port: 3000, host: '0.0.0.0' }, function (err, address) {
  if (err) {
    fastify.log.error(err)
    process.exit(1)
  }
  fastify.log.info(`server listening on ${address}`)
})