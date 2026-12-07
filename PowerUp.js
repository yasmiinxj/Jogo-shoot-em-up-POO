/**
 * (novo) Item coletável que cai do alto da tela. Herda de Entidade.
 * Atributos novos (privados): #velocidade, #cor
 */
class PowerUp extends Entidade {
  #velocidade;
  #cor;

  constructor(x, y, cor) {
    super(x, y, 26, 26);
    this.#velocidade = 1.6;
    this.#cor = cor;
  }

  // MÉTODO ESTÁTICO: sorteia o tipo de power up (x, y = centro de onde ele vai surgir)
  static sortear(x, y) {
    if (random() < 0.55) {
      return new PowerUpVida(x - 13, y - 13);
    }
    return new PowerUpTiroTriplo(x - 13, y - 13);
  }

  getVelocidade() {
    return this.#velocidade;
  }
  setVelocidade(v) {
    this.#velocidade = v;
  }
  getCor() {
    return this.#cor;
  }
  setCor(c) {
    this.#cor = c;
  }

  atualizar() {
    this.setPosY(this.getPosY() + this.#velocidade);
  }

  foraDaTela() {
    return this.getPosY() > height;
  }

  // cada filho define o seu efeito e o seu símbolo
  aplicar(jogador) {}
  getSimbolo() {
    return "";
  }

  show() {
    fill(this.#cor);
    circle(this.getCentroX(), this.getCentroY(), this.getLargura());
    fill("white");
    textAlign(CENTER, CENTER);
    textSize(14);
    text(this.getSimbolo(), this.getCentroX(), this.getCentroY());
  }
}
