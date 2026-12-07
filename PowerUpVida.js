/**
 * (novo) Power up verde que recupera vida. Atributo novo (privado): #cura
 */
class PowerUpVida extends PowerUp {
  #cura;

  constructor(x, y) {
    super(x, y, "#22c55e");
    this.#cura = 30;
  }

  getCura() {
    return this.#cura;
  }
  setCura(c) {
    this.#cura = c;
  }

  aplicar(jogador) {
    jogador.curar(this.#cura);
  }

  getSimbolo() {
    return "+";
  }
}
