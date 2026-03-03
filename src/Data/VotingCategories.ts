

export function getVotingCategoriesData() {

  // Remember ID:0 = 'Null' > reserved vote id!

  return {
    lanches: {
      digits: 2,
      candidates: [
        {Id: 17, Nome: "Eloá", Partido: "Partido do Protagonismo Estudantil", pictureUrl: "burguer.png"},
        {Id: 67, Nome: "Miguel", Partido: "Racionalistas", pictureUrl: "pizza.png"},
        
      ]
    },
    
    // automoveis: { //Basta descomentar isso para funcionar!
    //   digits: 4,
    //   candidates: [
    //     {Id: 1111, Nome: "Carro", Partido: "Combustão"},
    //     {Id: 2222, Nome: "Bicicleta", Partido: "Ambiente"},
    //     {Id: 3333, Nome: "Aviao", Partido: "Nuvem"}
    //   ]
    // }
  }
}