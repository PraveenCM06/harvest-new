import * as React from 'react'
import * as jsxRuntime from 'react/jsx-runtime';
import * as Router from 'react-router-dom'
import {transform} from 'sucrase';
import * as api from './api'
import * as strings from './strings';

export async function loadStuff(url, modules){
    const source = await (await fetch(url)).text();
    const {code} = transform(source, {transforms: ['jsx', 'imports'], jsxRuntime:'automatic', production:true});
    const exports = {};
    const all ={react:React, 'react/jsx-runtime':jsxRuntime, 'react-router-dom': Router, ...modules};
    new Function('require', 'exports', code)((name) => all[name], exports);
  return exports;
}


const ui = await loadStuff('https://gist.githubusercontent.com/PraveenCM06/d0f7f8dd9ef51dc4f6e381ddda8ef4d8/raw', { './api': api, './strings': strings });
export const { Providers, useAuth, useT, HOME, useAsync, useLoad, Alert, Badge, Field, Kv, CapacityBar, fmtDate, fmtDay, fmtRs, fmtT, todayIso } = ui;