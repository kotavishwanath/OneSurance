import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {
  Button,
  FloatingLabelTextInput,
  InsuranceProviderSelect,
} from '../index';
import {CheckboxGroupWithTitle} from '../checkbox_group_with_title/CheckboxGroupWithTitle';
import {
  GLOBAL_FONT_FAMILY,
  UTILITY_BROADBAND_SERVICES,
} from '../../helpers/utils';
import {
  UPDATE_BROADBAND_BILLS_AMOUNT,
  UPDATE_BROADBAND_BILLS_PROVIDER,
  UPDATE_BROADBAND_BILLS_SERVICES,
} from '../../redux/actions/types';
import {globalStyles} from '../../helpers/globalStyles';

const BroadbandBillsDetails = ({onNext}) => {
  const {
    services,
    insuranceProvider,
    amount,
  } = useSelector(state => state.addBroadbanBills);
  const dispatch = useDispatch();

  const handleBroadbandServicesChange = indexs => {
    dispatch({
      type: UPDATE_BROADBAND_BILLS_SERVICES,
      payload: indexs,
    });
  };

  const handleInsuranceProviderChange = (data) => {
    dispatch({
      type: UPDATE_BROADBAND_BILLS_PROVIDER,
      payload: data,
    });
  };

  const handleBroadbandBillsAmountChange = (attrName, data) => {
    dispatch({
      type: UPDATE_BROADBAND_BILLS_AMOUNT,
      payload: data,
    });
  };

  const getYearlyPremium = () => {
    return amount === '' ? 0 : parseFloat(amount) * 12;
  };

  const yearlyPremium = getYearlyPremium();

  const isButtonDisabled = (services.length > 0 && insuranceProvider != null) ||
      (services.length == 0 && insuranceProvider == null);//remainderFrequency.length > 0 && renewalDate !== null;

  return (
      <View style={styles.aist}>
        <Text style={styles.aistHeading}>Broadband Details</Text>
        <InsuranceProviderSelect
            category="Utilities"
            subCategory="Broadband"
            data={insuranceProvider}
            onChange={handleInsuranceProviderChange}
        />
        <Text style={styles.bottomTitleText}>Other services in your
          household</Text>
        <CheckboxGroupWithTitle
            data={UTILITY_BROADBAND_SERVICES}
            selectedIndexes={services}
            onChange={handleBroadbandServicesChange}
        />
        {
          services.includes(3) && (
              <FloatingLabelTextInput
                  attrName="amount"
                  title="Your Mobile Number"
                  keyboardType={'default'}
                  value={amount}
                  textInputContainerStyle={globalStyles.mt15}
                  keyboardType={'numeric'}
                  otherTextInputProps={{
                    maxLength: 10,
                  }}
                  disablePaste={true}
                  updateMasterState={handleBroadbandBillsAmountChange}
              />
          )
        }
        <FloatingLabelTextInput
            attrName="amount"
            title="Your Monthly Bill (£)"
            keyboardType={'default'}
            value={amount}
            textInputContainerStyle={globalStyles.mt15}
            keyboardType={'numeric'}
            otherTextInputProps={{
              maxLength: 10,
            }}
            disablePaste={true}
            updateMasterState={handleBroadbandBillsAmountChange}
        />
        <View style={styles.continueButton}>
          <Button
              buttonStyle={styles.aisoTextInputWrapperRightButton}
              text={'Continue'}
              disabled={!isButtonDisabled}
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
  bottomTitleText: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 15,
    lineHeight: 24,
    color: '#333333',
    marginTop: 25,
    marginBottom: 6,
  },
});

export {BroadbandBillsDetails};
