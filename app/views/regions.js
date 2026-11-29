// #/regions — all 47 prefectures with 2025 census figures: a top-10 chart, sortable columns, a search box and a region filter.
// Figures: Statistics Bureau, 2025 Census, Basic Complete Tabulation (published 2026-09-29), population and households at 2025-10-01.

import { prefectures, regionNames } from '../prefectures.js';
import { tableHtml, mountTable } from '../sortable-table.js';
import { hBars } from '../charts.js';
import { pageHead, figure } from '../ui.js';

const int = (v) => v.toLocaleString('en-US');
const signed = (v) => `${v > 0 ? '+' : v < 0 ? '−' : ''}${Math.abs(v).toFixed(1)}%`;

const columns = [
  { key: 'rank', label: 'Rank', num: true },
  { key: 'name', label: 'Prefecture' },
  { key: 'kanji', label: 'Japanese', lang: 'ja' },
  { key: 'capital', label: 'Capital' },
  { key: 'region', label: 'Region' },
  { key: 'pop', label: 'Population 2025', num: true, fmt: int },
  { key: 'households', label: 'Households 2025', num: true, fmt: int },
  { key: 'change', label: 'Change 2020→2025', num: true, fmt: signed },
];

const top10 = [...prefectures].sort((a, b) => a.rank - b.rank).slice(0, 10).map((p) => ({ label: p.name, value: p.pop }));

export const regions = {
  title: 'Regions',
  render() {
    const opts = regionNames.map((r) => `<option>${r}</option>`).join('');
    const chart = figure('chart-top10', 'The 10 most populous prefectures, 2025 census (people)',
      hBars(top10, { max: top10[0].value, unit: 'people, 2025-10-01', name: 'Top 10 prefectures by population, 2025 census', fmt: int, rowH: 22, R: 110 }),
      'Unit: people. Year: 2025 (1 October). Source: Statistics Bureau, 2025 Census.').replace('class="chart"', 'class="chart compact"');
    return `${pageHead('Section 5', 'Regions', 'All 47 prefectures with their 2025 census population, households and change since 2020. Search by name, capital or region; click a column heading to sort.')}
<div class="regions-top">${chart}
<div class="controls"><label>Search <input id="pref-search" type="search" aria-label="Search prefectures by name, capital or region" placeholder="e.g. Kyoto, Nagoya, Kanto" autocomplete="off"></label>
<label>Region <select id="pref-region" aria-label="Filter prefectures by region"><option value="">All regions</option>${opts}</select></label>
<span id="pref-count" class="count" aria-live="polite"></span></div></div>
${tableHtml('pref-table', columns, prefectures, 'The 47 prefectures of Japan: Statistics Bureau, 2025 Census (population and households at 2025-10-01)')}
<p id="pref-empty" class="empty" hidden>No prefecture matches this search.</p>
<p class="small">Source for every figure on this page: Statistics Bureau, 2025 Census, Basic Complete Tabulation, published 2026-09-29; population and households at 1 October 2025. Change 2020→2025 compares with the 2020 population re-tabulated to 2025 boundaries. Rank is by 2025 population. Prefecture names, capitals and regional groupings are standard reference facts.</p>`;
  },
  mount(root) {
    const region = root.querySelector('#pref-region');
    const draw = mountTable(root, 'pref-table', columns, prefectures, {
      filterInput: root.querySelector('#pref-search'),
      countEl: root.querySelector('#pref-count'),
      emptyEl: root.querySelector('#pref-empty'),
      extraFilter: (r) => !region.value || r.region === region.value,
    });
    region.addEventListener('change', draw);
  },
};
