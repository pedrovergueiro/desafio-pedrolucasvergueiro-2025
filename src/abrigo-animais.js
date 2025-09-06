class AbrigoAnimais {
  encontraPessoas(pessoa1, pessoa2, animais) {
    const brinquedosValidos = [
      'RATO', 'BOLA', 'LASER', 'CAIXA', 'NOVELO', 'SKATE'
    ];

    const animaisValidos = {
      'Rex': { especie: 'cão', brinquedos: ['RATO', 'BOLA'] },
      'Mimi': { especie: 'gato', brinquedos: ['BOLA', 'LASER'] },
      'Fofo': { especie: 'gato', brinquedos: ['BOLA', 'RATO', 'LASER'] },
      'Zero': { especie: 'gato', brinquedos: ['RATO', 'BOLA'] },
      'Bola': { especie: 'cão', brinquedos: ['CAIXA', 'NOVELO'] },
      'Bebe': { especie: 'cão', brinquedos: ['LASER', 'RATO', 'BOLA'] },
      'Loco': { especie: 'jabuti', brinquedos: ['SKATE', 'RATO'] }
    };

    const listaAnimais = animais.split(',').map(a => a.trim());
    const brinquedosPessoa1 = pessoa1.split(',').map(b => b.trim());
    const brinquedosPessoa2 = pessoa2.split(',').map(b => b.trim());

    for (const animal of listaAnimais) {
      if (!animaisValidos[animal]) {
        return { erro: 'Animal inválido' };
      }
    }

    const todosBrinquedos = [...brinquedosPessoa1, ...brinquedosPessoa2];
    for (const brinq of todosBrinquedos) {
      if (!brinquedosValidos.includes(brinq)) {
        return { erro: 'Brinquedo inválido' };
      }
    }

    const brinquedosSet1 = new Set(brinquedosPessoa1);
    const brinquedosSet2 = new Set(brinquedosPessoa2);
    if (brinquedosSet1.size !== brinquedosPessoa1.length || brinquedosSet2.size !== brinquedosPessoa2.length) {
      return { erro: 'Brinquedo inválido' };
    }

    function podeLevarBrinquedos(pessoaBrinquedos, brinquedosFavoritos) {
      let i = 0;
      for (const item of pessoaBrinquedos) {
        if (i < brinquedosFavoritos.length && item === brinquedosFavoritos[i]) {
          i++;
        }
      }
      return i === brinquedosFavoritos.length;
    }

    const resultado = [];

    for (const animal of listaAnimais) {
      const dados = animaisValidos[animal];
      const brinquedos = dados.brinquedos;

      const pessoa1Pode = podeLevarBrinquedos(brinquedosPessoa1, brinquedos);
      const pessoa2Pode = podeLevarBrinquedos(brinquedosPessoa2, brinquedos);

      if (pessoa1Pode && pessoa2Pode) {
        resultado.push(`${animal} - abrigo`);
      } else if (pessoa1Pode) {
        resultado.push(`${animal} - pessoa 1`);
      } else if (pessoa2Pode) {
        resultado.push(`${animal} - pessoa 2`);
      } else {
        resultado.push(`${animal} - abrigo`);
      }
    }

    resultado.sort();

    return { lista: resultado };
  }
}

export { AbrigoAnimais as AbrigoAnimais };