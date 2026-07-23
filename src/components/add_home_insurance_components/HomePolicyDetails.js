import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import Icon from 'react-native-vector-icons/Feather';
import {
  Button,
  FloatingLabelTextInput,
  InsuranceProviderSelect,
  RadioGroupWithTitle,
} from '../index';
import {
  GLOBAL_FONT_FAMILY,
  HOME_INSURANCE_TYPES,
  INSURANCE_PAY_TYPE,
} from '../../helpers/utils';
import {
  UPDATE_HOME_INSURANCE_INTEREST_RATE,
  UPDATE_HOME_INSURANCE_PAY_TYPE,
  UPDATE_HOME_INSURANCE_POLICY_NUMBER,
  UPDATE_HOME_INSURANCE_PREMIUM_AMOUNT,
  UPDATE_HOME_INSURANCE_PROVIDER,
  UPDATE_HOME_INSURANCE_TYPE,
} from '../../redux/actions/types';
import {globalStyles} from '../../helpers/globalStyles';

const HomePolicyDetails = ({onNext}) => {
  const {
    insuranceProvider,
    contents,
    premiumAmount,
    premiumFrequency,
    policyNumber,
  } = useSelector(state => state.addHomeInsurance);
  const dispatch = useDispatch();

  const handleHomeInsuranceTypeChange = index => {
    dispatch({
      type: UPDATE_HOME_INSURANCE_TYPE,
      payload: index,
    });
  };

  const handleInsuranceProviderChange = (data) => {
    dispatch({
      type: UPDATE_HOME_INSURANCE_PROVIDER,
      payload: data,
    });
  };

  const handlePolicyNumberChange = (attrName, value) => {
    dispatch({
      type: UPDATE_HOME_INSURANCE_POLICY_NUMBER,
      payload: value,
    });
  };

  const handleInsurancePriceChange = (attrName, value) => {
    dispatch({
      type: UPDATE_HOME_INSURANCE_PREMIUM_AMOUNT,
      payload: value,
    });
  };

  const handleMortgageInterestRate = (attrName, value) => {
    dispatch({
      type: UPDATE_HOME_INSURANCE_INTEREST_RATE,
      payload: value,
    });
  };

  const handleInsurancePayTypeIndexChange = index => {
    dispatch({
      type: UPDATE_HOME_INSURANCE_PAY_TYPE,
      payload: index,
    });
  };

  const getYearlyPremium = () => {
    return premiumAmount === '' ? 0 : parseFloat(premiumAmount) * 12;
  };

  const yearlyPremium = getYearlyPremium();

  console.log(premiumAmount);

  return (
      <View style={styles.aist}>
        <Text style={styles.aistHeading}>Policy address</Text>
        <View style={{marginTop: 7}}>
          <RadioGroupWithTitle
              title={'Type of Home insurance'}
              style={globalStyles.mv20}
              data={HOME_INSURANCE_TYPES}
              selectedIndex={contents}
              onChange={handleHomeInsuranceTypeChange}
          />
        </View>
        <InsuranceProviderSelect
            category="Property"
            subCategory="Home"
            data={insuranceProvider}
            onChange={handleInsuranceProviderChange}
        />
        <FloatingLabelTextInput
            attrName="policyNumber"
            title="Policy number"
            keyboardType={'default'}
            value={policyNumber}
            textInputContainerStyle={globalStyles.mt15}
            isValid={null}
            otherTextInputProps={{
              maxLength: 13,
            }}
            updateMasterState={handlePolicyNumberChange}
        />
        <RadioGroupWithTitle
            title="How you pay for your insurance?"
            style={globalStyles.mt25}
            data={INSURANCE_PAY_TYPE}
            selectedIndex={premiumFrequency}
            onChange={handleInsurancePayTypeIndexChange}
        />
        {
          premiumFrequency === 0 && (
              <View>
                <FloatingLabelTextInput
                    attrName="premiumAmount"
                    title="Your Monthly premium (£)"
                    textInputContainerStyle={globalStyles.mt15}
                    keyboardType={'numeric'}
                    otherTextInputProps={{
                      maxLength: 10,
                    }}
                    value={premiumAmount}
                    disablePaste={true}
                    updateMasterState={handleInsurancePriceChange}
                />
                <View
                    style={[
                      globalStyles.fdr,
                      globalStyles.mt8,
                      globalStyles.mh10,
                      globalStyles.aic,
                    ]}
                >
                  <Icon name="info" size={14} color="rgb(102, 102, 102)"/>
                  <Text
                      style={[
                        globalStyles.ml10,
                        {color: 'rgb(102, 102, 102)'},
                      ]}
                  >Based on this your yearly premium will be:
                    £{yearlyPremium}</Text>
                </View>
              </View>
          )
        }
        {
          premiumFrequency === 1 && (
              <View>
                <FloatingLabelTextInput
                    attrName="premiumAmount"
                    title="Your Yearly premium (£)"
                    textInputContainerStyle={globalStyles.mt15}
                    keyboardType={'numeric'}
                    otherTextInputProps={{
                      maxLength: 10,
                    }}
                    value={premiumAmount}
                    disablePaste={true}
                    updateMasterState={handleInsurancePriceChange}
                />
                <View
                    style={[
                      globalStyles.fdr,
                      globalStyles.mt8,
                      globalStyles.mh10,
                      globalStyles.aic,
                    ]}
                >
                  <Icon name="info" size={14} color="rgb(102, 102, 102)"/>
                  <Text
                      style={[
                        globalStyles.ml10,
                        {color: 'rgb(102, 102, 102)'},
                      ]}
                  >Based on this your yearly premium will be: £{premiumAmount ??
                  0}</Text>
                </View>
              </View>
          )
        }
        <View style={styles.continueButton}>
          <Button
              buttonStyle={styles.aisoTextInputWrapperRightButton}
              text={'Continue'}
              disabled={false}
              onPress={onNext}
          />
        </View>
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
    color: 'rgb(34,34,34)',
  },
  aistSubHeading: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 15,
    lineHeight: 24,
    color: 'rgb(0,0,0)',
    marginTop: 23,
  },
  aisoTextInputWrapperRightButton: {
    width: '100%',
    alignSelf: 'center',
  },
  continueButton: {
    marginTop: 25,
  },
  aistAnchorText: {
    fontFamily: GLOBAL_FONT_FAMILY.SemiBold,
    fontSize: 15,
    lineHeight: 24,
    color: 'rgb(9, 51, 82)',
    textAlign: 'center',
    marginTop: 30,
    marginBottom: 15,
  },
});

export {HomePolicyDetails};
