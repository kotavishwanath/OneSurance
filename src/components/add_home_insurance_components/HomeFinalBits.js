import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import FeatherIcon from 'react-native-vector-icons/Feather';
import {Button, FloatingLabelTextInput} from '../../components';
import {CheckboxGroupWithTitle} from '../checkbox_group_with_title/CheckboxGroupWithTitle';
import {CustomDatePicker} from '..';
import {
  GLOBAL_FONT_FAMILY,
  INSURANCE_DUE_REMINDERS,
} from '../../helpers/utils';
import {
  UPDATE_HOME_DUE_DATE_REMINDER_TYPE,
  UPDATE_HOME_INSURANCE_POLICY_EXPIRE_DATE,
  UPDATE_HOME_INSURANCE_QUICK_NAME,
} from '../../redux/actions/types';
import {globalStyles} from '../../helpers/globalStyles';

const HomeFinalBits = ({onNext}) => {
  const {
    expireDate,
    quickName,
    remainderFrequency,
  } = useSelector(state => state.addHomeInsurance);
  const dispatch = useDispatch();

  const handleQuickNameChange = (attrName, value) => {
    dispatch({
      type: UPDATE_HOME_INSURANCE_QUICK_NAME,
      payload: value,
    });
  };

  const handleHomeInsuranceReminderIndexChange = indexes => {
    dispatch({
      type: UPDATE_HOME_DUE_DATE_REMINDER_TYPE,
      payload: indexes,
    });
  };

  const handlePolicyExpiryDateChange = date => {
    dispatch({
      type: UPDATE_HOME_INSURANCE_POLICY_EXPIRE_DATE,
      payload: date,
    });
  };

  const isButtonDisabled = remainderFrequency.length > 0 && expireDate !== null;

  console.log(quickName);

  return (
      <View style={globalStyles.mt40}>
        <Text style={styles.titleText}>Almost there...</Text>
        <CustomDatePicker
            label="Policy expiry date (DD MMM YYYY)"
            date={expireDate}
            isExpiryDate={true}
            onChange={handlePolicyExpiryDateChange}
        />
        <View style={{marginTop: 15}}>
          <FloatingLabelTextInput
              attrName="quickName"
              title="Quick name for reference  [Optional]"
              keyboardType={'default'}
              value={quickName}
              updateMasterState={handleQuickNameChange}
          />
        </View>
        <View style={[globalStyles.fdr, globalStyles.mt8, globalStyles.mh10]}>
          <FeatherIcon name="info" size={14} color="rgb(102, 102, 102)"/>
          <Text style={[globalStyles.ml10, {color: 'rgb(102, 102, 102)'}]}>This
            name can be used to find your polices quickly</Text>
        </View>
        <>
          <Text style={styles.bottomTitleText}>Due date reminders</Text>
          <CheckboxGroupWithTitle
              data={INSURANCE_DUE_REMINDERS}
              selectedIndexes={remainderFrequency}
              onChange={handleHomeInsuranceReminderIndexChange}
          />
        </>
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
    marginTop: 25,
    marginBottom: 6,
  },
  bottomButton: {
    width: '100%',
    alignSelf: 'center',
    marginTop: 25,
    marginBottom: 30,
  },
});

export {HomeFinalBits};

