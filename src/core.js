import axios from 'axios';
import authClient from '@outlawdesigns/authenticationclient';

import createAmmo from './models/ammo.js';
//import createAmmoPurchases from './models/ammoPurchase.js';
import createCalibers from './models/caliber.js';
import createFirearms from './models/firearm.js';
import createManufacturers from './models/manufacturer.js';
import createOptics from './models/optic.js';
import createShoots from './models/shoot.js';
import createVendors from './models/vendor.js';


export function createApiClient(baseURL, requestedScope){
  const oauthScope = requestedScope;
  const oauthResource = baseURL;
  const axiosInstance = axios.create({baseURL:baseURL});
  let onRefreshCallback;
  authClient.onTokenUpdate((tokenSet)=>{
    axiosInstance.defaults.headers.common['Authorization'] = `Bearer ${tokenSet.access_token}`;
    if(onRefreshCallback){
      onRefreshCallback(tokenSet);
    }
  });
  axiosInstance.interceptors.request.use(async (config)=>{
    let token = authClient.getAccessToken();
    if(!token) throw new Error(`Authenticate before making API calls.`);
    let user;
    try{
      user = await authClient.verifyAccessToken(token,[oauthResource]);
    }catch(err){
      if(err.code === 'ERR_JWT_EXPIRED'){
        const refreshToken = authClient.getRefreshToken();
        if(refreshToken){
          await authClient.refreshToken(oauthScope,[oauthResource]);
        }else{
          await authClient.clientCredentialFlow(oauthScope,[oauthResource]);
        }
        token = authClient.getAccessToken();
        config.headers['Authorization'] = `Bearer ${token}`;
      }else{
        throw err;
      }
    }
    return config;
  });
  return {
    auth:authClient,
    ammo:createAmmo(axiosInstance),
    //ammoPurchases:createAmmoPurchases(axiosInstance),
    calibers:createCalibers(axiosInstance),
    firearms:createFirearms(axiosInstance),
    manufacturers:createManufacturers(axiosInstance),
    optics:createOptics(axiosInstance),
    shoots:createShoots(axiosInstance),
    vendors:createVendors(axiosInstance),
    onRefresh(cb){
      onRefreshCallback = cb;
    }
  }
}
