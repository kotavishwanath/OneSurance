import {
  UPDATE_EMAIL_DATA,
  UPDATE_FIRST_NAME_DATA,
  UPDATE_LAST_NAME_DATA,
} from './types';
import {validateEmail, validateTextField} from '../../helpers/utils';

export const handleRegisterFormFields = (fieldName, value) => {
  switch (fieldName) {
    case 'firstName':
      return {
        type: UPDATE_FIRST_NAME_DATA,
        payload: {
          value,
          isValid: validateTextField(value),
        },
      };
    case 'lastName':
      return {
        type: UPDATE_LAST_NAME_DATA,
        payload: {
          value,
          isValid: validateTextField(value),
        },
      };
    case 'email':
      return {
        type: UPDATE_EMAIL_DATA,
        payload: {
          value,
          isValid: validateEmail(value),
        },
      };
    default:
      break;
  }
};
