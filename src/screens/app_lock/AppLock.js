import React, {useEffect, useState} from 'react';
import {
  BackHandler,
  SafeAreaView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import TouchID from '../../helpers/biometrics';
import Icon from 'react-native-vector-icons/Feather';
import PropTypes from 'prop-types';
import styles from './AppLockStyles';

const AppLock = (props) => {
  const [pin, setPin] = useState('');
  const {username} = props;

  useEffect(() => {
    authenticate();
    const backHandler = BackHandler.addEventListener('hardwareBackPress',
        handleBack);

    return () => backHandler.remove();
  }, []);

  const authenticate = () => {
    const optionalConfigObject = {
      fallbackLabel: '', // iOS (if empty, then label is hidden)
      unifiedErrors: false, // use unified error messages (default false)
      passcodeFallback: false, // iOS - allows the device to fall back to using the passcode, if faceid/touch is not available. this does not mean that if touchid/faceid fails the first few times it will revert to passcode, rather that if the former are not enrolled, then it will use the passcode.
    };
    TouchID.authenticate('Onesurance would like to check your identity',
        optionalConfigObject).then(success => {
      props.navigation.pop();
    }).catch(error => {
      // Alert.alert('stay in this screen which is pin pad');
    });
  };

  const handleBack = () => {
    BackHandler.exitApp();
    return true;
  };

  const buttonClicked = (id) => {
    if (pin.length < 5) {
      setPin(prevPin => prevPin + id);
    }
  };

  const backButtonClicked = () => {
    setPin(prevPin => prevPin.slice(0, -1));
  };

  const helpButtonClicked = () => {
    props.navigation.navigate('ChangePassword');
  };

  const buildPinDots = () => {
    const pinLength = pin.length;
    return [1, 2, 3, 4, 5].map((data, index) => {
      // console.log("Data: "+data+" index: "+index+" PinLength: "+pinLength);
      return <View
          style={pinLength > index ? styles.codeEntered : styles.code}/>;
    });
  };

  const numbersPad = () => {
    return ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'faceId', '0'].map(
        (data, index) => {
          return (
              data === 'faceId' ?
                  <TouchableOpacity style={styles.number}
                                    onPress={() => authenticate()}>
                    <Icon name="smile" style={styles.numberText}/>
                  </TouchableOpacity>
                  :
                  <TouchableOpacity style={styles.number}
                                    onPress={() => buttonClicked(data)}>
                    <Text style={styles.numberText}>{data}</Text>
                  </TouchableOpacity>
          );
        });
  };

  console.log('Current pin value is 123- ' + pin);
  return (
      <SafeAreaView style={styles.container}>
        <View>
          <View style={styles.header}>
            <TouchableOpacity
                style={styles.helpButton}
                onPress={() => helpButtonClicked()}
            >
              <Icon name="help" size={25}/>
            </TouchableOpacity>
          </View>
          <View style={styles.headerView}>
            <Text style={styles.headerTitle}>Welcome back, {username}</Text>
            <Text style={styles.headerSubtitle}>Enter your 5-digit passcode to
              sign-in</Text>
          </View>
          <View style={styles.passcodeContainer}>
            <View style={styles.codeContainer}>
              {buildPinDots()}
            </View>
          </View>
          <View style={{justifyContent: 'center', alignItems: 'center'}}>
            <View style={styles.numberContainer}>
              {numbersPad()}
              <TouchableOpacity
                  style={styles.number}
                  disabled={pin.length === 0}
                  onPress={() => backButtonClicked()}
              >
                <Icon
                    name="skip-back"
                    style={pin.length === 0 ?
                        styles.grayOutBackButton :
                        styles.numberText}
                />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </SafeAreaView>
  );
};

AppLock.propTypes = {
  username: PropTypes.string.isRequired,
};

export {AppLock};
