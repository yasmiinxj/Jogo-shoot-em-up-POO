/**
 * (novo) Inimigo controlado pelo computador. Herda de Nave.
 * Atributos novos (privados): #pontos, #direcaoX
 */
class Inimigo extends Nave {
  #pontos;
  #direcaoX;

  constructor(x, y, l, a, vel, energia, pontos = 10) {
    super(x, y, l, a, vel, Globais.SUL, energia); // super(): construtor de Nave
    this.#pontos = pontos;
    this.#direcaoX = random() < 0.5 ? -1 : 1;
    this.setImagem(Recursos.get("inimigo"));
    this.setCooldown(this.sortearCooldown());
    this.setUltimoTiro(millis());
  }

  // MÉTODO ESTÁTICO: fábrica de inimigos comuns
  static criarAleatorio() {
    const l = 40;
    return new Inimigo(random(0, width - l), -l, l, l, random(1, 2.2), 1, 10);
  }

  getPontos() {
    return this.#pontos;
  }
  setPontos(p) {
    this.#pontos = p;
  }
  getDirecaoX() {
    return this.#direcaoX;
  }
  setDirecaoX(d) {
    this.#direcaoX = d;
  }

  // tempo (ms) até o próximo tiro
  sortearCooldown() {
    return random(1200, 2600);
  }

  // balas que saem em cada tiro
  criarBalas() {
    return [new BalaInimiga(this.getCentroX() - 7, this.getPosY() + this.getAltura(), 0, 10, "comum")];
  }

  // sobrescreve atirar de Nave: usa o cooldown da Nave, mas cria BalaInimiga
  atirar() {
    const agora = millis();
    if (agora - this.getUltimoTiro() < this.getCooldown()) {
      return [];
    }
    this.setUltimoTiro(agora);
    this.setCooldown(this.sortearCooldown());
    return this.criarBalas();
  }

  // movimento autônomo: desce em zigue-zague
  atualizar() {
    this.setPosY(this.getPosY() + this.getVelocidade());
    this.setPosX(this.getPosX() + this.#direcaoX * 1.2);
    if (this.getPosX() < 0 || this.getPosX() > width - this.getLargura()) {
      this.#direcaoX = -this.#direcaoX;
      this.setPosX(constrain(this.getPosX(), 0, width - this.getLargura()));
    }
    if (this.getPosY() > height) {
      this.reposicionar();
    }
  }

  // volta para o topo da tela em um x aleatório
  reposicionar() {
    this.setPosY(-this.getAltura());
    this.setPosX(random(0, width - this.getLargura()));
  }

  // sobrescreve show: além do corpo, mostra uma mini barra de energia se tiver mais de 1 de vida
  show() {
    super.show();
    if (this.getEnergiaMax() > 1) {
      fill(80);
      rect(this.getPosX(), this.getPosY() - 8, this.getLargura(), 4);
      fill("#ef4444");
      rect(this.getPosX(), this.getPosY() - 8, this.getLargura() * (this.getEnergia() / this.getEnergiaMax()), 4);
    }
  }
}
