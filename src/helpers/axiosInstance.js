import axios from 'axios';
import {fetchNewSessionToken} from './utils';
import AsyncStorage from '@react-native-async-storage/async-storage';

let isRefreshing = false;
let refreshSubscribers = [];

function subscribeTokenRefresh(cb) {
  refreshSubscribers.push(cb);
}

function onRefreshed(token) {
  refreshSubscribers.map(cb => cb(token));
}

const axiosInstance = axios.create({
  baseURL: 'https://api.onesurance.co.uk',
  headers: {
    'Accept': 'application/json',
    'Content-Type': 'application/json',
  },
});

axiosInstance.interceptors.request.use((config) => {
  AsyncStorage.getItem('sessiontoken').then(token => {
    if (token) {
      config.headers.Authorization = token;
    }
  }).catch(error => console.log(error));
  return config;
});

axiosInstance.interceptors.response.use(response => response, error => {
  const {config, response: {status}} = error;
  const originalRequest = config;
  if (status === 401) {
    if (!isRefreshing) {
      isRefreshing = true;
      fetchNewSessionToken().then(token => {
        isRefreshing = false;
        onRefreshed(token);
      }).catch(error => console.log(error));
    }

    return new Promise((resolve) => {
      subscribeTokenRefresh(token => {
        // replace the expired token and retry
        originalRequest.headers['Authorization'] = token;
        resolve(axios(originalRequest));
        refreshSubscribers = [];
      });
    });
  } else {
    return Promise.reject(error);
  }
});

export default axiosInstance;
