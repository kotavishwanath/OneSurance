import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import PropTypes from 'prop-types';
import {Button, FloatingLabelTextInput, RadioGroupWithTitle} from '../index';
import {GLOBAL_FONT_FAMILY} from '../../helpers/utils';
import {globalStyles} from '../../helpers/globalStyles';
import {useDispatch, useSelector} from 'react-redux';
import {getHealthPolicyDetailsReselector} from '../../redux/selectors';

const HealthInsuranceStepOne = ({onNext}) => {
  const {firstName, lastName} = useSelector(state => state.userData);
  const {isCustomPolicyOwnerNameIndex, policyOwnerName} = useSelector(
      state => getHealthPolicyDetailsReselector(state));
  const dispatch = useDispatch();

  const getUserName = () => {
    if (firstName === '' && lastName === '') {
      return 'Onesurance';
    } else return `${firstName} ${lastName}`;
  };

  const IS_HEALTH_INSURANCE = [
    `Yes, ${getUserName()}`,
    'No, it is under different name',
  ];

  const handleIsHealthInsuranceIndexChange = index => {
    dispatch({
      type: 'update_custom_policy_owner_name_index',
      payload: index,
    });
  };

  const handlePolicyOwnerNameChange = (attrName, value) => {
    dispatch({
      type: 'update_health_insurance_policy_owner_name',
      payload: value,
    });
  };

  const isButtonDisabled = () => {
    if (isCustomPolicyOwnerNameIndex > -1) {
      if (isCustomPolicyOwnerNameIndex === 0) {
        return false;
      } else if (isCustomPolicyOwnerNameIndex === 1) {
        return policyOwnerName.length < 1;
      }
    } else return true;
  };

  return (
      <View style={styles.aist}>
        <Text style={styles.aistHeading}> Health insurance policy details</Text>
        <Text style={styles.aistSubHeading}>Is this policy is under your
          name?</Text>
        <RadioGroupWithTitle
            data={IS_HEALTH_INSURANCE}
            selectedIndex={isCustomPolicyOwnerNameIndex}
            onChange={handleIsHealthInsuranceIndexChange}
            style={globalStyles.mb15}
        />
        {
          isCustomPolicyOwnerNameIndex === 1 && (
              <View style={globalStyles.mb30}>
                <FloatingLabelTextInput
                    attrName="nameOnThePolicy"
                    title="Name on the policy"
                    keyboardType={'default'}
                    value={policyOwnerName}
                    updateMasterState={handlePolicyOwnerNameChange}
                />
              </View>
          )
        }
        <Button
            text={'Continue'}
            buttonStyle={styles.aistButton}
            disabled={isButtonDisabled()}
            onPress={onNext}
        />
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
    lineHeight: 24,
    color: '#000000',
    marginTop: 15,
    marginLeft: 5,
    marginBottom: 6,
  },
  aistButton: {
    width: '100%',
    alignSelf: 'center',
    // marginTop: 30,
  },
  policyNumberTextView: {
    marginTop: 15,
  },
});

HealthInsuranceStepOne.propTypes = {
  onNext: PropTypes.func,
};

export {HealthInsuranceStepOne};
