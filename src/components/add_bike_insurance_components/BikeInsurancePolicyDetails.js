import React, {useState} from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {
  Button,
  FloatingLabelTextInput,
  InsuranceProviderSelect,
  RadioGroupWithTitle,
} from '../';
import {getBikeInsurancePolicyDetailsReselector} from '../../redux/selectors';
import {
  UPDATE_BIKE_INDURANCE_PROVIDER,
  UPDATE_BIKE_INSURANCE_COVER_TYPE,
  UPDATE_BIKE_INSURANCE_PAY_TYPE,
  UPDATE_BIKE_INSURANCE_POLICY_NUMBER,
  UPDATE_BIKE_INSURANCE_PREMIUM_AMOUNT,
} from '../../redux/actions/types';
import {
  GLOBAL_FONT_FAMILY,
  INSURANCE_PAY_TYPE,
  TYPES_OF_INSURANCE,
} from '../../helpers/utils';
import {globalStyles} from '../../helpers/globalStyles';
import Icon from 'react-native-vector-icons/Feather';

const BikeInsurancePolicyDetails = ({onNext}) => {
  const {
    insuranceProvider,
    insuranceCoverTypeIndex,
    policyNumber,
    insurancePrice,
    insurancePayTypeIndex,
  } = useSelector(state => getBikeInsurancePolicyDetailsReselector(state));
  const [errorAmount, setErrorAmount] = useState('');
  const dispatch = useDispatch();

  const handleInsuranceProviderChange = (data) => {
    dispatch({
      type: UPDATE_BIKE_INDURANCE_PROVIDER,
      payload: data,
    });
  };

  const handleInsuranceCoverTypeChange = index => {
    dispatch({
      type: UPDATE_BIKE_INSURANCE_COVER_TYPE,
      payload: index,
    });
  };

  const handlePolicyNumberChange = (attrName, value) => {
    dispatch({
      type: UPDATE_BIKE_INSURANCE_POLICY_NUMBER,
      payload: value,
    });
  };

  const handleInsurancePriceChange = (attrName, value) => {
    if (parseFloat(value) > 0) {
      dispatch({
        type: UPDATE_BIKE_INSURANCE_PREMIUM_AMOUNT,
        payload: value,
      });
    } else {
      setErrorAmount('Entered invalid amount');
    }
  };

  const handleInsurancePayTypeIndexChange = index => {
    dispatch({
      type: UPDATE_BIKE_INSURANCE_PAY_TYPE,
      payload: index,
    });
  };

  const getYearlyPremium = () => {
    return insurancePrice === '' ? 0 : parseFloat(insurancePrice) * 12;
  };

  const yearlyPremium = getYearlyPremium();

  return (
      <View style={styles.aist}>
        <Text style={styles.aistHeading}>More policy details</Text>
        <Text style={styles.aistSubHeading}>Please provide us more details, and
          help to serve you better and create a great experience.</Text>
        <InsuranceProviderSelect
            category="Motor"
            subCategory="Car"//"Motorbike"
            data={insuranceProvider}
            onChange={handleInsuranceProviderChange}
        />
        <RadioGroupWithTitle
            title={'Type of insurance cover'}
            style={globalStyles.mt28}
            data={TYPES_OF_INSURANCE}
            selectedIndex={insuranceCoverTypeIndex}
            onChange={handleInsuranceCoverTypeChange}
        />
        <FloatingLabelTextInput
            value={policyNumber}
            attrName={'policyNumber'}
            title={'Policy Number'}
            textInputContainerStyle={globalStyles.mt15}
            isValid={null}
            updateMasterState={handlePolicyNumberChange}
        />
        <RadioGroupWithTitle
            title="How you pay for your insurance?"
            style={globalStyles.mt28}
            data={INSURANCE_PAY_TYPE}
            selectedIndex={insurancePayTypeIndex}
            onChange={handleInsurancePayTypeIndexChange}
        />
        {
          errorAmount !== '' && (
              <View style={[
                globalStyles.fdr,
                globalStyles.aic,
                {marginLeft: 60, marginBottom: 5}]}>
                <Icon name="warning-outline" size={20} color={'#DB4747'}/>
                <Text style={styles.errorText}>{errorAmount}</Text>
              </View>
          )
        }
        {
          insurancePayTypeIndex === -1 && (
              <FloatingLabelTextInput
                  attrName="insurancePrice"
                  title="Insurance premium (£)"
                  textInputContainerStyle={globalStyles.mt15}
                  keyboardType={'numeric'}
                  otherTextInputProps={{
                    maxLength: 10,
                  }}
                  value={insurancePrice}
                  disablePaste={true}
                  updateMasterState={handleInsurancePriceChange}
              />
          )
        }
        {
          insurancePayTypeIndex === 0 && (
              <View>
                <FloatingLabelTextInput
                    attrName="insurancePrice"
                    title="Your Monthly premium (£)"
                    textInputContainerStyle={globalStyles.mt15}
                    keyboardType={'numeric'}
                    otherTextInputProps={{
                      maxLength: 10,
                    }}
                    value={insurancePrice}
                    disablePaste={true}
                    updateMasterState={handleInsurancePriceChange}
                />
                <View style={[
                  globalStyles.fdr,
                  globalStyles.mt8,
                  globalStyles.mh10,
                  globalStyles.aic]}>
                  <Icon name="info" size={14} color="rgb(102, 102, 102)"/>
                  <Text style={[
                    globalStyles.ml10,
                    {color: 'rgb(102, 102, 102)'}]}>Based on this your yearly
                    premium will be: £{yearlyPremium}</Text>
                </View>
              </View>
          )
        }
        {
          insurancePayTypeIndex === 1 && (
              <View>
                <FloatingLabelTextInput
                    attrName="insurancePrice"
                    title="Your Yearly premium (£)"
                    textInputContainerStyle={globalStyles.mt15}
                    keyboardType={'numeric'}
                    otherTextInputProps={{
                      maxLength: 10,
                    }}
                    value={insurancePrice}
                    disablePaste={true}
                    updateMasterState={handleInsurancePriceChange}
                />
                <View style={[
                  globalStyles.fdr,
                  globalStyles.mt8,
                  globalStyles.mh10,
                  globalStyles.aic]}>
                  <Icon name="info" size={14} color="rgb(102, 102, 102)"/>
                  <Text style={[
                    globalStyles.ml10,
                    {color: 'rgb(102, 102, 102)'}]}>Based on this your yearly
                    premium will be: £{insurancePrice === '' ?
                        0 :
                        insurancePrice}</Text>
                </View>
              </View>
          )
        }
        <Button
            text={'Continue'}
            buttonStyle={styles.aistButton}
            onPress={onNext}
        />
        <Pressable onPress={onNext}>
          <Text style={styles.aistAnchorText}>Skip this step</Text>
        </Pressable>
      </View>
  );
};

const styles = StyleSheet.create({
  // aist - Add insurance screen three
  aist: {
    marginTop: 40,
  },
  aistHeading: {
    fontFamily: GLOBAL_FONT_FAMILY.Medium,
    fontSize: 20,
    lineHeight: 24,
    color: '#222222',
  },
  aistSubHeading: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 15,
    lineHeight: 19,
    color: '#000000',
    marginTop: 10,
    marginBottom: 30,
  },
  aistButton: {
    width: '100%',
    alignSelf: 'center',
    marginTop: 25,
  },
  aistAnchorText: {
    fontFamily: GLOBAL_FONT_FAMILY.SemiBold,
    fontSize: 15,
    lineHeight: 24,
    // color: Platform.OS === 'ios' ? '#019ae8' : '#8660a5',
    color: 'rgb(9, 51, 82)',
    textAlign: 'center',
    marginTop: 22,
    marginBottom: 15,
  },
});

export {BikeInsurancePolicyDetails};
