/**
 * (novo) Power up azul que dá tiro triplo por um tempo. Atributo novo (privado): #duracao (ms)
 */
class PowerUpTiroTriplo extends PowerUp {
  #duracao;

  constructor(x, y) {
    super(x, y, "#06b6d4");
    this.#duracao = 8000;
  }

  getDuracao() {
    return this.#duracao;
  }
  setDuracao(d) {
    this.#duracao = d;
  }

  aplicar(jogador) {
    jogador.ativarTiroTriplo(this.#duracao);
  }

  getSimbolo() {
    return "3x";
  }
}
