import * as React from 'react';
import * as jsxRuntime from 'react/jsx-runtime';
import * as Router from 'react-router-dom';
import { transform } from 'sucrase';

export async function loadGist(url, modules) {
  const source = await (await fetch(url)).text();
  const { code } = transform(source, { transforms: ['jsx', 'imports'], jsxRuntime: 'automatic', production: true });
  const exports = {};
  const all = { react: React, 'react/jsx-runtime': jsxRuntime, 'react-router-dom': Router, ...modules };
  new Function('require', 'exports', code)((name) => all[name], exports);
  return exports;
}

const data = await loadGist('https://gist.githubusercontent.com/PraveenCM06/39a602f4b1ae5044ba4f204a9233d128/raw', {});
export const { DAY, MAX_FARMS, COORDS, VARIETIES, newId, round1, startOfDay, dayIso, amountFor, randomParchi, seasonOf, applyEstimates, seedDemo } = data;