# shoot-em-up-poo

Jogo shoot 'em up em JavaScript (p5.js) com Programação Orientada a Objetos, 1 ou 2 jogadores (cooperativo).

**Controles** (arquivo `controles.json`): Jogador 1 = setas + Z; Jogador 2 = I J K L + tecla `+`.
Na abertura: tecle 1 ou 2 (ENTER = 1 jogador). No Game Over: ENTER joga de novo, M volta ao menu.

## Funcionalidades
- Tela de abertura e tela de Game Over (pontos, tempo, recorde)
- Colisão: bala do inimigo x jogador, inimigo x jogador, bala do jogador x inimigo e power up x jogador
- Barra de vida (`BarraVida`), penalização ao ser atingido (perde vida e fica 0,9 s invulnerável piscando)
- Power up de vida (verde) e power up de tiro triplo (azul)
- Vários inimigos ao mesmo tempo (aumentam com o tempo) e inimigo especial (8 de vida, 3 tiros em leque)

## POO
- **Herança:** Nave, Bala e Hud herdam de Entidade; Jogador e Inimigo herdam de Nave; InimigoEspecial herda de Inimigo; BalaInimiga herda de Bala; BarraVida herda de Hud; PowerUp herda de Entidade; PowerUpVida e PowerUpTiroTriplo herdam de PowerUp. Cada filha tem atributo(s) novo(s).
- **Métodos estáticos:** `Colisor.verificar`, `Colisor.primeiroColidindo`, `Controles.carregar/lerJogador`, `Recursos.carregar/get`, `Inimigo.criarAleatorio`, `InimigoEspecial.criar`, `PowerUp.sortear`
- **super() / polimorfismo:** todos os construtores filhos chamam `super()`; métodos sobrescritos: `show`, `atirar`, `levarDano`, `sortearCooldown`, `criarBalas`
- **Atributos privados (#) com get/set:** Entidade, Nave, Bala, Hud, BarraVida, Jogador, Inimigo, InimigoEspecial, PowerUp, PowerUpVida, PowerUpTiroTriplo e outras

## Rodar
Abra o projeto no StackBlitz/VS Code com `npm start` (servor) ou publique na GitHub Pages (precisa de internet para carregar o p5.js).
