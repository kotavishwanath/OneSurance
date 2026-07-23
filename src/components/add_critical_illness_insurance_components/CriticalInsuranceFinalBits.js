import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import {Button, CustomDatePicker, FloatingLabelTextInput} from '../index';
import {globalStyles} from '../../helpers/globalStyles';
import {GLOBAL_FONT_FAMILY} from '../../helpers/utils';
import PropTypes from 'prop-types';
import {useDispatch, useSelector} from 'react-redux';
import {CheckboxGroupWithTitle} from '../checkbox_group_with_title/CheckboxGroupWithTitle';

const HEALTH_INSURANCE_REMINDERS = [
  '1 Week before',
  '2 Weeks before',
  '1 Month before',
  '2 Months before',
];

const CriticalInsuranceFinalBits = ({onNext}) => {
  const {
    quickName,
    policyExpireDate,
    healthInsuranceReminderIndex,
  } = useSelector(state => state.addCriticalIllnessInsurance);
  console.log(healthInsuranceReminderIndex);
  const dispatch = useDispatch();

  const handleQuickNameChange = (attrName, value) => {
    dispatch({
      type: 'update_critical_illness_policy_quick_name',
      payload: value,
    });
  };

  const handlePolicyExpireDateChange = date => {
    dispatch({
      type: 'update_critical_illness_policy_expiry_date',
      payload: date,
    });
  };

  const handleHealthInsuranceReminderIndexChange = data => {
    dispatch({
      type: 'update_critical_illness_policy_due_date_reminders',
      payload: data,
    });
  };

  // const isButtonDisabled = healthInsuranceReminderIndex.length === 0;
  const isButtonDisabled = healthInsuranceReminderIndex.length > 0 &&
      policyExpireDate !== null;

  return (
      <View style={globalStyles.mt40}>
        <Text style={styles.titleText}>Final bits</Text>
        <CustomDatePicker
            label="Policy expiry date (DD MMM YYYY)"
            date={policyExpireDate}
            isExpiryDate={true}
            onChange={handlePolicyExpireDateChange}
        />
        <View style={styles.quickNameView}>
          <View style={styles.quickNameTextView}>
            <FloatingLabelTextInput
                value={quickName}
                attrName={'quickName'}
                title={'Quick name for reference'}
                isValid={null}
                updateMasterState={handleQuickNameChange}
                keyboardType={'default'}
            />
          </View>
          {/* <Icon
              name='ios-information-circle-outline'
              size={24}
              color='#019ae8'
              style={globalStyles.ml10}
          /> */}
        </View>
        <View style={[globalStyles.fdr, globalStyles.mt8, globalStyles.mh10]}>
          <Icon name="info" size={14} color="rgb(102, 102, 102)"/>
          <Text style={[globalStyles.ml10, {color: 'rgb(102, 102, 102)'}]}>This
            name can be used to find your polices quickly</Text>
        </View>
        <View style={styles.remainderWrapper}>
          <Text style={styles.bottomTitleText}>Due date reminders</Text>
          <Text style={styles.bottomSubTitleText}>Keep track of policy expiry
            reminders for this policy</Text>
          <CheckboxGroupWithTitle
              data={HEALTH_INSURANCE_REMINDERS}
              selectedIndexes={healthInsuranceReminderIndex}
              onChange={handleHealthInsuranceReminderIndexChange}
          />
        </View>
        <Button
            text={'Review Your Details'}
            buttonStyle={styles.bottomButton}
            disabled={!isButtonDisabled}
            onPress={onNext}
        />
        {/* <Pressable onPress={onNext}>
          <Text style={styles.editTextStyle}>Skip this step</Text>
        </Pressable> */}
      </View>
  );
};

const styles = StyleSheet.create({
  titleText: {
    fontFamily: GLOBAL_FONT_FAMILY.HEADING.Medium,
    fontSize: 20,
    lineHeight: 24,
    color: '#222222',
  },
  quickNameView: {
    marginTop: 15,
    // flexDirection: 'row',
    // alignItems: 'center',
  },
  quickNameTextView: {
    flex: 1,
  },
  remainderWrapper: {
    padding: 15,
    marginTop: 25,
    borderRadius: 6,
    backgroundColor: 'white',
  },
  toggleView: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  bottomTitleText: {
    fontFamily: GLOBAL_FONT_FAMILY.Medium,
    fontSize: 15,
    lineHeight: 24,
    color: '#333333',
  },
  bottomSubTitleText: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 14,
    lineHeight: 18,
    color: '#666666',
    marginTop: 5,
  },
  radioSelectionView: {
    marginBottom: 18,
  },
  remainderView: {
    flexDirection: 'row',
    marginVertical: 8,
    // backgroundColor:'red'
    alignItems: 'center',
    justifyContent: 'center',

  },
  radioButton: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: 'rgb(1, 154, 232)',
  },
  dividerView: {
    height: 0.5,
    backgroundColor: 'rgb(204,204,204)',
    marginHorizontal: 19,
  },
  bottomButton: {
    width: '100%',
    alignSelf: 'center',
    marginTop: 25,
    marginBottom: 30,
  },
  editButton: {
    marginTop: 29,
    height: 50,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 70,
  },
  editTextStyle: {
    textAlign: 'center',
    color: 'rgb(1,154,232)',
    marginBottom: 15,
  },
});

CriticalInsuranceFinalBits.propTypes = {
  onNext: PropTypes.func,
};

export {CriticalInsuranceFinalBits};
