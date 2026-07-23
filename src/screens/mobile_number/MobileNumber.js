import React, {useEffect, useState} from 'react';
import {Platform, StatusBar, StyleSheet, Text, View} from 'react-native';
import {useRoute} from '@react-navigation/native';
import {KeyboardAwareScrollView} from '@codler/react-native-keyboard-aware-scroll-view';
import CountryPicker from 'react-native-country-picker-modal';
import axios from 'axios';
import Icon from 'react-native-vector-icons/Feather';
import {Button, FloatingLabelTextInput} from '../../components';
import {
  getMobileNumberFieldValidationData,
  GLOBAL_FONT_FAMILY,
} from '../../helpers/utils';
import {UPDATE_MOBILE_NUMBER_DATA} from '../../redux/actions/types';
import {useDispatch} from 'react-redux';
import {globalStyles} from '../../helpers/globalStyles';
import Toast from 'react-native-simple-toast';

const styles = StyleSheet.create({
  // Mobile Number Screen
  mns: {
    flexGrow: 1,
    // alignItems: 'center',
    padding: 18,
  },
  mnsHeading: {
    fontFamily: GLOBAL_FONT_FAMILY.HEADING.Medium,
    fontSize: 22,
    lineHeight: 24,
    color: '#222222',
    marginTop: 40,
  },
  mnsSubHeading: {
    fontSize: 15,
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    lineHeight: 20,
    color: '#333333',
    textAlign: 'center',
    marginTop: 15,
  },
  mnsCountryPickerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: 120,
    height: 56,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cccccc',
    borderRadius: 6,
  },
  mnsCountryPickerButtonText: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 15,
    lineHeight: 24,
    color: '#333333',
    marginRight: 10,
  },
});

const MobileNumber = ({navigation}) => {
  const dispatch = useDispatch();
  const [selectedCountryData, setSelectedCountryData] = useState({
    callingCode: ['44'],
    cca2: 'GB',
    currency: ['GBP'],
    flag: 'flag-gb',
    name: 'United Kingdom',
    region: 'Europe',
    subregion: 'Northern Europe',
  });
  const [isCountryModalVisible, setCountryModalVisibility] = useState(false);
  const [mobileNumberData, setMobileNumberData] = useState(
      {value: '', isValid: null, validationText: ''});
  const route = useRoute();

  const {cca2, callingCode} = selectedCountryData;
  const {value: mobileNumber, isValid} = mobileNumberData;

  useEffect(() => {
    navigation.setOptions({
      title: route.params === undefined ?
          'Sign up to your account' :
          'Your Mobile number',
    });
  }, []);

  const showCountryPicker = () => {
    setCountryModalVisibility(true);
  };

  const hideCountryPicker = () => {
    setCountryModalVisibility(false);
  };

  const handleCountryChange = data => {
    setSelectedCountryData(data);
  };

  const handleMobileNumberChange = (attrName, value) => {
    setMobileNumberData({
      value,
      ...getMobileNumberFieldValidationData(value),
    });
  };

  const sendVerificationCode = () => {
    let phoneNumber = mobileNumber;
    if (mobileNumber.charAt(0) === '0') {
      phoneNumber = mobileNumber.substring(1);
    }

    const data = {
      'firstName': '',
      'lastName': '',
      'emailId': '',
      msisdn: `+${callingCode[0]}${phoneNumber}`, //mobileNumber
      osType: `${Platform.OS}`,
      osVersion: `${Platform.Version}`
    };

    axios.post('https://api.onesurance.co.uk/customer/signup',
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
            status = '',
            customerId = '',
            message = '',
            msisdn = '',
          } = response.data;
          if (status === 'success') {
            dispatch({
              type: UPDATE_MOBILE_NUMBER_DATA,
              payload: mobileNumber,
            });
            navigation.navigate('MobileNumberVerification', {
              countryData: selectedCountryData,
              mobileNumber,
              customerId,
              from: route.from,
            });
          } else if (message === `This mobile number ${msisdn} used before`) {
            console.log('Already Exist');
          } else {
            Toast.showWithGravity('Something went wrong. Please try again.',
                Toast.LONG, Toast.BOTTOM);
          }
        }).
        catch(error => {
          console.log(error.response);
          Toast.showWithGravity(error.response.data.message,
              Toast.LONG, Toast.BOTTOM);
        });
  };

  const isButtonDisabled = mobileNumber === '' ? true : !isValid;

  return (
      <KeyboardAwareScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={[styles.mns, globalStyles.containerColor]}
      >
        <StatusBar
            backgroundColor="transparent"
            barStyle="light-content"
            translucent={true}
        />
        <View style={{alignItems: 'center'}}>
          <Text style={styles.mnsHeading}>We need your number</Text>
          <Text style={styles.mnsSubHeading}>{route.params === undefined ?
              'Enter your mobile number to sign up your account' :
              'Enter your mobile number to Login to your account'}</Text>
        </View>
        <View style={[globalStyles.fdr, globalStyles.mt30]}>
          {/* <View style={styles.mnsCountryPickerButton}>
            <Text
                style={styles.mnsCountryPickerButtonText}>{cca2} +{callingCode[0]}</Text>
            <Icon name="chevron-down" size={22} color="#333333"/>
          </View> */}
          <View style={[globalStyles.fl1, globalStyles.ml8]}>
            <FloatingLabelTextInput
                value={mobileNumber}
                attrName={'mobileNumber'}
                title={'Mobile Number'}
                isValid={isValid}
                otherTextInputProps={{
                  maxLength: 11,
                }}
                updateMasterState={handleMobileNumberChange}
                keyboardType={'number-pad'}
            />
          </View>
        </View>
        <View style={[globalStyles.fdr, globalStyles.mt8, globalStyles.mh10]}>
          <Icon name="info" size={14} color="rgb(102, 102, 102)"/>
          <Text style={[globalStyles.ml10, {color: 'rgb(102, 102, 102)'}]}>Enter
            your UK number (Eg: 078993...)</Text>
        </View>
        <CountryPicker
            containerButtonStyle={globalStyles.displayNone}
            countryCode={cca2}
            translation="eng"
            visible={isCountryModalVisible}
            withCallingCode={true}
            withFilter={true}
            withFlag={true}
            onSelect={handleCountryChange}
            onClose={hideCountryPicker}
        />
        <View style={{
          width: '100%',
          alignSelf: 'center',
          marginTop: 38,
        }}>
          <Button
              text={'Continue'}
              disabled={isButtonDisabled}
              onPress={sendVerificationCode}
          />
        </View>

      </KeyboardAwareScrollView>
  );
};

export {MobileNumber};
