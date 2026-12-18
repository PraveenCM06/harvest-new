import * as api from './api';
import * as ui from './ui';

const farmer = await api.loadGist('https://gist.githubusercontent.com/PraveenCM06/e1016eadf3bb97d37e513fe6e6ec32c9/raw', { './api': api, './ui': ui });
export const { FarmerStatus, FarmerRequest } = farmer;
