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
import {CheckboxGroupWithTitle} from '../checkbox_group_with_title/CheckboxGroupWithTitle';
import {
  BUILDING_TYPE,
  GLOBAL_FONT_FAMILY,
  HOME_EMERGENCY_POLICY_COVERS,
  HOME_EMERGENCY_POLICY_TYPES,
  INSURANCE_PAY_TYPE,
} from '../../helpers/utils';
import {
  UPDATE_HOME_EMERGENCY_BUILDING_TYPE,
  UPDATE_HOME_EMERGENCY_PAY_TYPE,
  UPDATE_HOME_EMERGENCY_POLICY_COVERS,
  UPDATE_HOME_EMERGENCY_POLICY_NUMBER,
  UPDATE_HOME_EMERGENCY_POLICY_TYPE,
  UPDATE_HOME_EMERGENCY_PREMIUM_AMOUNT,
  UPDATE_HOME_EMERGENCY_PROVIDER,
} from '../../redux/actions/types';
import {globalStyles} from '../../helpers/globalStyles';

const HomeEmergencyPolicyDetails = ({onNext}) => {
  const {
    policyType,
    buildingType,
    insuranceProvider,
    policyNumber,
    policyCover,
    premiumFrequency,
    premiumAmount,
  } = useSelector(state => state.addHomeEmergency);
  const dispatch = useDispatch();

  const handleHomeEmergencyPolicyTypeChange = index => {
    dispatch({
      type: UPDATE_HOME_EMERGENCY_POLICY_TYPE,
      payload: index,
    });
  };

  const handleInsuranceProviderChange = (data) => {
    dispatch({
      type: UPDATE_HOME_EMERGENCY_PROVIDER,
      payload: data,
    });
  };

  const handlePolicyNumberChange = (attrName, value) => {
    dispatch({
      type: UPDATE_HOME_EMERGENCY_POLICY_NUMBER,
      payload: value,
    });
  };

  const handleInsurancePriceChange = (attrName, value) => {
    dispatch({
      type: UPDATE_HOME_EMERGENCY_PREMIUM_AMOUNT,
      payload: value,
    });
  };

  const handlePolicyCovers = indexes => {
    dispatch({
      type: UPDATE_HOME_EMERGENCY_POLICY_COVERS,
      payload: indexes,
    });
  };

  const handleBuildingTypeChange = data => {
    dispatch({
      type: UPDATE_HOME_EMERGENCY_BUILDING_TYPE,
      payload: data,
    });
  };

  const handleInsurancePayTypeIndexChange = index => {
    dispatch({
      type: UPDATE_HOME_EMERGENCY_PAY_TYPE,
      payload: index,
    });
  };

  const getYearlyPremium = () => {
    return premiumAmount === '' ? 0 : parseFloat(premiumAmount) * 12;
  };

  const yearlyPremium = getYearlyPremium();

  return (
      <View style={styles.aist}>
        <Text style={styles.aistHeading}>Policy Details</Text>
        <View style={{marginTop: 7}}>
          <RadioGroupWithTitle
              title={'Which policy you need?'}
              style={globalStyles.mv20}
              data={HOME_EMERGENCY_POLICY_TYPES}
              selectedIndex={policyType}
              onChange={handleHomeEmergencyPolicyTypeChange}
          />
        </View>
        <View style={{marginTop: 7}}>
          <RadioGroupWithTitle
              title={'What type of building you are covered for?'}
              style={globalStyles.mv20}
              data={BUILDING_TYPE}
              selectedIndex={buildingType}
              onChange={handleBuildingTypeChange}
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
        <>
          <Text style={styles.bottomTitleText}>Your home emergency policy
            covers:</Text>
          <CheckboxGroupWithTitle
              data={HOME_EMERGENCY_POLICY_COVERS}
              selectedIndexes={policyCover}
              onChange={handlePolicyCovers}
          />
        </>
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
  bottomTitleText: {
    fontFamily: GLOBAL_FONT_FAMILY.Medium,
    fontSize: 15,
    lineHeight: 24,
    color: '#333333',
    marginTop: 25,
    marginBottom: 6,
  },
});

export {HomeEmergencyPolicyDetails};
