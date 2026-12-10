// Tema do calendário em cada mês (chave = mês 0 a 11): animação, cor e datas comemorativas.
// cena: 'brilhos' | 'confete' | 'coracoes' | 'halloween' | 'natal' (ver components/effects/SeasonScene.jsx)
// cores: cores da animação. fechado: dias do mês sem atendimento (feriados que ela não abre).
// Datas móveis (Carnaval, Dia das Mães, Dia dos Pais) estão com os dias de 2027: revisar a cada ano.

const CEU = {
  ameixa: 'radial-gradient(circle at 70% 20%, #3b2c40 0, #241b27 55%, #1a141c 100%)',
  lavanda: 'radial-gradient(circle at 30% 10%, #4a3b52 0, #2b2131 60%, #1a141c 100%)',
  vinho: 'radial-gradient(circle at 60% 20%, #4a2332 0, #2a1a22 60%, #1a141c 100%)',
}

export const TEMAS = {
  0: { cena: 'brilhos', cor: '#e8cf9a', ceu: CEU.ameixa, destaque: { nome: 'Ano Novo', dia: 1 }, datas: { 1: 'Confraternização Universal' }, fechado: [1] },
  1: { cena: 'confete', cores: ['#e8cf9a', '#A99AAF', '#DED4D0', '#d97aa6', '#7fc8c2'], cor: '#d97aa6', ceu: CEU.lavanda, destaque: { nome: 'Carnaval', dia: 9 }, datas: { 8: 'Carnaval', 9: 'Carnaval' }, fechado: [] },
  2: { cena: 'coracoes', cores: ['#A99AAF', '#DED4D0', '#e8cf9a'], cor: '#c4b6c9', ceu: CEU.lavanda, destaque: { nome: 'Dia da Mulher', dia: 8 }, datas: { 8: 'Dia Internacional da Mulher' }, fechado: [] },
  3: { cena: 'brilhos', cor: '#DED4D0', ceu: CEU.ameixa, destaque: { nome: 'Tiradentes', dia: 21 }, datas: { 21: 'Tiradentes' }, fechado: [21] },
  4: { cena: 'coracoes', cores: ['#DED4D0', '#A99AAF', '#e8cf9a'], cor: '#e2b8c8', ceu: CEU.lavanda, destaque: { nome: 'Dia das Mães', dia: 9 }, datas: { 1: 'Dia do Trabalho', 9: 'Dia das Mães' }, fechado: [1] },
  5: { cena: 'coracoes', cores: ['#d9576f', '#e8cf9a', '#DED4D0'], cor: '#e07a8f', ceu: CEU.vinho, destaque: { nome: 'Dia dos Namorados', dia: 12 }, datas: { 12: 'Dia dos Namorados' }, fechado: [] },
  6: { cena: 'brilhos', cor: '#e8cf9a', ceu: CEU.ameixa, destaque: null, datas: {}, fechado: [] },
  7: { cena: 'coracoes', cores: ['#A99AAF', '#e8cf9a'], cor: '#c4b6c9', ceu: CEU.lavanda, destaque: { nome: 'Dia dos Pais', dia: 8 }, datas: { 8: 'Dia dos Pais' }, fechado: [] },
  8: { cena: 'confete', cores: ['#DED4D0', '#A99AAF', '#e8cf9a', '#b9d3a8'], cor: '#b9d3a8', ceu: CEU.lavanda, destaque: { nome: 'Primavera', dia: 22 }, datas: { 7: 'Independência', 22: 'Início da primavera' }, fechado: [7] },
  9: { cena: 'halloween', cor: '#ff8a3d', ceu: 'radial-gradient(circle at 75% 35%, #3a1d0c 0, #1c1214 55%, #1a141c 100%)', destaque: { nome: 'Halloween', dia: 31 }, datas: { 12: 'Dia das Crianças', 31: 'Halloween' }, fechado: [12] },
  10: { cena: 'confete', cores: ['#fff0d4', '#e3b57c', '#b07a3f', '#f2c46d'], cor: '#f2c46d', ceu: CEU.ameixa, destaque: { nome: 'Black Friday', dia: 27 }, datas: { 2: 'Finados', 15: 'Proclamação da República', 20: 'Consciência Negra', 27: 'Black Friday' }, fechado: [2, 15] },
  11: { cena: 'natal', cor: '#ff5a5a', ceu: 'radial-gradient(circle at 50% 0, #2a2340 0, #1c1726 55%, #1a141c 100%)', destaque: { nome: 'Natal', dia: 25 }, datas: { 24: 'Véspera de Natal', 25: 'Natal', 31: 'Réveillon' }, fechado: [25] },
}

export const TEMA_PADRAO = { cena: 'brilhos', cor: '#e3b57c', ceu: CEU.ameixa, destaque: null, datas: {}, fechado: [] }

export const temaDoMes = (mes) => TEMAS[mes] ?? TEMA_PADRAO
