/**
 * (novo) Nave controlada pelo jogador. Herda de Nave.
 * Atributos novos (privados): #nomeControle, #tiroTriploAte, #invulneravelAte
 */
class Jogador extends Nave {
  #nomeControle;   // "jogador1" ou "jogador2" (chave do controles.json)
  #tiroTriploAte;  // até quando o power up de tiro triplo vale (ms)
  #invulneravelAte;// penalização: depois de levar dano fica um tempo invulnerável

  constructor(x, y, l, a, vel, energia, nomeControle) {
    super(x, y, l, a, vel, Globais.NORTE, energia);
    this.#nomeControle = nomeControle;
    this.#tiroTriploAte = 0;
    this.#invulneravelAte = 0;
    this.setCooldown(250);
    this.setImagem(Recursos.get(nomeControle));
  }

  getNomeControle() {
    return this.#nomeControle;
  }
  setNomeControle(n) {
    this.#nomeControle = n;
  }

  getTiroTriploAte() {
    return this.#tiroTriploAte;
  }
  setTiroTriploAte(ms) {
    this.#tiroTriploAte = ms;
  }

  temTiroTriplo() {
    return millis() < this.#tiroTriploAte;
  }

  ativarTiroTriplo(duracaoMs) {
    this.#tiroTriploAte = millis() + duracaoMs;
  }

  estaInvulneravel() {
    return millis() < this.#invulneravelAte;
  }

  // sobrescreve levarDano: depois do dano a nave fica 0,9s invulnerável
  levarDano(dano) {
    if (this.estaInvulneravel()) return;
    super.levarDano(dano);
    this.#invulneravelAte = millis() + 900;
  }

  // sobrescreve atirar: com o power up, sai um tiro reto e dois em diagonal
  atirar() {
    const balas = super.atirar();
    if (balas.length > 0 && this.temTiroTriplo()) {
      const b = balas[0];
      balas.push(new Bala(b.getPosX(), b.getPosY(), b.getLargura(), b.getAltura(), b.getVelocidade(), b.getDano(), -1.5));
      balas.push(new Bala(b.getPosX(), b.getPosY(), b.getLargura(), b.getAltura(), b.getVelocidade(), b.getDano(), 1.5));
    }
    return balas;
  }

  // sobrescreve show: pisca quando invulnerável e mostra um anel com tiro triplo
  show() {
    if (this.estaInvulneravel() && floor(millis() / 100) % 2 === 0) return;
    super.show();
    if (this.temTiroTriplo()) {
      noFill();
      stroke("#4dd2ff");
      rect(this.getPosX() - 2, this.getPosY() - 2, this.getLargura() + 4, this.getAltura() + 4);
      noStroke();
    }
  }
}
