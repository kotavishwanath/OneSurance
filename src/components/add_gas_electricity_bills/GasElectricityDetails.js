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
  UTILITY_ECONOMY_METER_TYPES,
  UTILITY_ENERGY_USE,
  UTILITY_METER_TYPES,
  UTILITY_PAYMENT_MODE,
  UTILITY_TYPES,
} from '../../helpers/utils';
import {
  UPDATE_ELECTRICITY_USAGE,
  UPDATE_GAS_ELECTRICITY_AMOUNT,
  UPDATE_GAS_ELECTRICITY_ECONOMY_METER,
  UPDATE_GAS_ELECTRICITY_ENERGY_USE,
  UPDATE_GAS_ELECTRICITY_METER,
  UPDATE_GAS_ELECTRICITY_PAY_MODE,
  UPDATE_GAS_ELECTRICITY_PROVIDER,
  UPDATE_GAS_ELECTRICITY_TYPE,
  UPDATE_GAS_USAGE,
  UPDATE_NUMBER_OF_BEDROOMS,
  UPDATE_NUMBER_OF_PEOPLE,
} from '../../redux/actions/types';
import {globalStyles} from '../../helpers/globalStyles';

const GasElectricityDetails = ({onNext}) => {
  const {
    // insuranceProvider,
    // contents,
    // premiumAmount,
    // premiumFrequency,
    // policyNumber,
    utilityType,
    insuranceProvider,
    meterType,
    economyMeter,
    payMode,
    premiumAmount,
    energyUse,
    gasUsage,
    electricityUsage,
    numberOfBedrooms,
    numberOfPeople,
  } = useSelector(state => state.addGasElectricityBills);
  const dispatch = useDispatch();

  console.log('Energy Usage:' + energyUse);

  const handleUtilityTypeChange = (data) => {
    dispatch({
      type: UPDATE_GAS_ELECTRICITY_TYPE,
      payload: data,
    });
  };

  const handleInsuranceProviderChange = (data) => {
    dispatch({
      type: UPDATE_GAS_ELECTRICITY_PROVIDER,
      payload: data,
    });
  };

  const handleUtilityMeterTypeChange = (data) => {
    dispatch({
      type: UPDATE_GAS_ELECTRICITY_METER,
      payload: data,
    });
  };

  const handleUtilityEconomyMeterTypeChange = (data) => {
    dispatch({
      type: UPDATE_GAS_ELECTRICITY_ECONOMY_METER,
      payload: data,
    });
  };

  const handleUtilityPaymentModeChange = (data) => {
    dispatch({
      type: UPDATE_GAS_ELECTRICITY_PAY_MODE,
      payload: data,
    });
  };

  const handlePolicyNumberChange = (attrName, value) => {
    dispatch({
      type: UPDATE_HOME_INSURANCE_POLICY_NUMBER,
      payload: value,
    });
  };

  const handleUtilityBillsAmountChange = (attrName, value) => {
    dispatch({
      type: UPDATE_GAS_ELECTRICITY_AMOUNT,
      payload: value,
    });
  };

  const handleUtilityEnergyUseChange = (data) => {
    dispatch({
      type: UPDATE_GAS_ELECTRICITY_ENERGY_USE,
      payload: data,
    });
  };

  const handleUtilityGasUsageChange = (attrName, value) => {
    dispatch({
      type: UPDATE_GAS_USAGE,
      payload: value,
    });
  };

  const handleUtilityElectricityUsageChange = (attrName, value) => {
    dispatch({
      type: UPDATE_ELECTRICITY_USAGE,
      payload: value,
    });
  };

  const handleNumberOfBedRoomsChange = (attrName, value) => {
    dispatch({
      type: UPDATE_NUMBER_OF_BEDROOMS,
      payload: value,
    });
  };

  const handleNumberOfPeopleChange = (attrName, value) => {
    dispatch({
      type: UPDATE_NUMBER_OF_PEOPLE,
      payload: value,
    });
  };

  const getYearlyPremium = () => {
    return premiumAmount === '' ? 0 : parseFloat(premiumAmount) * 12;
  };

  const yearlyPremium = getYearlyPremium();

  return (
      <View style={styles.aist}>
        <Text style={styles.aistHeading}>Utility Details</Text>
        <InsuranceProviderSelect
            category="Utilities"
            subCategory="GasAndElectricity"
            data={insuranceProvider}
            onChange={handleInsuranceProviderChange}
        />
        <RadioGroupWithTitle
            title={'Utility Type'}
            style={globalStyles.mv20}
            data={UTILITY_TYPES}
            selectedIndex={utilityType}
            onChange={handleUtilityTypeChange}
        />
        <RadioGroupWithTitle
            title={'What type of meter do you have?'}
            style={globalStyles.mb5}
            data={UTILITY_METER_TYPES}
            selectedIndex={meterType}
            onChange={handleUtilityMeterTypeChange}
        />
        <View
            style={[
              globalStyles.fdr,
              globalStyles.mh20,
              globalStyles.aic,
            ]}
        >
          <Icon name="info" size={14} color="rgb(102, 102, 102)"/>
          <Text
              style={[
                globalStyles.ml10,
                {color: 'rgb(102, 102, 102)'},
              ]}
          >If you aren't sure what type of meter you have, just select
            Standard.</Text>
        </View>
        <RadioGroupWithTitle
            title={'What type of Economy meter do you have?'}
            style={globalStyles.mt25}
            data={UTILITY_ECONOMY_METER_TYPES}
            selectedIndex={economyMeter}
            onChange={handleUtilityEconomyMeterTypeChange}
        />
        <View
            style={[
              globalStyles.fdr,
              globalStyles.mh20,
              globalStyles.aic,
              globalStyles.mt10,
            ]}
        >
          <Icon name="info" size={14} color="rgb(102, 102, 102)"/>
          <Text
              style={[
                globalStyles.ml10,
                {color: 'rgb(102, 102, 102)'},
              ]}
          >If you aren’t sure what type of meter you have, just select Economy
            7</Text>
        </View>
        <RadioGroupWithTitle
            title={'How do you currently pay for your energy?'}
            style={globalStyles.mt25}
            data={UTILITY_PAYMENT_MODE}
            selectedIndex={payMode}
            onChange={handleUtilityPaymentModeChange}
        />
        {
          payMode !== -1 && (
              <>
                <FloatingLabelTextInput
                    attrName="premiumAmount"
                    title="Your Monthly Bill (£)"
                    value={premiumAmount}
                    textInputContainerStyle={globalStyles.mt15}
                    keyboardType={'numeric'}
                    otherTextInputProps={{maxLength: 10}}
                    disablePaste={true}
                    updateMasterState={handleUtilityBillsAmountChange}
                />
                <View
                    style={[
                      globalStyles.fdr,
                      globalStyles.mh20,
                      globalStyles.aic,
                      globalStyles.mt10,
                    ]}
                >
                  <Icon name="info" size={14} color="rgb(102, 102, 102)"/>
                  <Text
                      style={[
                        globalStyles.ml10,
                        {color: 'rgb(102, 102, 102)'},
                      ]}
                  >Based on this your yearly bill will be:
                    £{yearlyPremium}</Text>
                </View>
              </>
          )
        }
        <RadioGroupWithTitle
            title={'How much energy do you use? '}
            style={globalStyles.mt25}
            data={UTILITY_ENERGY_USE}
            selectedIndex={energyUse}
            onChange={handleUtilityEnergyUseChange}
        />
        {
          energyUse === 0 && (
              <>
                <Text style={styles.propertyTitleText}>Tell us about your
                  property</Text>
                <FloatingLabelTextInput
                    attrName="numberOfBedrooms"
                    title="Number of Bedrooms"
                    value={numberOfBedrooms}
                    textInputContainerStyle={globalStyles.mt15}
                    keyboardType={'numeric'}
                    otherTextInputProps={{
                      maxLength: 10,
                    }}
                    disablePaste={true}
                    updateMasterState={handleNumberOfBedRoomsChange}
                />
                <FloatingLabelTextInput
                    attrName="numberOfPeople"
                    title="Number of People"
                    value={numberOfPeople}
                    textInputContainerStyle={globalStyles.mt15}
                    keyboardType={'numeric'}
                    otherTextInputProps={{
                      maxLength: 10,
                    }}
                    disablePaste={true}
                    updateMasterState={handleNumberOfPeopleChange}
                />
              </>
          )
        }
        {
          (energyUse === 1 && utilityType === 0) && (
              <>
                <FloatingLabelTextInput
                    attrName="gasUsage"
                    title="kWh for Gas Usage"
                    value={gasUsage}
                    textInputContainerStyle={globalStyles.mt15}
                    keyboardType={'numeric'}
                    otherTextInputProps={{
                      maxLength: 10,
                    }}
                    disablePaste={true}
                    updateMasterState={handleUtilityGasUsageChange}
                />
                <FloatingLabelTextInput
                    attrName="electricityUsage"
                    title="kWh for Electricity Usage"
                    value={electricityUsage}
                    textInputContainerStyle={globalStyles.mt15}
                    keyboardType={'numeric'}
                    otherTextInputProps={{
                      maxLength: 10,
                    }}
                    disablePaste={true}
                    updateMasterState={handleUtilityElectricityUsageChange}
                />
              </>
          )
        }
        {
          (energyUse === 1 && utilityType === 1) && (
              <>
                <FloatingLabelTextInput
                    attrName="electricityUsage"
                    title="kWh for Electricity Usage"
                    value={electricityUsage}
                    textInputContainerStyle={globalStyles.mt15}
                    keyboardType={'numeric'}
                    otherTextInputProps={{
                      maxLength: 10,
                    }}
                    disablePaste={true}
                    updateMasterState={handleUtilityElectricityUsageChange}
                />
              </>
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
    marginBottom: 16,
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
  propertyTitleText: {
    marginTop: 25,
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 15,
    lineHeight: 19,
    color: 'rgb(0, 0, 0)',
  },
});

export {GasElectricityDetails};
