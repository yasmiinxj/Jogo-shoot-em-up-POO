/**
 * (novo) Carrega e guarda as imagens do jogo. Só tem membros ESTÁTICOS.
 * Se uma imagem não carregar, o jogo desenha retângulos no lugar.
 */
class Recursos {
  static imagens = {};
  static pronto = false;

  static async carregar() {
    const arquivos = {
      jogador1: "airplane_02_64x64_000.png",
      jogador2: "airplane_04_64x64_000.png",
      inimigo: "enemy03_48x48.png",
      balaInimiga: "enemy_bullet04-2.png",
    };
    for (const nome in arquivos) {
      try {
        Recursos.imagens[nome] = await loadImage(arquivos[nome]);
      } catch (e) {
        console.warn("Não foi possível carregar " + arquivos[nome]);
        Recursos.imagens[nome] = null;
      }
    }
    Recursos.pronto = true;
  }

  static get(nome) {
    return Recursos.imagens[nome] || null;
  }
}
