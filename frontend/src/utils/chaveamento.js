// Mapeamento das 16 oitavas conforme regras FIFA 2026
// 12 grupos (A-L), 1o e 2o se classificam direto, 8 melhores 3os também
const OITAVAS_MAPA = [
  { id: 0,  label: 'R1',  descA: '1A',     descB: '2C'     },
  { id: 1,  label: 'R2',  descA: '1C',     descB: '2A'     },
  { id: 2,  label: 'R3',  descA: '1B',     descB: '2D'     },
  { id: 3,  label: 'R4',  descA: '1D',     descB: '2B'     },
  { id: 4,  label: 'R5',  descA: '1E',     descB: '2G'     },
  { id: 5,  label: 'R6',  descA: '1G',     descB: '2E'     },
  { id: 6,  label: 'R7',  descA: '1F',     descB: '2H'     },
  { id: 7,  label: 'R8',  descA: '1H',     descB: '2F'     },
  { id: 8,  label: 'R9',  descA: '1I',     descB: '2K'     },
  { id: 9,  label: 'R10', descA: '1K',     descB: '2I'     },
  { id: 10, label: 'R11', descA: '1J',     descB: '2L'     },
  { id: 11, label: 'R12', descA: '1L',     descB: '2J'     },
  { id: 12, label: 'R13', descA: '3ABCD',  descB: '3EFGH'  },
  { id: 13, label: 'R14', descA: '3EFGH',  descB: '3ABCD'  },
  { id: 14, label: 'R15', descA: '3IJKL',  descB: '3ABCD'  },
  { id: 15, label: 'R16', descA: '3IJKL',  descB: '3EFGH'  },
]

/**
 * Ordena seleções (terceiros colocados) pelos critérios FIFA:
 * pts desc → sg desc → gp desc
 */
function ordenarTerceiros(terceiros) {
  return [...terceiros].sort((a, b) =>
    b.pts - a.pts || b.sg - a.sg || b.gp - a.gp
  )
}

/**
 * Constrói o bracket das oitavas de final a partir da classificação por grupo.
 *
 * @param {Object} classificacaoPorGrupo - { A: [selecoes_ordenadas], B: [...], ..., L: [...] }
 *   Cada array tem seleções com { id, nome_pt, bandeira_emoji, grupo, pts, sg, gp }
 *   ordenadas por posição (índice 0 = 1o lugar, índice 1 = 2o, etc.)
 * @returns {Array} Array de 16 jogos: { id, label, selecaoA, selecaoB, descA, descB }
 */
export function montarOitavas(classificacaoPorGrupo) {
  // Mapa de chave de descrição (ex: '1A', '2B') para seleção
  const lookup = {}

  // Registra 1os e 2os colocados
  for (const [grupo, selecoes] of Object.entries(classificacaoPorGrupo)) {
    if (!selecoes || selecoes.length === 0) continue
    if (selecoes[0]) lookup[`1${grupo}`] = selecoes[0]
    if (selecoes[1]) lookup[`2${grupo}`] = selecoes[1]
  }

  // Coleta todos os 3os colocados com seu grupo de origem
  const todosTerceiros = Object.entries(classificacaoPorGrupo)
    .filter(([, selecoes]) => selecoes && selecoes.length >= 3)
    .map(([grupo, selecoes]) => ({ ...selecoes[2], _grupo: grupo }))

  // Seleciona os 8 melhores 3os
  const melhores8 = ordenarTerceiros(todosTerceiros).slice(0, 8)

  // Separa por faixa de grupos (A-D, E-H, I-L)
  const faixaABCD = melhores8.filter(s => 'ABCD'.includes(s._grupo))
  const faixaEFGH = melhores8.filter(s => 'EFGH'.includes(s._grupo))
  const faixaIJKL = melhores8.filter(s => 'IJKL'.includes(s._grupo))

  // Ordena cada faixa para garantir o melhor em posição 0
  const terceiroABCD = ordenarTerceiros(faixaABCD)
  const terceiroEFGH = ordenarTerceiros(faixaEFGH)
  const terceiroIJKL = ordenarTerceiros(faixaIJKL)

  // Controla alocação para não reutilizar o mesmo terceiro
  const alocados = new Set()

  /**
   * Pega o próximo terceiro não-alocado de uma lista ordenada.
   * @param {Array} lista - Array de terceiros já ordenados
   */
  function alocarTerceiro(lista) {
    for (const s of lista) {
      if (!alocados.has(s.id)) {
        alocados.add(s.id)
        return s
      }
    }
    return null
  }

  // Aloca terceiros por faixa de grupo conforme slots nas oitavas:
  // R13 descA=3ABCD, R13 descB=3EFGH
  // R14 descA=3EFGH, R14 descB=3ABCD
  // R15 descA=3IJKL, R15 descB=3ABCD
  // R16 descA=3IJKL, R16 descB=3EFGH
  // 3ABCD → 3 slots (R13A, R14B, R15B), 3EFGH → 3 slots (R13B, R14A, R16B), 3IJKL → 2 slots (R15A, R16A)
  const abcd1 = alocarTerceiro(terceiroABCD)
  const abcd2 = alocarTerceiro(terceiroABCD)
  const abcd3 = alocarTerceiro(terceiroABCD)
  const efgh1 = alocarTerceiro(terceiroEFGH)
  const efgh2 = alocarTerceiro(terceiroEFGH)
  const efgh3 = alocarTerceiro(terceiroEFGH)
  const ijkl1 = alocarTerceiro(terceiroIJKL)
  const ijkl2 = alocarTerceiro(terceiroIJKL)

  // Mapeia os slots de texto para seleções (os slots de 3os seguem a ordem dos jogos)
  // R13: 3ABCD(1o de ABCD) vs 3EFGH(1o de EFGH)
  // R14: 3EFGH(2o de EFGH) vs 3ABCD(2o de ABCD)
  // R15: 3IJKL(1o de IJKL) vs 3ABCD(3o de ABCD)
  // R16: 3IJKL(2o de IJKL) vs 3EFGH(3o de EFGH)
  lookup['3ABCD_R13'] = abcd1
  lookup['3EFGH_R13'] = efgh1
  lookup['3EFGH_R14'] = efgh2
  lookup['3ABCD_R14'] = abcd2
  lookup['3IJKL_R15'] = ijkl1
  lookup['3ABCD_R15'] = abcd3
  lookup['3IJKL_R16'] = ijkl2
  lookup['3EFGH_R16'] = efgh3

  // Monta os 16 jogos
  return OITAVAS_MAPA.map((partida) => {
    // Resolve descA
    let selecaoA = null
    if (partida.descA.startsWith('3')) {
      selecaoA = lookup[`${partida.descA}_${partida.label}`] || null
    } else {
      selecaoA = lookup[partida.descA] || null
    }

    // Resolve descB
    let selecaoB = null
    if (partida.descB.startsWith('3')) {
      selecaoB = lookup[`${partida.descB}_${partida.label}`] || null
    } else {
      selecaoB = lookup[partida.descB] || null
    }

    return {
      id: partida.id,
      label: partida.label,
      descA: partida.descA,
      descB: partida.descB,
      selecaoA,
      selecaoB,
    }
  })
}

/**
 * Calcula a classificação de todos os grupos aplicando os palpites.
 *
 * @param {Array} grupos - Array de grupos da API /api/grupos (cada um com .grupo e .selecoes)
 * @param {Array} jogosGrupo - Array dos 48 jogos de fase de grupos (/api/jogos?fase=grupo)
 * @param {Object} palpites - { [jogo_id]: { gols_a, gols_b } }
 * @returns {Object} { A: [selecoes ordenadas], B: [...], ..., L: [...] }
 */
export function calcularClassificacaoPorGrupo(grupos, jogosGrupo, palpites) {
  const resultado = {}

  for (const grupoObj of grupos) {
    const letraGrupo = grupoObj.grupo
    const selecoes = grupoObj.selecoes || []

    // Inicializa stats para cada seleção do grupo
    const stats = {}
    for (const s of selecoes) {
      stats[s.id] = {
        ...s,
        j: 0, v: 0, e: 0, d: 0,
        gp: 0, gc: 0, sg: 0, pts: 0,
      }
    }

    // Filtra somente os jogos deste grupo
    const jogosDoGrupo = jogosGrupo.filter(j => j.grupo === letraGrupo)

    for (const jogo of jogosDoGrupo) {
      const palpite = palpites[jogo.id]
      if (!palpite) continue

      const ga = Number(palpite.gols_a)
      const gb = Number(palpite.gols_b)

      // Obtém ids das seleções — suporta objeto aninhado ou id direto
      const idA = jogo.selecao_a?.id ?? jogo.selecao_a_id
      const idB = jogo.selecao_b?.id ?? jogo.selecao_b_id

      if (!stats[idA] || !stats[idB]) continue

      stats[idA].j++
      stats[idB].j++
      stats[idA].gp += ga
      stats[idA].gc += gb
      stats[idB].gp += gb
      stats[idB].gc += ga
      stats[idA].sg = stats[idA].gp - stats[idA].gc
      stats[idB].sg = stats[idB].gp - stats[idB].gc

      if (ga > gb) {
        stats[idA].v++
        stats[idA].pts += 3
        stats[idB].d++
      } else if (gb > ga) {
        stats[idB].v++
        stats[idB].pts += 3
        stats[idA].d++
      } else {
        stats[idA].e++
        stats[idA].pts++
        stats[idB].e++
        stats[idB].pts++
      }
    }

    // Ordena por critérios FIFA: pts desc → sg desc → gp desc
    const classificados = Object.values(stats)
      .sort((a, b) =>
        b.pts - a.pts || b.sg - a.sg || b.gp - a.gp
      )
      .map((s, i) => ({ ...s, posicao: i + 1, grupo: letraGrupo }))

    resultado[letraGrupo] = classificados
  }

  return resultado
}
