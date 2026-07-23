import React, {useEffect, useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {useSelector} from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Toast from 'react-native-simple-toast';
import {KeyboardAwareScrollView} from '@codler/react-native-keyboard-aware-scroll-view';
import CountryPicker from 'react-native-country-picker-modal';
import Icon from 'react-native-vector-icons/Feather';
import axiosInstance from '../../helpers/axiosInstance';
import {Button, FloatingLabelTextInput} from '../../components';
import {
  getMobileNumberFieldValidationData,
  GLOBAL_FONT_FAMILY,
} from '../../helpers/utils';
import {globalStyles} from '../../helpers/globalStyles';

const UpdatePhoneNumber = ({navigation}) => {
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
  const [updatedMobileNumberData, setMobileNumberData] = useState(
      {value: '', isValid: null, validationText: ''});

  const {customerId} = useSelector(state => state.userData);

  const {value: mobileNumber, isValid} = updatedMobileNumberData;

  useEffect(() => {
    getMobileNumber();
  }, []);

  const getMobileNumber = async () => {
    const mbNumber = await AsyncStorage.getItem('mobileNumber');
    if (mbNumber) {
      setMobileNumberData({
        validationText: '',
        value: mbNumber,
        isValid: true,
      });
    }
  };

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
      msisdn: `+${callingCode[0]}${phoneNumber}`, //mobileNumber
    };

    axiosInstance.put(
        `https://api.onesurance.co.uk/customer/${customerId}/msisdn/action/update?id=${customerId}`,
        JSON.stringify(data)).
        then(response => {
          console.log(response);
          const {status = ''} = response.data;
          if (status === 'success') {
            navigation.navigate('UpdatedNumberVerification', {
              countryData: selectedCountryData,
              mobileNumber,
              customerId,
            });
          } else Toast.showWithGravity('Something went wrong', Toast.LONG,
              Toast.BOTTOM);
        }).
        catch(error => {
          console.log(error.response);
          const {message} = error.response.data;
          if (message === 'msisdn is not valid') {
            Toast.showWithGravity('Mobile number is not valid', Toast.LONG,
                Toast.BOTTOM);
          } else Toast.showWithGravity('Something went wrong', Toast.LONG,
              Toast.BOTTOM);
        });
  };

  const {cca2, callingCode} = selectedCountryData;

  const isButtonDisabled = mobileNumber === '' ? true : !isValid;
  return (
      <KeyboardAwareScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={[styles.mns, globalStyles.containerColor]}
      >
        <View style={globalStyles.aic}>
          <Text style={styles.mnsHeading}>Your mobile number</Text>
          <Text style={styles.mnsSubHeading}>We will send an OTP to your latest
            number.</Text>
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
                updateMasterState={handleMobileNumberChange}
                keyboardType={'phone-pad'}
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
        <Button
            text="Update Changes"
            onPress={sendVerificationCode}
            disabled={isButtonDisabled}
            // size="medium"
            buttonStyle={{marginTop: 38}}
        />
      </KeyboardAwareScrollView>
  );
};

const styles = StyleSheet.create({
  // Mobile Number Screen
  mns: {
    flexGrow: 1,
    // alignItems: 'center',
    padding: 18,
  },
  mnsHeading: {
    fontFamily: GLOBAL_FONT_FAMILY.Medium,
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

export {UpdatePhoneNumber};
