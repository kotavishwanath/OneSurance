import 'react-native-gesture-handler';
import React, {useEffect, useState} from 'react';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {Provider} from 'react-redux';
import {PersistGate} from 'redux-persist/integration/react';
import AppNavigator from './src/navigators/AppNavigator';
import {persistor, store} from './src/redux/store';
import NetInfo from '@react-native-community/netinfo';
import {InternetDisconnected} from './src/screens';

const App = () => {
  const [networkStatus, setNetworkStatus] = useState(true);

  useEffect(() => {
    return NetInfo.addEventListener(state => {
      setNetworkStatus(state.isConnected);
    });
  }, []);

  if (!networkStatus) {
    return <InternetDisconnected />;
  }

  return (
    <GestureHandlerRootView style={{flex: 1}}>
      <SafeAreaProvider>
        <Provider store={store}>
          <PersistGate loading={null} persistor={persistor}>
            <AppNavigator />
          </PersistGate>
        </Provider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
};

export default App;
