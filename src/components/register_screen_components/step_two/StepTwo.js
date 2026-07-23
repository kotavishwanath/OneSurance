import React from 'react';
import {useDispatch, useSelector} from 'react-redux';
import Icon from 'react-native-vector-icons/Feather';
import {FloatingLabelInput} from '../../floating_label_text_input/FloatingLabelInput';
import {MobileNumberInput} from '../../mobile_number_input/MobileNumberInput';
import {Button} from '../..';
import {getRegisterEmailMobileNumberDataReselector} from '../../../redux/selectors';
import {
  UPDATE_EMAIL_DATA,
  UPDATE_MOBILE_NUMBER_DATA,
} from '../../../redux/actions/types';
import {
  getEmailTextFieldValidationData,
  getMobileNumberFieldValidationData,
} from '../../../helpers/utils';
import {globalStyles} from '../../../helpers/globalStyles';

const StepTwo = ({onNext}) => {
  const {emailData, mobileNumberData} = useSelector(
      state => getRegisterEmailMobileNumberDataReselector(state));
  const dispatch = useDispatch();

  const {
    value: emailValue,
    isValid: isEmailValid,
    validationText: emailValidationText,
  } = emailData;
  const {
    value: mobileNumberValue,
    isValid: isMobileNumberValid,
    validationText: mobileNumberValidationText,
  } = mobileNumberData;

  const handleEmailMobileNumberChange = (fieldName, value) => {
    if (fieldName === 'email') {
      dispatch({
        type: UPDATE_EMAIL_DATA,
        payload: {
          value,
          ...getEmailTextFieldValidationData(value),
        },
      });
    } else if (fieldName === 'mobileNumber') {
      dispatch({
        type: UPDATE_MOBILE_NUMBER_DATA,
        payload: {
          value: value.mobileNumber,
          countryData: value.countryData,
          ...getMobileNumberFieldValidationData(value),
        },
      });
    }
  };

  const isButtonDisabled = emailValue === '' || mobileNumberValue === '' ?
      true :
      !isMobileNumberValid || !isEmailValid;

  return (
      <>
        <FloatingLabelInput
            attrName="email"
            title="Email"
            value={emailValue}
            isValid={isEmailValid}
            validationText={emailValidationText}
            keyboardType="email-address"
            textContentType="emailAddress"
            updateMasterState={handleEmailMobileNumberChange}
            textInputContainerStyle={globalStyles.mt20}
        />
        <MobileNumberInput
            attrName={'mobileNumber'}
            title={'Mobile Number'}
            value={mobileNumberValue}
            isValid={isMobileNumberValid}
            validationText={mobileNumberValidationText}
            keyboardType="number-pad"
            textContentType="telephoneNumber"
            updateMasterState={handleEmailMobileNumberChange}
            textInputContainerStyle={globalStyles.mt20}
        />
        <Button
            text="Next"
            icon={<Icon
                name="arrow-right"
                size={20.6}
                color={isButtonDisabled ? '#000000' : '#ffffff'}
            />}
            buttonStyle={globalStyles.mt30}
            onPress={onNext}
            disabled={isButtonDisabled}
        />
      </>
  );
};

export {StepTwo};
