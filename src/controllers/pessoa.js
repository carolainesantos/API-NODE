const ServicePessoa = require("../services/pessoa");

const service = new ServicePessoa();

class ControllerPessoa {
  PegarTodos(req, res) {
    try {
      const nomes = service.PegarTodos();
      res.status(200).json({ nomes });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

module.exports = ControllerPessoa;
