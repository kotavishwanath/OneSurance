import React, {useState} from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {globalStyles} from '../../helpers/globalStyles';
import {Button, FloatingLabelTextInput} from '../../components';
import {
  getMobileNumberFieldValidationData,
  GLOBAL_FONT_FAMILY,
} from '../../helpers/utils';
import Icon from 'react-native-vector-icons/Feather';
import CountryPicker from 'react-native-country-picker-modal';

const styles = StyleSheet.create({
  // Mobile Number Screen
  emns: {
    flexGrow: 1,
    padding: 18,
  },
  emnsHeading: {
    fontFamily: GLOBAL_FONT_FAMILY.HEADING.Medium,
    fontSize: 22,
    lineHeight: 24,
    color: '#222222',
    marginTop: 40,
  },
  emnsSubHeading: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 15,
    lineHeight: 20,
    color: '#333333',
    marginTop: 15,
  },
  emnsCountryPickerButton: {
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
  emnsCountryPickerButtonText: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 15,
    lineHeight: 24,
    color: '#333333',
    marginRight: 10,
  },
});

const EditMobileNumber = ({route, navigation}) => {
  const {params: {countryData, mobileNumber: mbNumber}} = route;
  const [selectedCountryData, setSelectedCountryData] = useState(countryData);
  const [isCountryModalVisible, setCountryModalVisibility] = useState(false);
  const [mobileNumberData, setMobileNumberData] = useState(
      {value: mbNumber, isValid: null, validationText: ''});

  const {value: mobileNumber, isValid, validationText} = mobileNumberData;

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

  const goToVerificationScreen = () => {
    navigation.navigate('MobileNumberVerification', {
      countryData: selectedCountryData,
      mobileNumber,
    });
  };

  const {cca2, callingCode} = selectedCountryData;

  const isButtonDisabled = mobileNumber === '' ? true : !isValid;

  return (
      <ScrollView
          contentContainerStyle={[styles.emns, globalStyles.containerColor]}>
        <View style={{alignItems: 'center'}}>
          <Text style={styles.emnsHeading}>Edit Mobile number</Text>
          <Text style={styles.emnsSubHeading}>We need your Phone number to Sign
            you
            up:</Text>
        </View>
        <View style={[globalStyles.fdr, globalStyles.mt30]}>
          {/* <View style={styles.emnsCountryPickerButton}>
            <Text
                style={styles.emnsCountryPickerButtonText}>{cca2} +{callingCode[0]}</Text>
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
            text="Continue"
            buttonStyle={{marginTop: 38}}
            onPress={goToVerificationScreen}
            disabled={isButtonDisabled}
        />
      </ScrollView>
  );
};

export {EditMobileNumber};
