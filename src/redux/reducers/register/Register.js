import {
  UPDATE_ALERT_DATA,
  UPDATE_EMAIL_DATA,
  UPDATE_FIRST_NAME_DATA,
  UPDATE_LAST_NAME_DATA,
  UPDATE_MOBILE_NUMBER_DATA,
  UPDATE_PASSCODE,
} from '../../actions/types';

const initialState = {
  alert: {
    type: null,
    text: '',
  },
  firstNameData: {
    value: '',
    isValid: null,
    validationText: '',
  },
  lastNameData: {
    value: '',
    isValid: null,
    validationText: '',
  },
  emailData: {
    value: '',
    isValid: null,
    validationText: '',
  },
  mobileNumberData: {
    value: '',
    countryData: {
      name: 'United Kingdom',
      dial_code: '+44',
      code: 'GB',
    },
    isValid: null,
    validationText: '',
  },
  passcode: '',
};

export default (state = initialState, action) => {
  switch (action.type) {
    case UPDATE_FIRST_NAME_DATA: {
      return {
        ...state,
        firstNameData: action.payload,
      };
    }
    case UPDATE_LAST_NAME_DATA: {
      return {
        ...state,
        lastNameData: action.payload,
      };
    }
    case UPDATE_EMAIL_DATA:
      return {
        ...state,
        emailData: action.payload,
      };
    case UPDATE_MOBILE_NUMBER_DATA:
      return {
        ...state,
        mobileNumberData: action.payload,
      };
    case UPDATE_ALERT_DATA:
      return {
        ...state,
        alert: action.payload,
      };
    case UPDATE_PASSCODE:
      return {
        ...state,
        passcode: action.payload,
      };
    default:
      return state;
  }
}
