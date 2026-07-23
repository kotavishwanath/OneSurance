import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {
  Button,
  FloatingLabelTextInput,
  InsuranceProviderSelect,
  RadioGroupWithTitle,
} from '../index';
import {
  GLOBAL_FONT_FAMILY,
  INSURANCE_PAY_TYPE,
  MORTGAGE_TYPES,
} from '../../helpers/utils';
import {globalStyles} from '../../helpers/globalStyles';
import {
  UPDATE_MORTGAGE_INFORMATION_INTEREST_RATE,
  UPDATE_MORTGAGE_INFORMATION_POLICY_NUMBER,
  UPDATE_MORTGAGE_INFORMATION_PREMIUM_AMOUNT,
  UPDATE_MORTGAGE_INFORMATION_PROVIDER,
  UPDATE_MORTGAGE_INFORMATION_TYPE,
  UPDATE_MORTGAGE_INSURANCE_PAY_TYPE,
} from '../../redux/actions/types';
import Icon from 'react-native-vector-icons/Feather';

// const MORTGAGE_TYPES = [
//     'Fixed',
//     'Variable',
// ];

const MortgagePolicyDetails = ({onNext}) => {
  const {
    address,
    insuranceProvider,
    insuranceTypeIndex,
    policyNumber,
    interestRate,
    premiumAmount,
    premiumFrequency,
  } = useSelector(state => state.addMortgageInformation);
  const dispatch = useDispatch();

  const handleMortgageInformationTypeChange = index => {
    dispatch({
      type: UPDATE_MORTGAGE_INFORMATION_TYPE,
      payload: index,
    });
  };

  const handleMortgageInformationProviderChange = (data) => {
    dispatch({
      type: UPDATE_MORTGAGE_INFORMATION_PROVIDER,
      payload: data,
    });
  };

  const handleMortgagePolicyNumberChange = (attrName, value) => {
    dispatch({
      type: UPDATE_MORTGAGE_INFORMATION_POLICY_NUMBER,
      payload: value,
    });
  };

  const handleMortgageInterestRate = async (attrName, value) => {
    // const copiedContent = await Clipboard.getString();
    // console.log("content "+ copiedContent);
    // if (copiedContent === '' ) return;
    // console.log("IS PASTED: "+ isPasted);
    dispatch({
      type: UPDATE_MORTGAGE_INFORMATION_INTEREST_RATE,
      payload: value,
    });
  };

  const handleMortgageInsurancePriceChange = (attrName, value) => {
    dispatch({
      type: UPDATE_MORTGAGE_INFORMATION_PREMIUM_AMOUNT,
      payload: value,
    });
  };

  const handleInsurancePayTypeIndexChange = index => {
    dispatch({
      type: UPDATE_MORTGAGE_INSURANCE_PAY_TYPE,
      payload: index,
    });
  };

  const getYearlyPremium = () => {
    return premiumAmount === '' ? 0 : parseFloat(premiumAmount) * 12;
  };

  const yearlyPremium = getYearlyPremium();
  return (
      <View style={styles.aist}>
        <Text style={styles.aistHeading}>Mortgage details</Text>
        <Text style={styles.aistSubHeading}>Please provide us more details, and
          help to serve you better and create a great experience.</Text>
        <Text style={[
          styles.aistSubHeading,
          {
            fontFamily: GLOBAL_FONT_FAMILY.Bold,
            marginTop: 8,
          }]}>{address}</Text>
        <View style={{marginTop: 21}}>
          <InsuranceProviderSelect
              category="Property"
              subCategory="Home"
              data={insuranceProvider}
              onChange={handleMortgageInformationProviderChange}
          />
        </View>
        <View style={{marginTop: 15}}>
          <FloatingLabelTextInput
              attrName="policyNumber"
              title="Mortgage policy number"
              keyboardType={'default'}
              value={policyNumber}
              isValid={null}
              otherTextInputProps={{
                maxLength: 13,
              }}
              updateMasterState={handleMortgagePolicyNumberChange}
          />
        </View>
        <View style={{marginTop: 2}}>
          <RadioGroupWithTitle
              title={'Mortgage Type'}
              style={globalStyles.mv20}
              data={MORTGAGE_TYPES}
              selectedIndex={insuranceTypeIndex}
              onChange={handleMortgageInformationTypeChange}
          />
        </View>
        <View style={{marginTop: 0, width: '70%'}}>
          <FloatingLabelTextInput
              attrName="interestRate"
              title="Interest rate"
              keyboardType={'numeric'}
              value={interestRate}
              editable={false}
              otherTextInputProps={{
                maxLength: 6,
              }}
              disablePaste={true}
              updateMasterState={handleMortgageInterestRate}
          />
        </View>
        {/* <View style={{marginTop: 15}}>
          <FloatingLabelTextInput
              attrName="premiumAmount"
              title="Mortgage monthly premium"
              keyboardType={'numeric'}
              value={premiumAmount}
              otherTextInputProps={{
                maxLength: 10,
              }}
              disablePaste={true}
              updateMasterState={handleMortgageInsurancePriceChange}
          />
        </View> */}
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
                    updateMasterState={handleMortgageInsurancePriceChange}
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
                    updateMasterState={handleMortgageInsurancePriceChange}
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
                    premium will be: £{premiumAmount === '' ?
                        0 :
                        premiumAmount}</Text>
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
    color: 'rgb(34,34,34)',
  },
  aistSubHeading: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 15,
    color: 'rgb(0,0,0)',
    marginTop: 15,
  },
  aisoTextInputWrapperRightButton: {
    width: '100%',
    alignSelf: 'center',
  },
  continueButton: {
    marginTop: 30,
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

export {MortgagePolicyDetails};
