export const FARM_YIELD_FACTOR = 0.85;
const HA_PER_ACRE = 2.471;

const MATURITY = {
    early : [10, 12],
    midlate : [12,14]
}

const RAW = {
    'Co 86032':{group: 'midlate', trialYieldTHa: 102.0, note:'Nayana, most widely grown in Penesular zone; drought tolerant, smut resistant'},
    'CoM 0265' :{group: 'midlate', trialYieldTHa: 111.45, note: 'Phule 265. About 18% of Karnataka cane area, good sugar retention'},
    'Co 99004' :{group: 'midlate', trialYieldTHa:116.7, note:'Damodar, Released 2007 for peninsular zone including Karnataka'},
    'CoSnk 05103': {group:'early', trialYieldTHa:105.5, note:'From ARS Sankeshwar'},
    'CoC 671' :{group: 'early', trialYieldTHa:101.8, note:'Old early check variety, high sugar'},
    'VSI 12121' : {group:'midlate', trialYieldTHa:124.7, note:'Released in 2021 for the Peninsular zone'}
}

export const VARIETES = Object.fromEntries(
    Object.entries(RAW).map(([name, v])=>[
        name,
        {
            ...v,
            maturityMonths: MATURITY[v.group],
            tonnesPerAcre: Math.round((v.trialYieldTHa / HA_PER_ACRE) * FARM_YIELD_FACTOR *10) /10,
        }
    ])
);

export const VARIETY_NAMES = Object.keys(VARIETES);