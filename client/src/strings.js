import { loadGist } from './data';

const strings = await loadGist('https://gist.githubusercontent.com/PraveenCM06/5ee869ec8624bc84beb5a4e3a7a3740a/raw', {});
export const { LANGUAGES, STRINGS, translate } = strings;