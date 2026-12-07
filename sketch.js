// ===== Código principal =====
let estado = "abertura"; // "abertura" | "jogando" | "gameover"
let totalJogadores = 1;
let jogadores = [], inimigos = [], municao = [], municaoInimigos = [], powerups = [], barras = [];
let estrelas = [];
let pontos = 0, mortes = 0, tempo = 0, recorde = 0;
let inicioJogo = 0, ultimoSpawn = 0;

async function setup() {
  createCanvas(480, 640);
  noStroke();

  const dadosControles = await loadJSON('controles.json');
  Controles.carregar(dadosControles);
  await Recursos.carregar();

  for (let i = 0; i < 60; i++) {
    estrelas.push({ x: random(width), y: random(height), v: random(0.5, 2.5) });
  }
}

function draw() {
  desenharFundo();
  if (!Recursos.pronto) return;

  if (estado === "abertura") {
    telaAbertura();
  } else if (estado === "jogando") {
    jogar();
  } else {
    telaGameOver();
  }
}

function iniciarJogo(qtd) {
  totalJogadores = qtd;
  jogadores = [];
  barras = [];
  inimigos = [];
  municao = [];
  municaoInimigos = [];
  powerups = [];
  pontos = 0;
  mortes = 0;
  inicioJogo = millis();
  ultimoSpawn = millis();

  const xs = qtd === 1 ? [width / 2 - 25] : [width / 2 - 110, width / 2 + 60];
  for (let i = 0; i < qtd; i++) {
    jogadores.push(new Jogador(xs[i], height - 90, 50, 50, 4, 100, "jogador" + (i + 1)));
  }
  barras.push(new BarraVida(10, 10, 150, 18, "J1"));
  if (qtd === 2) barras.push(new BarraVida(width - 160, 10, 150, 18, "J2"));

  estado = "jogando";
}

// ---------- Fundo ----------
function desenharFundo() {
  background(10, 10, 30);
  fill(255, 255, 255, 150);
  for (const e of estrelas) {
    e.y += e.v;
    if (e.y > height) {
      e.y = 0;
      e.x = random(width);
    }
    rect(e.x, e.y, 2, 2);
  }
}

// ---------- Telas ----------
function telaAbertura() {
  textAlign(CENTER, CENTER);
  fill("#a5b4fc");
  textSize(44);
  text("SHOOT 'EM UP", width / 2, 110);
  fill("white");
  textSize(15);
  text("Programação Orientada a Objetos em JavaScript", width / 2, 155);

  textSize(14);
  text("Jogador 1:  setas movem  |  Z atira", width / 2, 230);
  text("Jogador 2:  I J K L movem  |  + atira", width / 2, 255);

  fill("#22c55e");
  text("Círculo verde (+): recupera vida", width / 2, 310);
  fill("#06b6d4");
  text("Círculo azul (3x): tiro triplo por 8 segundos", width / 2, 335);
  fill("#d28bff");
  text("Nave roxa grande: inimigo especial (aguenta mais tiros)", width / 2, 360);

  fill("#fde047");
  textSize(20);
  if (floor(millis() / 500) % 2 === 0) {
    text("Tecle 1 (um jogador) ou 2 (dois jogadores)", width / 2, 450);
  }
  fill(180);
  textSize(12);
  text("ENTER também inicia com 1 jogador", width / 2, 480);
}

function telaGameOver() {
  fill(0, 0, 0, 170);
  rect(0, 0, width, height);
  textAlign(CENTER, CENTER);
  fill("#ef4444");
  textSize(52);
  text("GAME OVER", width / 2, 180);
  fill("white");
  textSize(20);
  text("Pontos: " + pontos, width / 2, 260);
  text("Inimigos derrotados: " + mortes, width / 2, 292);
  text("Tempo: " + tempo + "s", width / 2, 324);
  text("Recorde: " + recorde, width / 2, 356);
  fill("#fde047");
  textSize(18);
  text("ENTER: jogar de novo   |   M: menu", width / 2, 430);
}

// ---------- Jogo ----------
function jogar() {
  tempo = int((millis() - inicioJogo) / 1000);

  atualizarJogadores();
  gerarInimigos();
  atualizarInimigos();
  atualizarMunicao();
  atualizarPowerUps();
  executaColisao();
  desenharHud();

  if (jogadores.every((j) => !j.estaViva())) {
    recorde = max(recorde, pontos);
    estado = "gameover";
  }
}

function atualizarJogadores() {
  for (const j of jogadores) {
    if (!j.estaViva()) continue;
    const cmd = Controles.lerJogador(j.getNomeControle());
    j.mover(cmd);
    if (cmd.tiro) {
      municao.push(...j.atirar());
    }
    j.show();
  }
}

function gerarInimigos() {
  // quanto mais tempo passa, mais inimigos ao mesmo tempo (máximo 7)
  const alvo = min(3 + floor(tempo / 20), 7);
  if (inimigos.length < alvo && millis() - ultimoSpawn > 1200) {
    inimigos.push(Inimigo.criarAleatorio());
    ultimoSpawn = millis();
  }
}

function atualizarInimigos() {
  for (const e of inimigos) {
    e.atualizar();
    e.show();
    if (e.getPosY() > 0) {
      municaoInimigos.push(...e.atirar());
    }
  }
}

function atualizarMunicao() {
  for (let i = municao.length - 1; i >= 0; i--) {
    municao[i].automover(Globais.NORTE.sentido, Globais.NORTE.eixo);
    municao[i].show();
    if (municao[i].foraDaTela()) {
      municao.splice(i, 1);
    }
  }
  for (let i = municaoInimigos.length - 1; i >= 0; i--) {
    municaoInimigos[i].automover(Globais.SUL.sentido, Globais.SUL.eixo);
    municaoInimigos[i].show();
    if (municaoInimigos[i].foraDaTela()) {
      municaoInimigos.splice(i, 1);
    }
  }
}

function atualizarPowerUps() {
  for (let i = powerups.length - 1; i >= 0; i--) {
    powerups[i].atualizar();
    powerups[i].show();
    if (powerups[i].foraDaTela()) {
      powerups.splice(i, 1);
    }
  }
}

function executaColisao() {
  const vivos = jogadores.filter((j) => j.estaViva());

  // 1) bala do jogador x inimigos
  for (let i = municao.length - 1; i >= 0; i--) {
    const j = Colisor.primeiroColidindo(municao[i], inimigos);
    if (j >= 0) {
      const inimigo = inimigos[j];
      inimigo.levarDano(municao[i].getDano());
      municao.splice(i, 1);
      if (!inimigo.estaViva()) {
        pontos += inimigo.getPontos();
        mortes++;
        if (random() < 0.3) {
          powerups.push(PowerUp.sortear(inimigo.getCentroX(), inimigo.getCentroY()));
        }
        inimigos.splice(j, 1);
        // a cada 5 inimigos derrotados aparece um inimigo especial
        if (mortes % 5 === 0) {
          inimigos.push(InimigoEspecial.criar());
        }
      }
    }
  }

  // 2) bala do inimigo x jogadores (penalização: perde vida)
  for (let i = municaoInimigos.length - 1; i >= 0; i--) {
    for (const jogador of vivos) {
      if (Colisor.verificar(municaoInimigos[i], jogador)) {
        jogador.levarDano(municaoInimigos[i].getDano());
        municaoInimigos.splice(i, 1);
        break;
      }
    }
  }

  // 3) inimigo x jogadores (penalização maior; o inimigo volta para o topo)
  for (const jogador of vivos) {
    for (const inimigo of inimigos) {
      if (Colisor.verificar(jogador, inimigo) && !jogador.estaInvulneravel()) {
        jogador.levarDano(25);
        inimigo.reposicionar();
      }
    }
  }

  // 4) power ups x jogadores
  for (let i = powerups.length - 1; i >= 0; i--) {
    for (const jogador of vivos) {
      if (Colisor.verificar(powerups[i], jogador)) {
        powerups[i].aplicar(jogador);
        powerups.splice(i, 1);
        break;
      }
    }
  }
}

function desenharHud() {
  for (let i = 0; i < jogadores.length; i++) {
    barras[i].atualizar(jogadores[i].getEnergia(), jogadores[i].getEnergiaMax());
    barras[i].show();
    if (jogadores[i].temTiroTriplo()) {
      fill("#4dd2ff");
      textAlign(i === 0 ? LEFT : RIGHT, CENTER);
      textSize(12);
      const x = i === 0 ? 10 : width - 10;
      text("TIRO TRIPLO " + ceil((jogadores[i].getTiroTriploAte() - millis()) / 1000) + "s", x, 40);
    }
  }
  fill("white");
  textAlign(CENTER, CENTER);
  textSize(14);
  text("Pontos: " + pontos, width / 2, 14);
  text("Tempo: " + tempo + "s", width / 2, 32);
}

// ---------- Teclado ----------
function keyPressed() {
  if (estado === "abertura") {
    if (key === "1" || key === "Enter") iniciarJogo(1);
    else if (key === "2") iniciarJogo(2);
  } else if (estado === "gameover") {
    if (key === "Enter") iniciarJogo(totalJogadores);
    else if (key === "m" || key === "M") estado = "abertura";
  }
  // evita que as setas e o Enter rolem a página
  if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Enter"].includes(key)) {
    return false;
  }
}
