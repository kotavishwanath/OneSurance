import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import Icon from 'react-native-vector-icons/Feather';
import {Button, FloatingLabelTextInput} from '../../components';
import {globalStyles} from '../../helpers/globalStyles';
import {CustomDatePicker} from '..';
import {
  GLOBAL_FONT_FAMILY,
  HOME_INSURANCE_REMAINDERS,
} from '../../helpers/utils';
import {CheckboxGroupWithTitle} from '../checkbox_group_with_title/CheckboxGroupWithTitle';
import {
  UPDATE_MORTGAGE_INFORMATION_EXPIRE_DATE,
  UPDATE_MORTGAGE_INFORMATION_QUICK_NAME,
  UPDATE_MORTGAGE_INFORMATION_REMAINER_TYPE,
} from '../../redux/actions/types';

const MortgageFinalBits = ({onNext}) => {
  const {
    expireDate,
    qucikName,
    remainderFrequency,
  } = useSelector(state => state.addMortgageInformation);
  const dispatch = useDispatch();

  console.log(qucikName);

  const handleQuickNameChange = (attrName, value) => {
    dispatch({
      type: UPDATE_MORTGAGE_INFORMATION_QUICK_NAME,
      payload: value,
    });
  };

  const handleMortgageInformationReminderIndexChange = index => {
    dispatch({
      type: UPDATE_MORTGAGE_INFORMATION_REMAINER_TYPE,
      payload: index,
    });
  };

  const handlePolicyExpiryDateChange = date => {
    dispatch({
      type: UPDATE_MORTGAGE_INFORMATION_EXPIRE_DATE,
      payload: date,
    });
  };

  const isButtonDisabled = remainderFrequency.length > 0 &&
      expireDate !== null;

  return (
      <View style={globalStyles.mt40}>
        <Text style={styles.titleText}>Final bits</Text>
        <CustomDatePicker
            label="Policy expiry date (DD MMM YYYY)"
            date={expireDate}
            isExpiryDate={true}
            onChange={handlePolicyExpiryDateChange}
        />
        <View style={{marginTop: 15}}>
          {/* <View style={{marginTop: 21, width: '90%'}}> */}
          <FloatingLabelTextInput
              attrName="qucikName"
              title="Quick name for reference  [Optional]"
              keyboardType={'default'}
              value={qucikName}
              updateMasterState={handleQuickNameChange}
          />
          {/* </View> */}
          {/* <Pressable>
            <Icon
                name='ios-information-circle-outline'
                size={24}
                color='#019ae8'
                style={[globalStyles.ml10, globalStyles.mt15]}
            />
          </Pressable> */}
        </View>
        <View style={[globalStyles.fdr, globalStyles.mt8, globalStyles.mh10]}>
          <Icon name="info" size={14} color="rgb(102, 102, 102)"/>
          <Text style={[globalStyles.ml10, {color: 'rgb(102, 102, 102)'}]}>This
            name can be used to find your polices quickly</Text>
        </View>
        <Text style={styles.bottomTitleText}>Due date reminders</Text>
        <View style={{marginTop: 6}}>
          <CheckboxGroupWithTitle
              data={HOME_INSURANCE_REMAINDERS}
              selectedIndexes={remainderFrequency}
              onChange={handleMortgageInformationReminderIndexChange}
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
  },
  bottomTitleText: {
    fontFamily: GLOBAL_FONT_FAMILY.Medium,
    fontSize: 15,
    lineHeight: 24,
    color: '#333333',
    marginTop: 25,
  },
  bottomButton: {
    width: '100%',
    alignSelf: 'center',
    marginTop: 40,
    marginBottom: 30,
  },
});

export {MortgageFinalBits};

