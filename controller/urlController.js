const urlController = {};

urlController.hello = async (request, reply) => {
    return { message: 'Hello from controller' };
  }

module.exports = urlController;