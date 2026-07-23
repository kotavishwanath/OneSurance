import {applyMiddleware, createStore} from 'redux';
import {persistReducer, persistStore} from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {thunk as ReduxThunk} from 'redux-thunk';
import reducers from './reducers';

// Middleware: Redux Persist Config
const persistConfig = {
  // Root
  key: 'root',
  // Storage Method (React Native)
  storage: AsyncStorage,
  // Whitelist (Save Specific Reducers)
  whitelist: ['userData'],
  // Blacklist (Don't Save Specific Reducers)
  blacklist: [
    'register',
    'addCarInsurance',
    'addHealthInsurance',
    'addCriticalIllnessInsurance',
    'addHomeInsurance',
    'addHomeEmergency',
    'addMortgageInformation',
    'addBikeInsurance',
    'addRecoveryPolicy',
    'addGapInsurance',
    'addGasElectricityBills',
    'wallet',
    'util',
  ],
};

const persistedReducer = persistReducer(persistConfig, reducers);

const store = createStore(persistedReducer, applyMiddleware(ReduxThunk));

let persistor = persistStore(store);

export {store, persistor};
