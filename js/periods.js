/* 顕生代の紀の一覧。古い順。
 * start / end は「何百万年前(Ma)」。ICS国際年代層序表 v2024/12 の値で、2026/06版でも同じ値を確認した。
 * ただしシルル紀の始まり(443.1)は表の数字とその紀の対応を目で確かめきれていない(要確認)。
 * color は国際年代層序表で各紀に使われている色。
 * chapter は js/chapters/ にある章の id。まだない紀は null にしておく。 */
'use strict';
IKIMONO.periods = [
  { id: 'cambrian',      name: 'カンブリア紀', start: 538.8,   end: 486.85,  color: '#7FA056', chapter: null },
  { id: 'ordovician',    name: 'オルドビス紀', start: 486.85,  end: 443.1,   color: '#009270', chapter: null },
  { id: 'silurian',      name: 'シルル紀',     start: 443.1,   end: 419.62,  color: '#B3E1B6', chapter: null },
  { id: 'devonian',      name: 'デボン紀',     start: 419.62,  end: 358.86,  color: '#CB8C37', chapter: 'devonian' },
  { id: 'carboniferous', name: '石炭紀',       start: 358.86,  end: 298.9,   color: '#67A599', chapter: null },
  { id: 'permian',       name: 'ペルム紀',     start: 298.9,   end: 251.902, color: '#F04028', chapter: null },
  { id: 'triassic',      name: '三畳紀',       start: 251.902, end: 201.4,   color: '#812B92', chapter: null },
  { id: 'jurassic',      name: 'ジュラ紀',     start: 201.4,   end: 143.1,   color: '#34B2C9', chapter: null },
  { id: 'cretaceous',    name: '白亜紀',       start: 143.1,   end: 66.0,    color: '#7FC64E', chapter: null },
  { id: 'paleogene',     name: '古第三紀',     start: 66.0,    end: 23.04,   color: '#FD9A52', chapter: null },
  { id: 'neogene',       name: '新第三紀',     start: 23.04,   end: 2.58,    color: '#FFE619', chapter: null },
  { id: 'quaternary',    name: '第四紀',       start: 2.58,    end: 0,       color: '#F9F97F', chapter: null }
];
