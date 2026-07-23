import React from 'react';
import {useDispatch, useSelector} from 'react-redux';
import Icon from 'react-native-vector-icons/Feather';
import {FloatingLabelInput} from '../../floating_label_text_input/FloatingLabelInput';
import {Button} from '../..';
import {getRegisterFirstLastNameDataReselector} from '../../../redux/selectors';
import {
  UPDATE_FIRST_NAME_DATA,
  UPDATE_LAST_NAME_DATA,
} from '../../../redux/actions/types';
import {getTextFieldValidationData} from '../../../helpers/utils';
import {globalStyles} from '../../../helpers/globalStyles';

const StepOne = ({onNext}) => {
  const {firstNameData, lastNameData} = useSelector(
      state => getRegisterFirstLastNameDataReselector(state));
  const dispatch = useDispatch();

  const {
    value: firstNameValue,
    isValid: isFirstNameValid,
    validationText: firstNameValidationText,
  } = firstNameData;
  const {
    value: lastNameValue,
    isValid: isLastNameValid,
    validationText: lastNameValidationText,
  } = lastNameData;

  const handleFirstLastNameChange = (fieldName, value) => {
    if (fieldName === 'firstName') {
      dispatch({
        type: UPDATE_FIRST_NAME_DATA,
        payload: {
          value,
          ...getTextFieldValidationData(value),
        },
      });
    } else if (fieldName === 'lastName') {
      dispatch({
        type: UPDATE_LAST_NAME_DATA,
        payload: {
          value,
          ...getTextFieldValidationData(value),
        },
      });
    }
  };

  const isButtonDisabled = firstNameValue === '' || lastNameValue === '' ?
      true :
      !isFirstNameValid || !isLastNameValid;

  return (
      <>
        <FloatingLabelInput
            attrName="firstName"
            title="First Name"
            value={firstNameValue}
            isValid={isFirstNameValid}
            validationText={firstNameValidationText}
            updateMasterState={handleFirstLastNameChange}
            textInputContainerStyle={globalStyles.mt20}
        />
        <FloatingLabelInput
            attrName="lastName"
            title="Last Name"
            value={lastNameValue}
            isValid={isLastNameValid}
            validationText={lastNameValidationText}
            updateMasterState={handleFirstLastNameChange}
            textInputContainerStyle={globalStyles.mv20}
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

export {StepOne};
