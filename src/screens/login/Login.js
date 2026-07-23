import React, {useEffect, useState} from 'react';
import {
  BackHandler,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import TouchID from '../../helpers/biometrics';
import Toast from 'react-native-simple-toast';
import Icon from 'react-native-vector-icons/Feather';
import axiosInstance from '../../helpers/axiosInstance';
import {getPlatformBasedColor, GLOBAL_FONT_FAMILY} from '../../helpers/utils';
import {globalStyles} from '../../helpers/globalStyles';
import {getNotificationsList} from '../../redux/actions/UtilActions';
import crashlytics from '@react-native-firebase/crashlytics';

const styles = StyleSheet.create({
  // ls - Login Screen
  ls: {
    flex: 1,
  },
  lsTop: {
    width: '100%',
    height: '30%',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 5,
  },
  lsTopHeading: {
    fontFamily: GLOBAL_FONT_FAMILY.Medium,
    fontSize: 22,
    lineHeight: 26,
    textAlign: 'center',
    color: '#222222',
    marginTop: 42,
  },
  lsTopSubHeading: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 16,
    lineHeight: 26,
    textAlign: 'center',
    color: '#222222',
    marginTop: 8,
  },
  topPinViewContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 28,
  },
  pinContainerView: {
    width: 52,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff',
    marginHorizontal: 4,
    borderWidth: 1,
    borderColor: '#cccccc',
    borderRadius: 6,
  },
  dotView: {
    height: 18,
    width: 18,
    backgroundColor: 'black',
    borderRadius: 8,
  },
  emptyView: {
    width: 18,
    height: 18,
    borderRadius: 8,
    backgroundColor: 'white',
  },
  lsBottom: {
    flex: 1,
    marginTop: 40,
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    alignItems: 'center',
  },
  number: {
    width: 52,
    height: 52,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    margin: 7,
    backgroundColor: 'white',
    borderColor: 'rgb(1, 154, 232)',
    borderRadius: 60,
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  numberPinView: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    width: 200,
  },
  forgetPassword: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 15,
    lineHeight: 24,
    textAlign: 'center',
    color: getPlatformBasedColor(),
  },
  numberText: {
    fontFamily: GLOBAL_FONT_FAMILY.Medium,
    fontSize: 20,
    letterSpacing: 0,
    textAlign: 'center',
    color: getPlatformBasedColor('#019ae8', '#ffffff'),
  },
});

const Login = (props) => {
  const [pin, setPin] = useState('');
  const {firstName, lastName, customerId} = useSelector(
      state => state.userData);
  const dispatch = useDispatch();

  // useEffect(() => {
  //   return props.navigation.addListener('focus', () => {
  //     console.log("is focused");
  //   });
  // }, []);

  useEffect(() => {
    console.log('Login page');
    // AsyncStorage.getItem('notificationData').then(value => {
    //   if (value) {
    //     const {notificationId} = JSON.parse(value);
    //     axiosInstance.put(`/notifications/update/notification/readstatus?id=${customerId}`,
    //         JSON.stringify({
    //           id: notificationId,
    //           readStatus: true,
    //         })).
    //         then(response => {
    //           console.log(response);
    //           dispatch(getNotificationsList());
    //         }).
    //         catch(errors => {
    //           console.log(errors.response);
    //         });
    //   } else dispatch(getNotificationsList());
    // });
    const handleBack = () => {
      BackHandler.exitApp();
      return true;
    };

    const backHandler = BackHandler.addEventListener('hardwareBackPress',
        handleBack);
    return () => backHandler.remove();
  }, []);

  useEffect(() => {
    if (pin.length > 4) {
      validatePasscode();
    }
  }, [pin]);

  const fetchNotificationsStatus = () => {
    AsyncStorage.getItem('notificationData').then((value) => {
      crashlytics().
          log('User successfully loged in and clicked on the push notification');
      console.log(value);
      if (value) {
        const {policyId, productId, notificationId} = JSON.parse(value);
        axiosInstance.put(
            `/notifications/update/notification/readstatus?id=${customerId}`,
            JSON.stringify({
              id: notificationId,
              readStatus: true,
            })).
            then(() => {
              dispatch(getNotificationsList());
            }).
            catch(errors => {
              console.log(errors.response);
            });
        props.navigation.navigate('Notifications', {
          screen: 'NFPolicyDetailed',
          initial: false,
          params: {
            id: policyId,
            productId,
            removeNotificationData: true,
          },
        });
      } else {
        dispatch(getNotificationsList());
        props.navigation.pop();
      }
    }).done();
  };

  const validatePasscode = () => {
    const data = {
      passcode: pin,
    };

    axiosInstance.post(
        `https://api.onesurance.co.uk/customer/${customerId}/passcode/action/validate?id=${customerId}`,
        JSON.stringify(data)).
        then(response => {
          console.log(response);
          const {status} = response.data;
          if (status === 'success') {
            fetchNotificationsStatus();
            crashlytics().
                log(`Customer with ID: ${response.data.customerId} has signed in`);
          }
        }).
        catch(error => {
          console.log(error.response);
          crashlytics().log(`${error.response.message}`);
          Toast.showWithGravity('Please enter valid passcode', Toast.LONG,
              Toast.BOTTOM);
        });
  };

  const buttonClicked = (id) => {
    if (pin.length < 5) {
      setPin(prevPin => prevPin + (id === 11 ? 0 : id));
    }
  };

  const backButtonClicked = () => {
    setPin(prevPin => prevPin.slice(0, -1));
  };

  const handleForgotPasscode = () => {
    props.navigation.navigate('ForgotPasscode');
  };

  const authenticate = () => {
    const optionalConfigObject = {
      fallbackLabel: '', // iOS (if empty, then label is hidden)
      unifiedErrors: false, // use unified error messages (default false)
      passcodeFallback: false, // iOS - allows the device to fall back to using the passcode, if faceid/touch is not available. this does not mean that if touchid/faceid fails the first few times it will revert to passcode, rather that if the former are not enrolled, then it will use the passcode.
    };
    TouchID.authenticate('Onesurance would like to check your identity',
        optionalConfigObject).then(success => {
      AsyncStorage.setItem('faceId', 'true');
      fetchNotificationsStatus();
      props.navigation.pop();
    }).catch(() => {
      AsyncStorage.setItem('faceId', 'false');
      console.log('stay in this screen which is pin pad');
    });
  };

  const buildPinDots = () => {
    const pinLength = pin.length;
    return [1, 2, 3, 4, 5].map((data, index) => {
      return (
          <View style={styles.pinContainerView} key={index}>
            <View
                style={pinLength > index ? styles.dotView : styles.emptyView}/>
          </View>
      );
    });
  };

  const buildNumberPad = () => {
    let numbers = [];
    for (let i = 0; i < 12; i++) {
      numbers.push(
          <Pressable style={styles.number} key={i} onPress={() => {
            if (i === 9) {
              authenticate();
            } else if (i === 11) {
              backButtonClicked();
            } else buttonClicked(i + 1);
          }}>
            {
              i === 9 ?
                  <Icon name="smile" style={styles.numberText}/> :
                  i === 11 ?
                      <Icon name="skip-back" style={styles.numberText}/> :
                      <Text style={styles.numberText}>{i === 10 ?
                          0 :
                          i + 1}</Text>
            }
          </Pressable>,
      );
    }
    return numbers;
  };

  const getUserName = () => {
    if (firstName === '' && lastName === '') {
      return 'Onesurance';
    } else return `${firstName} ${lastName}`;
  };

  return (
      <View style={styles.ls}>
        <StatusBar hidden={true}/>
        <View style={styles.lsTop}>
          <Text style={styles.lsTopHeading}>Welcome back, {getUserName()}</Text>
          <Text style={styles.lsTopSubHeading}>Enter your 5 digit passcode to
            log in...</Text>
          <View style={styles.topPinViewContainer}>
            {buildPinDots()}
          </View>
        </View>
        <View style={styles.lsBottom}>
          <View style={styles.numberPinView}>
            {buildNumberPad()}
          </View>
          <Pressable style={globalStyles.mt40} onPress={handleForgotPasscode}>
            <Text style={styles.forgetPassword}>Forgot Passcode?</Text>
          </Pressable>
        </View>
      </View>
  );
};

export {Login};
