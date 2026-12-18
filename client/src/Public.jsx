import { Suspense, lazy } from "react";
import * as React from 'react'
import *as jsxRuntime from 'react/jsx-runtime';
import * as Router from 'react-router-dom'
import {transform} from 'sucrase';
import * as api from './api';
import * as strings from './strings'
import * as ui from './ui';

const PUBLICLINK = `https://gist.githubusercontent.com/PraveenCM06/2cfcfe76638700ff02d33e7a5089c5bf/raw?t=${Date.now()}`;
const MODULES = {react:React, 'react/jsx-runtime':jsxRuntime, 'react-router-dom':Router, './api': api, './strings': strings, './ui': ui}

const get = fetch(PUBLICLINK).then((r)=>r.text()).then((source)=>{
    const {code} = transform(source, {transforms: ['jsx', 'imports'], jsxRuntime: 'automatic', production:true})
    const exports ={};
    new Function('require', 'exports', code)((name)=> MODULES[name], exports)
    return exports
})

const page = name =>{
    const Page = lazy(()=>get.then((m)=>({default: m[name]})))
    return ()=> <Suspense><Page/></Suspense>
};

export const Landing = page('Landing');
export const FarmerLogin = page('FarmerLogin');