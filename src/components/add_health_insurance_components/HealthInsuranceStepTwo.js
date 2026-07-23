import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {
  GLOBAL_FONT_FAMILY,
  HEALTH_INSURANCE_COVER_TYPE,
  HEALTH_INSURANCE_RENEWAL_TYPE,
} from '../../helpers/utils';
import {
  Button,
  FloatingLabelTextInput,
  InsuranceProviderSelect,
  RadioGroupWithTitle,
} from '../index';
import PropTypes from 'prop-types';
import {useDispatch, useSelector} from 'react-redux';
import {getMoreHealthPolicyDetailsReselector} from '../../redux/selectors';
import {globalStyles} from '../../helpers/globalStyles';
import Icon from 'react-native-vector-icons/Feather';

const HealthInsuranceStepTwo = ({onNext}) => {
  const {
    insuranceProvider,
    insuranceCoverTypeIndex,
    insuranceRenewalTypeIndex,
    policyNumber,
    insurancePrice,
  } = useSelector(state => getMoreHealthPolicyDetailsReselector(state));
  const dispatch = useDispatch();

  const handleInsuranceProviderChange = data => {
    dispatch({
      type: 'update_health_insurance_provider',
      payload: data,
    });
  };

  const handleHealthInsuranceCoverIndexChange = index => {
    dispatch({
      type: 'update_health_insurance_cover_type_index',
      payload: index,
    });
  };

  const handleHealthInsuranceRenewalIndexChange = index => {
    dispatch({
      type: 'update_health_insurance_renewal_type_index',
      payload: index,
    });
  };

  const handlePolicyNumberChange = (attrName, value) => {
    dispatch({
      type: 'update_health_insurance_policy_number',
      payload: value,
    });
  };

  const handleInsurancePriceChange = (attrName, value) => {
    dispatch({
      type: 'update_health_insurance_price',
      payload: value,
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
            category="Health"
            subCategory="Health"
            data={insuranceProvider}
            onChange={handleInsuranceProviderChange}
        />
        <RadioGroupWithTitle
            title="Choose the type of cover"
            style={globalStyles.mt28}
            data={HEALTH_INSURANCE_COVER_TYPE}
            selectedIndex={insuranceCoverTypeIndex}
            onChange={handleHealthInsuranceCoverIndexChange}
        />
        <FloatingLabelTextInput
            attrName="policyNumber"
            title="Policy Number"
            textInputContainerStyle={globalStyles.mt20}
            keyboardType={'default'}
            value={policyNumber}
            updateMasterState={handlePolicyNumberChange}
        />
        {/* <Text style={styles.aistSubListing}>How you pay for your
          insurance?</Text> */}
        <RadioGroupWithTitle
            title="How you pay for your insurance?"
            style={globalStyles.mt28}
            data={HEALTH_INSURANCE_RENEWAL_TYPE}
            selectedIndex={insuranceRenewalTypeIndex}
            onChange={handleHealthInsuranceRenewalIndexChange}
        />
        {
          insuranceRenewalTypeIndex === 0 && (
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
          insuranceRenewalTypeIndex === 1 && (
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
  // aist - Add insurance screen One
  aist: {
    marginTop: 40,
  },
  aistHeading: {
    fontFamily: GLOBAL_FONT_FAMILY.HEADING.Medium,
    fontSize: 20,
    lineHeight: 24,
    color: '#222222',
  },
  aistSubHeading: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 15,
    lineHeight: 19,
    color: '#000000',
    marginTop: 15,
    //   marginLeft: 5,
    marginBottom: 30,
  },
  aistSubListing: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 15,
    lineHeight: 19,
    color: '#000000',
    marginTop: 25,
    marginBottom: 6,
  },
  aistButton: {
    marginTop: 30,
  },
  aistAnchorText: {
    fontFamily: GLOBAL_FONT_FAMILY.SemiBold,
    fontSize: 15,
    lineHeight: 24,
    // color: Platform.OS === 'ios' ? '#019ae8' : '#8660a5',
    color: 'rgb(9, 51, 82)',
    textAlign: 'center',
    marginTop: 30,
    marginBottom: 15,
  },
  policyNumberTextView: {
    marginTop: 15,
  },
});

HealthInsuranceStepTwo.propTypes = {
  onNext: PropTypes.func,
};

export {HealthInsuranceStepTwo};
