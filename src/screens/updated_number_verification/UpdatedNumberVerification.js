import React, {useState} from 'react';
import {Platform, Pressable, StyleSheet, Text, View} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {KeyboardAwareScrollView} from '@codler/react-native-keyboard-aware-scroll-view';
import Icon from 'react-native-vector-icons/Feather';
import {globalStyles} from '../../helpers/globalStyles';
import {Button, FloatingLabelTextInput} from '../../components';
import {
  getPlatformBasedColor,
  getVerificationCodeFieldValidationData,
  GLOBAL_FONT_FAMILY,
} from '../../helpers/utils';
import axios from 'axios';
import Toast from 'react-native-simple-toast';
import {UPDATE_USER_ID} from '../../redux/actions/types';

const UpdatedNumberVerification = ({route, navigation}) => {
  const [verificationCodeData, setVerificationCodeData] = useState({
    value: '',
    isValid: null,
    validationText: '',
  });
  const [isAlertVisible, setAlertVisibility] = useState(false);

  const {
    value: verificationCode,
    isValid,
    validationText,
  } = verificationCodeData;

  const {countryData, mobileNumber, customerId} = route.params;

  const verifyOtp = () => {
    console.log('verifying...');
    const data = {
      smsCode: verificationCode,
      osType: `${Platform.OS}`,
      osVersion: `${Platform.Version}`,
    };
    console.log(data);
    console.log(customerId);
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
          console.log(error.response);
          const {status, kyctoken, sessiontoken, customerId} = response.data;
          if (status === 'success') {
            AsyncStorage.setItem('countryData', JSON.stringify(countryData));
            AsyncStorage.setItem('mobileNumber', mobileNumber);
            AsyncStorage.setItem('customerId', customerId);
            AsyncStorage.setItem('kyctoken', kyctoken);
            AsyncStorage.setItem('sessiontoken', sessiontoken);
            dispatch({
              type: UPDATE_USER_ID,
              payload: customerId,
            });
            submitVerification();
          } else Toast.showWithGravity(
              'Something went wrong. Please try again.', Toast.LONG,
              Toast.BOTTOM);
        }).
        catch(error => {
          //This toast message is called directly because I am not getting any response from API
          Toast.showWithGravity('Something went wrong. Please try again.',
              Toast.LONG, Toast.BOTTOM);
          const {message} = error.response.data;
          if (message === 'Authorization header not found') {
            Toast.showWithGravity('Something went wrong. Please try again.',
                Toast.LONG, Toast.BOTTOM);
          } else Toast.showWithGravity(
              message, Toast.LONG,
              Toast.BOTTOM);
        });
  };

  const resendVerificationCode = () => {
    console.log('Resend verifying...');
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

  const submitVerification = () => {
    navigation.navigate('ProfileOptions');
  };

  const isButtonDisabled = verificationCode === '' ? true : !isValid;

  return (
      <View style={[styles.mnfsWrapper, globalStyles.containerColor]}>
        {
          isAlertVisible && (
              <View style={styles.mnfsIosAlertView}>
                <Icon name="check-circle" size={18} color="#ffffff"/>
                <Text style={styles.mnfsIosAlertViewText}>New verification code
                  has been sent</Text>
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
                isValid={isValid}
                updateMasterState={handleVerificationCode}
                maxLength={6}
            />
          </View>
          <View style={globalStyles.w90}>
            <Button
                text="Continue"
                onPress={verifyOtp}
                disabled={isButtonDisabled}
                // size="medium"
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
  mnfsHeading: {
    fontFamily: GLOBAL_FONT_FAMILY.Medium,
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

export {UpdatedNumberVerification};
