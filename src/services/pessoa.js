class ServicePessoa {
  PegarTodos() {
    throw new Error("Exemplo de erro");
    return ["joao", "maria", "ana"];
  }
}

module.exports = ServicePessoa;
