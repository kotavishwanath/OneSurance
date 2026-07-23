import React, {useEffect, useState} from 'react';
import {
  BackHandler,
  Image,
  Keyboard,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import MainLogo from '../../../asserts/Images/MainLogo.png';
import {useDispatch, useSelector} from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import TouchID from '../../helpers/biometrics';
import Icon from 'react-native-vector-icons/Feather';
import Ionicons from 'react-native-vector-icons/Ionicons';
import axiosInstance from '../../helpers/axiosInstance';
import {GLOBAL_FONT_FAMILY} from '../../helpers/utils';
import {globalStyles} from '../../helpers/globalStyles';
import {getNotificationsList} from '../../redux/actions/UtilActions';
import crashlytics from '@react-native-firebase/crashlytics';
import FaceID from '../../../asserts/Images/FaceID.png';
import DeleteBack from '../../../asserts/Images/DeleteBack.png';

const NewLogin = (props) => {
  const [pin, setPin] = useState('');
  const {firstName, lastName, customerId} = useSelector(
      state => state.userData);
  const [isAlertVisible, setAlertVisibility] = useState(false);
  const dispatch = useDispatch();

  useEffect(() => {
    Keyboard.dismiss();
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
          }
        }).
        catch(error => {
          console.log(error.response);
          // Toast.showWithGravity('Please enter valid passcode', Toast.LONG, Toast.BOTTOM);
          setAlertVisibility(true);
          setTimeout(() => {
            setAlertVisibility(false);
          }, 3000);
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

  const buildNumberPad1 = () => {
    let numbers = [];
    for (let i = 0; i < 3; i++) {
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

  const buildNumberPad2 = () => {
    let numbers = [];
    for (let i = 3; i < 6; i++) {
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

  const buildNumberPad3 = () => {
    let numbers = [];
    for (let i = 6; i < 9; i++) {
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

  const buildNumberPad4 = () => {
    let numbers = [];
    for (let i = 9; i < 12; i++) {
      numbers.push(
          <Pressable style={styles.numberLastRow} key={i} onPress={() => {
            if (i === 9) {
              authenticate();
            } else if (i === 11) {
              backButtonClicked();
            } else buttonClicked(i + 1);
          }}>
            {
              i === 9 ?
                  <View style={styles.numberDiemensions}>
                    <Image source={FaceID} style={{width: 18, height: 18}}
                           resizeMode="contain"/>
                  </View> :
                  i === 11 ?
                      <View style={styles.numberDiemensions}>
                        <Image source={DeleteBack}
                               style={{width: 18, height: 18}}
                               resizeMode="contain"/>
                      </View> :
                      <View style={styles.number}>
                        <Text style={styles.numberText}>{i === 10 ?
                            0 :
                            i + 1}</Text>
                      </View>
            }
          </Pressable>,
      );
    }
    return numbers;
  };
  // <Icon name='smile' style={styles.numberText}/>
  const getUserName = () => {
    if (firstName === '' && lastName === '') {
      return 'Onesurance';
    } else return `${firstName} ${lastName}`;
  };

  return (
      <LinearGradient
          start={{x: 0, y: 0}}
          end={{x: 1, y: 1}}
          colors={[
            'rgba(1,154,232,1)',
            'rgba(24,123,219,1)',
            'rgba(157,64,173,1)',
            'rgba(112,173,64, 1)',
          ]}
          locations={[1, 0, 0, 1]}
          style={{flex: 1}}
      >
        {
          isAlertVisible && (
              <View style={styles.mnfsIosAlertView}>
                <Ionicons name="warning-outline" size={18} color="#ffffff"/>
                <Text style={styles.mnfsIosAlertViewText}>Please enter the valid
                  code</Text>
              </View>
          )
        }
        <View style={styles.ls}>
          <Image
              source={MainLogo}
              style={{width: '60%', height: '7%', marginTop: 60}}
              resizeMode="contain"
          />
          <Text style={styles.lsTopHeading}>Hi, {getUserName()}</Text>
          <Text style={styles.lsTopSubHeading}>Enter the 5-digit passcode to log
            in</Text>
          <View style={{width: '60%'}}>
            <View style={styles.pinsBGView}>
              {buildPinDots()}
            </View>
          </View>
          <View style={styles.lsBottom}>
            <View style={styles.numberPinView}>
              {buildNumberPad1()}
            </View>
            <View style={styles.numberPinView}>
              {buildNumberPad2()}
            </View>
            <View style={styles.numberPinView}>
              {buildNumberPad3()}
            </View>
            <View style={styles.numberPinView}>
              {buildNumberPad4()}
            </View>
          </View>
          <Pressable style={globalStyles.mt40} onPress={handleForgotPasscode}>
            <Text style={styles.forgetPassword}>Forgot Passcode?</Text>
          </Pressable>
          {/* <View style={styles.topPinViewContainer}>

                </View> */}
        </View>
      </LinearGradient>
  );
};

const styles = StyleSheet.create({
  ls: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  lsTopHeading: {
    fontFamily: GLOBAL_FONT_FAMILY.SemiBold,
    fontSize: 18,
    lineHeight: 22,
    textAlign: 'center',
    color: 'rgb(255, 255, 255)',
    marginTop: 49,
  },
  lsTopSubHeading: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 15,
    lineHeight: 19,
    textAlign: 'center',
    color: 'rgb(255, 255, 255)',
    marginTop: 10,
    letterSpacing: -0.23,
  },
  pinsBGView: {
    marginTop: 18,
    height: 45,
    backgroundColor: 'rgba(0,0,0,0.18)',
    // width: '70%',
    borderRadius: 22.5,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dotView: {
    height: 18,
    width: 18,
    backgroundColor: 'white',
    borderRadius: 9,
    // marginLeft: 10
  },
  emptyView: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: 'transparent',
    // marginLeft: 10,
  },
  lsTop: {
    width: '100%',
    height: '30%',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 5,
  },
  topPinViewContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 28,
  },
  pinContainerView: {
    // backgroundColor: 'red',
    marginRight: 10,
  },
  lsBottom: {
    // flex: 1,
    width: '55%',
    height: '33%',
    marginTop: 34,
    // backgroundColor: 'green',
    justifyContent: 'space-between',
    // justifyContent: 'center',
    // backgroundColor: 'rgba(255, 255, 255, 0.5)',
    // alignItems: '',
  },
  number: {
    width: 52,
    height: 52,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    // margin: 12,
    // marginHorizontal: 28,
    // marginVertical: 17,
    backgroundColor: 'transparent',
    borderColor: '#ffffff',//'rgb(1, 154, 232)',
    borderRadius: 60,
  },
  numberDiemensions: {
    alignItems: 'center',
    height: 52,
    width: 52,
    justifyContent: 'center',
  },
  numberPinView: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    // backgroundColor: 'red'
    // width: '150%',
  },
  forgetPassword: {
    fontFamily: GLOBAL_FONT_FAMILY.Medium,
    fontSize: 15,
    lineHeight: 24,
    textAlign: 'center',
    color: '#ffffff',//getPlatformBasedColor(),
  },
  numberText: {
    fontFamily: GLOBAL_FONT_FAMILY.Bold,
    fontSize: 20,
    letterSpacing: 0,
    textAlign: 'center',
    color: '#ffffff',//getPlatformBasedColor('#019ae8', '#ffffff'),
  },
  mnfsIosAlertView: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'flex-end',
    width: '100%',
    backgroundColor: 'rgb(219, 71, 71)',
    padding: 15,
    height: '15%',
    position: 'absolute',
    top: 0,
  },
  mnfsIosAlertViewText: {
    fontFamily: GLOBAL_FONT_FAMILY.Medium,
    fontSize: 16,
    lineHeight: 20,
    color: '#ffffff',
    marginLeft: 10,
  },
});

export {NewLogin};
