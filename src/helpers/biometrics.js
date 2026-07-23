import ReactNativeBiometrics from 'react-native-biometrics';

const rnBiometrics = new ReactNativeBiometrics({allowDeviceCredentials: true});

// Thin wrapper that preserves the legacy react-native-touch-id API
// (`authenticate(reason, config).then().catch()`) on top of
// react-native-biometrics, which replaced the now-unmaintained library.
const authenticate = (reason = 'Authenticate', config = {}) =>
  rnBiometrics
    .simplePrompt({promptMessage: reason || 'Authenticate'})
    .then(({success, error}) => {
      if (success) {
        return true;
      }
      throw new Error(error || 'Authentication cancelled');
    });

export default {authenticate};
