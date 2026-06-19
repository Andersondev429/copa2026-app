export function calcularClassificacao(selecoes, palpites, jogos) {
  const stats = {}
  for (const s of selecoes) {
    stats[s.id] = { ...s, j: 0, v: 0, e: 0, d: 0, gp: 0, gc: 0, sg: 0, pts: 0 }
  }
  const palpiteMap = {}
  for (const p of palpites) {
    palpiteMap[p.jogo_id] = p
  }
  for (const jogo of jogos) {
    const palpite = palpiteMap[jogo.id]
    if (!palpite) continue
    const ga = palpite.gols_a, gb = palpite.gols_b
    const idA = jogo.selecao_a_id, idB = jogo.selecao_b_id
    if (!stats[idA] || !stats[idB]) continue
    stats[idA].j++; stats[idB].j++
    stats[idA].gp += ga; stats[idA].gc += gb
    stats[idB].gp += gb; stats[idB].gc += ga
    stats[idA].sg = stats[idA].gp - stats[idA].gc
    stats[idB].sg = stats[idB].gp - stats[idB].gc
    if (ga > gb) {
      stats[idA].v++; stats[idA].pts += 3; stats[idB].d++
    } else if (gb > ga) {
      stats[idB].v++; stats[idB].pts += 3; stats[idA].d++
    } else {
      stats[idA].e++; stats[idA].pts++; stats[idB].e++; stats[idB].pts++
    }
  }
  return Object.values(stats).sort((a, b) =>
    b.pts - a.pts || b.sg - a.sg || b.gp - a.gp
  ).map((s, i) => ({ ...s, posicao: i + 1 }))
}
