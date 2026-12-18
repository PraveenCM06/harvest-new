import * as React from 'react';
import * as jsxRuntime from 'react/jsx-runtime';
import * as Router from 'react-router-dom';
import { transform } from 'sucrase';
import * as data from './data';

export async function loadGist(url, modules) {
  const source = await (await fetch(url)).text();
  const { code } = transform(source, { transforms: ['jsx', 'imports'], jsxRuntime: 'automatic', production: true });
  const exports = {};
  const all = { react: React, 'react/jsx-runtime': jsxRuntime, 'react-router-dom': Router, ...modules };
  new Function('require', 'exports', code)((name) => all[name], exports);
  return exports;
}
export const { api, tokenStore } = await loadGist('https://gist.githubusercontent.com/PraveenCM06/f092816f081485bdcf3dae00434c339d/raw', { './data': data });
