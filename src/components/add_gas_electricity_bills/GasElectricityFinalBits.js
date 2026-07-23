import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import FeatherIcon from 'react-native-vector-icons/Feather';
import {Button, CustomDatePicker, FloatingLabelTextInput} from '..';
import {CheckboxGroupWithTitle} from '../checkbox_group_with_title/CheckboxGroupWithTitle';
import {
  GLOBAL_FONT_FAMILY,
  INSURANCE_DUE_REMINDERS,
} from '../../helpers/utils';
import {
  UPDATE_GAS_ELECTRICITY_DUE_DATE_REMINDERS,
  UPDATE_GAS_ELECTRICITY_QUICK_NAME,
  UPDATE_GAS_ELECTRICITY_RENEWAL_DATE,
} from '../../redux/actions/types';
import {globalStyles} from '../../helpers/globalStyles';

const GasElectricityFinalBits = ({onNext}) => {
  const {
    quickName,
    renewalDate,
    remainderFrequency,
  } = useSelector(state => state.addGasElectricityBills);
  const dispatch = useDispatch();

  const handleQuickNameChange = (attrName, value) => {
    dispatch({
      type: UPDATE_GAS_ELECTRICITY_QUICK_NAME,
      payload: value,
    });
  };

  const handleHomeInsuranceReminderIndexChange = indexes => {
    dispatch({
      type: UPDATE_GAS_ELECTRICITY_DUE_DATE_REMINDERS,
      payload: indexes,
    });
  };

  const handlePolicyExpiryDateChange = date => {
    dispatch({
      type: UPDATE_GAS_ELECTRICITY_RENEWAL_DATE,
      payload: date,
    });
  };

  const isButtonDisabled = remainderFrequency.length > 0 && renewalDate !==
      null;

  console.log(quickName);

  return (
      <View style={globalStyles.mt40}>
        <Text style={styles.titleText}>Almost there...</Text>
        <FloatingLabelTextInput
            attrName="quickName"
            title="Add a Nick Name"
            keyboardType={'default'}
            value={quickName}
            updateMasterState={handleQuickNameChange}
        />
        <View style={[globalStyles.fdr, globalStyles.mt8, globalStyles.mh10]}>
          <FeatherIcon name="info" size={14} color="rgb(102, 102, 102)"/>
          <Text style={[globalStyles.ml10, {color: 'rgb(102, 102, 102)'}]}>This
            name can be used to find your polices quickly</Text>
        </View>
        {/* <View style={{marginTop: 15}}> */}
        <CustomDatePicker
            label="Next Renewal Date:  DD MMM YYYY"
            date={renewalDate}
            isExpiryDate={true}
            onChange={handlePolicyExpiryDateChange}
        />
        {/* </View> */}
        <View style={styles.remainderWrapper}>
          <Text style={styles.bottomTitleText}>Due date reminders</Text>
          <Text style={styles.bottomSubTitleText}>Keep track of policy expiry
            reminders for this policy</Text>
          <CheckboxGroupWithTitle
              data={INSURANCE_DUE_REMINDERS}
              selectedIndexes={remainderFrequency}
              onChange={handleHomeInsuranceReminderIndexChange}
          />
        </View>
        <Button
            text={'Review Your Details'}
            buttonStyle={styles.bottomButton}
            disabled={!isButtonDisabled}
            onPress={onNext}
        />
      </View>
  );
};

const styles = StyleSheet.create({
  titleText: {
    fontFamily: GLOBAL_FONT_FAMILY.HEADING.Medium,
    fontSize: 20,
    lineHeight: 24,
    color: '#222222',
    marginBottom: 15,
  },
  toolTipTitle: {
    fontFamily: GLOBAL_FONT_FAMILY.SemiBold,
    fontSize: 14,
    lineHeight: 18,
  },
  toolTipBody: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 12,
    lineHeight: 16,
    marginTop: 9,
  },
  bottomTitleText: {
    fontFamily: GLOBAL_FONT_FAMILY.Medium,
    fontSize: 15,
    lineHeight: 24,
    color: '#333333',
    // marginTop: 25,
    marginBottom: 6,
  },
  bottomButton: {
    width: '100%',
    alignSelf: 'center',
    marginTop: 25,
    marginBottom: 30,
  },
  remainderWrapper: {
    padding: 15,
    marginTop: 25,
    borderRadius: 6,
    backgroundColor: 'white',
  },
});

export {GasElectricityFinalBits};

