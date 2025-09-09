class AbrigoAnimais {
  constructor() {
    this.animais = {
      Rex: { especie: "cão", brinquedos: ["RATO", "BOLA"] },
      Mimi: { especie: "gato", brinquedos: ["BOLA", "LASER"] },
      Fofo: { especie: "gato", brinquedos: ["BOLA", "RATO", "LASER"] },
      Zero: { especie: "gato", brinquedos: ["RATO", "BOLA"] },
      Bola: { especie: "cão", brinquedos: ["CAIXA", "NOVELO"] },
      Bebe: { especie: "cão", brinquedos: ["LASER", "RATO", "BOLA"] },
      Loco: { especie: "jabuti", brinquedos: ["SKATE", "RATO"] },
    };

    this.brinquedosValidos = [
      "RATO",
      "BOLA",
      "LASER",
      "CAIXA",
      "NOVELO",
      "SKATE",
    ];
  }

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    const listaPessoa1 = brinquedosPessoa1.split(",").map((b) => b.trim());
    const listaPessoa2 = brinquedosPessoa2.split(",").map((b) => b.trim());

    if (
      !this.validaBrinquedos(listaPessoa1) ||
      !this.validaBrinquedos(listaPessoa2)
    ) {
      return { erro: "Brinquedo inválido", lista: null };
    }

    const ordem = ordemAnimais.split(",").map((a) => a.trim());
    const resultado = [];

    let adotadosPessoa1 = 0;
    let adotadosPessoa2 = 0;
    let gatoAdotadoPessoa1 = false;
    let gatoAdotadoPessoa2 = false;

    for (let nome of ordem) {
      const animal = this.animais[nome];
      if (!animal) return { erro: "Animal inválido", lista: null };

      const favoritosAnimal = animal.brinquedos;

      if (nome === "Loco") {
        const pessoa1Tem = favoritosAnimal.every((b) =>
          listaPessoa1.includes(b)
        );
        const pessoa2Tem = favoritosAnimal.every((b) =>
          listaPessoa2.includes(b)
        );

        let destino = "abrigo";

        if (pessoa1Tem && adotadosPessoa1 > 0 && adotadosPessoa1 < 3) {
          destino = "pessoa 1";
          adotadosPessoa1++;
        } else if (pessoa2Tem && adotadosPessoa2 > 0 && adotadosPessoa2 < 3) {
          destino = "pessoa 2";
          adotadosPessoa2++;
        }

        resultado.push(`${nome} - ${destino}`);
        continue;
      }

      let pessoa1TemTodos = this.temBrinquedosEmOrdem(
        favoritosAnimal,
        listaPessoa1
      );
      let pessoa2TemTodos = this.temBrinquedosEmOrdem(
        favoritosAnimal,
        listaPessoa2
      );

      if (animal.especie === "gato") {
        if (pessoa1TemTodos && gatoAdotadoPessoa1) pessoa1TemTodos = false;
        if (pessoa2TemTodos && gatoAdotadoPessoa2) pessoa2TemTodos = false;
      }

      let destino;
      if (pessoa1TemTodos && !pessoa2TemTodos) {
        destino = adotadosPessoa1 < 3 ? "pessoa 1" : "abrigo";
        if (destino === "pessoa 1") adotadosPessoa1++;
      } else if (pessoa2TemTodos && !pessoa1TemTodos) {
        destino = adotadosPessoa2 < 3 ? "pessoa 2" : "abrigo";
        if (destino === "pessoa 2") adotadosPessoa2++;
      } else {
        destino = "abrigo";
      }

      if (animal.especie === "gato") {
        if (destino === "pessoa 1") gatoAdotadoPessoa1 = true;
        if (destino === "pessoa 2") gatoAdotadoPessoa2 = true;
      }

      resultado.push(`${nome} - ${destino}`);
    }

    resultado.sort();
    return { erro: null, lista: resultado };
  }

  validaBrinquedos(lista) {
    const set = new Set();
    for (let brinquedo of lista) {
      if (set.has(brinquedo)) return false;
      set.add(brinquedo);
      if (!this.brinquedosValidos.includes(brinquedo)) return false;
    }
    return true;
  }

  temBrinquedosEmOrdem(favoritos, lista) {
    let i = 0;
    for (let brinquedo of lista) {
      if (brinquedo === favoritos[i]) i++;
      if (i === favoritos.length) return true;
    }
    return false;
  }
}

export { AbrigoAnimais as AbrigoAnimais };
