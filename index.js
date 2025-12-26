  class herói {
    constructor(nome, idade, tipo) {
      this.nome = nome;
      this.idade = idade;
      this.tipo = tipo;
    }

    atacar() {
      let ataque;
      switch (this.tipo) {
        case "mago":
          ataque = "magia";
          break;
        case "guerreiro":
          ataque = "espada";
          break;
        case "monge":
          ataque = "artes marciais";
          break;
        case "ninja":
          ataque = "shuriken";
          break;
        default:
          ataque = "ataque desconhecido";
      }
      console.log(`o ${this.tipo} atacou usando ${ataque}`);
    }
  }
  let heroi1 = new herói("Xablau", 2019, "mago");
  let heroi2 = new herói("Conan", 30, "guerreiro");
  let heroi3 = new herói("Cansei", 35, "monge");
  let heroi4 = new herói("Naruto", 17, "ninja");

  let herois = [heroi1, heroi2, heroi3, heroi4];

  for (let i = 0; i < herois.length; i++) {
  herois[i].atacar();
}


