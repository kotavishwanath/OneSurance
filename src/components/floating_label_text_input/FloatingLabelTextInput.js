import {Platform} from 'react-native';

const FloatingLabelTextInput = Platform.select({
  ios: () => require('./FloatingLabelTextInput.ios'),
  android: () => require('./FloatingLabelTextInput.ios'),
});

export default FloatingLabelTextInput;

