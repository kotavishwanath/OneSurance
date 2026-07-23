import React, {useEffect, useState} from 'react';
import {Platform, Pressable, StyleSheet, Text, View} from 'react-native';
import {useDispatch} from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import Toast from 'react-native-simple-toast';
import {KeyboardAwareScrollView} from '@codler/react-native-keyboard-aware-scroll-view';
import Icon from 'react-native-vector-icons/Feather';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {Button, FloatingLabelTextInput} from '../../components';
import {
  UPDATE_USER_ID,
  UPDATE_USER_LOGIN_STATUS,
  UPDATE_USER_PASSCODE_STATUS_AND_LOGIN_STATUS,
} from '../../redux/actions/types';
import {
  getPlatformBasedColor,
  getVerificationCodeFieldValidationData,
  GLOBAL_FONT_FAMILY,
} from '../../helpers/utils';
import {globalStyles} from '../../helpers/globalStyles';
import crashlytics from '@react-native-firebase/crashlytics';
import axiosInstance from '../../helpers/axiosInstance';
import messaging from '@react-native-firebase/messaging';

const styles = StyleSheet.create({
  // Mobile Number Screen
  mnfsWrapper: {
    flex: 1,
    position: 'relative',
  },
  mnfs: {
    flexGrow: 1,
    alignItems: 'center',
    padding: 18,
  },
  mnfsIosAlertView: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    backgroundColor: '#6eb76c',
    padding: 10,
  },
  mnfsIosAlertViewText: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 15,
    lineHeight: 24,
    color: '#ffffff',
    marginLeft: 10,
  },
  mnfsOTPIosAlertView: {
    flexDirection: 'row',
    justifyContent: 'center',
    // alignItems: 'flex-end',
    alignItems: 'center',
    width: '100%',
    backgroundColor: 'rgb(219, 71, 71)',
    padding: 15,
  },
  mnfsOTPIosAlertViewText: {
    fontFamily: GLOBAL_FONT_FAMILY.Medium,
    fontSize: 16,
    lineHeight: 20,
    color: '#ffffff',
    marginLeft: 10,
  },
  mnfsHeading: {
    fontFamily: GLOBAL_FONT_FAMILY.HEADING.Medium,
    fontSize: 22,
    lineHeight: 24,
    color: '#222222',
    marginTop: 40,
  },
  mnfsSubHeading: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 15,
    lineHeight: 20,
    textAlign: 'center',
    color: '#333333',
    marginTop: 15,
  },
  mnfsMobileNumber: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 22,
    lineHeight: 24,
    color: '#222222',
    marginRight: 10,
  },
  validationErrorText: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 14,
    lineHeight: 18,
    textAlign: 'center',
    color: '#e23333',
    marginBottom: 8,
  },
  mnfsInputWrapper: {
    width: 224,
    marginTop: 27,
    marginBottom: 38,
  },
  mnfsResendText: {
    fontFamily: GLOBAL_FONT_FAMILY.SemiBold,
    fontSize: 14,
    lineHeight: 24,
    color: 'rgb(9, 51, 82)',
    marginTop: 45,
  },
});

const MobileNumberVerification = ({route, navigation}) => {
  const [verificationCodeData, setVerificationCodeData] = useState({
    value: '',
    isValid: null,
    validationText: '',
  });
  const [isAlertVisible, setAlertVisibility] = useState(false);
  const [invalidOTPVisible, setInvalidOTPVisible] = useState(false);
  const [errorMessage, setErrorMessage] = useState('Someting went wrong');
  const dispatch = useDispatch();

  const {
    value: verificationCode,
    isValid,
    validationText,
  } = verificationCodeData;
  const {countryData, mobileNumber, customerId, from = ''} = route.params;

  useEffect(() => {
    navigation.setOptions({
      title: from === 'forgotPasscode' ?
          'Forgot Passcode' :
          'Sign up to your account',
    });
  }, []);

  const verifyOtp = () => {
    console.log('tttetettetetet');
    const data = {
      smsCode: verificationCode,
      osType: `${Platform.OS}`,
      osVersion: `${Platform.Version}`,
    };
    axios.post(
        `https://api.onesurance.co.uk/customer/${customerId}/msisdn/smscode/action/validate`,
        JSON.stringify(data),
        {
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
          },
        }).
        then(response => {
          console.log(response);
          const {
            status,
            kyctoken,
            sessiontoken,
            customerId,
            isExistingCustomer,
          } = response.data;
          if (status === 'success') {
            crashlytics().log('User signed in.');
            if (from === 'forgotPasscode') {
              AsyncStorage.setItem('customerId', customerId);
              AsyncStorage.setItem('kyctoken', kyctoken);
              AsyncStorage.setItem('sessiontoken', sessiontoken);
              navigation.navigate('CreatePasscode', {
                from,
              });
            } else {
              AsyncStorage.setItem('customerId', customerId);
              AsyncStorage.setItem('countryData', JSON.stringify(countryData));
              AsyncStorage.setItem('mobileNumber', mobileNumber);
              AsyncStorage.setItem('kyctoken', kyctoken);
              AsyncStorage.setItem('sessiontoken', sessiontoken);
              sendDeviceToken(customerId);
              dispatch({
                type: UPDATE_USER_ID,
                payload: customerId,
              });
              if (isExistingCustomer) {
                AsyncStorage.setItem('passcode', '00000');
                dispatch({
                  type: UPDATE_USER_PASSCODE_STATUS_AND_LOGIN_STATUS,
                  payload: {
                    isUserLoggedIn: true,
                    isPasscodeSet: true,
                  },
                });
              } else {
                //check if user logged in
                dispatch({
                  type: UPDATE_USER_LOGIN_STATUS,
                  payload: true,
                });
              }
            }
          } else Toast.showWithGravity(
              'Something went wrong. Please try again.', Toast.LONG,
              Toast.BOTTOM);
        }).
        catch(error => {
          console.log(error.response);
          const {message} = error.response.data;
          if (message === 'Authorization header not found') {
            Toast.showWithGravity(error.response.data.message,
                Toast.LONG, Toast.BOTTOM);
          } else {
            setInvalidOTPVisible(true);
            setErrorMessage(message);
            setTimeout(() => {
              setInvalidOTPVisible(false);
            }, 3000);
          }
        });
  };

  const resendVerificationCode = () => {
    // crashlytics().crash(); //For testing purpose
    axios.post(
        `https://api.onesurance.co.uk/customer/${customerId}/msisdn/smscode/action/resend`,
        JSON.stringify({}),
        {
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
          },
        }).
        then(response => {
          console.log(response);
          const {status} = response.data;
          if (status === 'success') {
            setAlertVisibility(true);
            setTimeout(() => {
              setAlertVisibility(false);
            }, 3000);
          } else Toast.showWithGravity(
              'Something went wrong. Please try again.', Toast.LONG,
              Toast.BOTTOM);
        }).
        catch(error => {
          console.log(error.response);
          Toast.showWithGravity(error.response.data.message,
              Toast.LONG, Toast.BOTTOM);
        });
  };

  const submitVerification = async () => {
    await Promise.all([
      crashlytics().setUserId(customerId),
      crashlytics().setAttribute('mobile_number', mobileNumber),
    ]);
    dispatch({
      type: UPDATE_USER_LOGIN_STATUS,
      payload: true,
    });
  };

  const handleVerificationCode = (attrName, value) => {
    setVerificationCodeData({
      value,
      ...getVerificationCodeFieldValidationData(value),
    });
  };

  const goToEditMobileNumberScreen = () => {
    navigation.navigate('EditMobileNumber', {
      countryData,
      mobileNumber,
    });
  };

  const sendDeviceToken = customerId => {
    messaging().getToken().then(deviceToken => {
      if (deviceToken) {
        axiosInstance.put(
            `https://api.onesurance.co.uk/customer/update/devicetoken/${customerId}/${deviceToken}?id=${customerId}`).
            then(response => {
              console.log(response);
            }).
            catch(error => {
              console.log(error.response);
            });
      }
    });
  };

  const isButtonDisabled = verificationCode === '' ? true : !isValid;

  return (
      <View style={[styles.mnfsWrapper, globalStyles.containerColor]}>
        {
          isAlertVisible && (
              <View style={styles.mnfsIosAlertView}>
                <Icon name="check-circle" size={18} color="#ffffff"/>
                <Text style={styles.mnfsIosAlertViewText}>New verification
                  code
                  has been sent</Text>
              </View>
          )
        }
        {
          invalidOTPVisible && (
              <View style={styles.mnfsOTPIosAlertView}>
                <Ionicons name="warning-outline" size={18} color="#ffffff"/>
                <Text
                    style={styles.mnfsOTPIosAlertViewText}>{errorMessage}</Text>
              </View>
          )
        }
        <KeyboardAwareScrollView
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={styles.mnfs}
        >
          <Text style={styles.mnfsHeading}>Enter verification code</Text>
          <Text style={styles.mnfsSubHeading}>We have sent you a 6-digit
            verification code to the number</Text>
          <View
              style={[
                globalStyles.fdr,
                globalStyles.aic,
                globalStyles.jcc,
                globalStyles.mt20,
              ]}
          >
            <Text
                style={styles.mnfsMobileNumber}>{mobileNumber}</Text>
            <Pressable onPress={goToEditMobileNumberScreen}>
              <Icon name="edit" size={18} color={getPlatformBasedColor()}/>
            </Pressable>
          </View>
          <View style={styles.mnfsInputWrapper}>
            {isValid === false &&
            <Text style={styles.validationErrorText}>{validationText}</Text>}
            <FloatingLabelTextInput
                value={verificationCode}
                attrName={'verificationCode'}
                title={'6 digit verification code'}
                keyboardType="number-pad"
                isValid={isValid}
                updateMasterState={handleVerificationCode}
                otherTextInputProps={{
                  maxLength: 6,
                }}
                textContentType="oneTimeCode"
                autoFocus={true}
            />
          </View>
          <View style={{
            width: '100%',
            alignSelf: 'center',
          }}>
            <Button
                text={'Continue'}
                disabled={isButtonDisabled}
                onPress={verifyOtp}
            />
          </View>
          <Pressable onPress={resendVerificationCode}>
            <Text style={styles.mnfsResendText}>Send the verification code
              again</Text>
          </Pressable>
        </KeyboardAwareScrollView>
      </View>
  );
};

export {MobileNumberVerification};
