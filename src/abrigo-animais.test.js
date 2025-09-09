import { AbrigoAnimais } from "./abrigo-animais";

describe("Abrigo de Animais", () => {
  test("Deve rejeitar animal inválido", () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      "CAIXA,RATO",
      "RATO,BOLA",
      "Lulu"
    );
    expect(resultado.erro).toBe("Animal inválido");
    expect(resultado.lista).toBeFalsy();
  });

  test("Deve encontrar pessoa para um animal", () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      "RATO,BOLA",
      "RATO,NOVELO",
      "Rex,Fofo"
    );
    expect(resultado.lista[0]).toBe("Fofo - abrigo");
    expect(resultado.lista[1]).toBe("Rex - pessoa 1");
    expect(resultado.lista.length).toBe(2);
    expect(resultado.erro).toBeFalsy();
  });

  test("Deve encontrar pessoa para um animal intercalando brinquedos", () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      "BOLA,LASER",
      "BOLA,NOVELO,RATO,LASER",
      "Mimi,Fofo,Rex,Bola"
    );

    expect(resultado.lista[0]).toBe("Bola - abrigo");
    expect(resultado.lista[1]).toBe("Fofo - pessoa 2");
    expect(resultado.lista[2]).toBe("Mimi - abrigo");
    expect(resultado.lista[3]).toBe("Rex - abrigo");
    expect(resultado.lista.length).toBe(4);
    expect(resultado.erro).toBeFalsy();
  });

  test("Deve rejeitar brinquedo inválido ou duplicado", () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      "LASER,INVALIDO",
      "RATO,RATO",
      "Rex,Fofo"
    );
    expect(resultado.erro).toBe("Brinquedo inválido");
    expect(resultado.lista).toBeFalsy();
  });

  test("Deve impedir que duas pessoas adotem o mesmo animal", () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      "RATO,BOLA",
      "RATO,BOLA",
      "Rex"
    );

    expect(resultado.lista[0]).toBe("Rex - abrigo");
    expect(resultado.lista.length).toBe(1);
    expect(resultado.erro).toBeFalsy();
  });

  test("Pessoa não pode adotar mais de 3 animais", () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      "RATO,LASER",
      "SKATE,LASER,RATO,BOLA,CAIXA,NOVELO",
      "Rex,Bola,Bebe,Loco"
    );

    expect(resultado.lista[0]).toBe("Bebe - pessoa 2");
    expect(resultado.lista[1]).toBe("Bola - pessoa 2");
    expect(resultado.lista[2]).toBe("Loco - abrigo");
    expect(resultado.lista[3]).toBe("Rex - pessoa 2");
    expect(resultado.lista.length).toBe(4);
    expect(resultado.erro).toBeFalsy();
  });

  test("Loco pode ser adotado fora de ordem se tiver companhia", () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      "CAIXA,NOVELO,RATO,SKATE",
      "RATO,LASER",
      "Bola,Loco"
    );

    expect(resultado.lista[0]).toBe("Bola - pessoa 1");
    expect(resultado.lista[1]).toBe("Loco - pessoa 1");
    expect(resultado.lista.length).toBe(2);
    expect(resultado.erro).toBeFalsy();
  });

  test("Gatos não dividem seus brinquedos", () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      "BOLA,RATO,LASER",
      "SKATE,LASER",
      "Mimi,Fofo"
    );

    expect(resultado.lista[0]).toBe("Fofo - abrigo");
    expect(resultado.lista[1]).toBe("Mimi - pessoa 1");
    expect(resultado.lista.length).toBe(2);
    expect(resultado.erro).toBeFalsy();
  });
});
