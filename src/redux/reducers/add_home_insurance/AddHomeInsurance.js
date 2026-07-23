import {
  RESET_HOME_INSURANCE_DATA,
  UPDATE_HOME_DUE_DATE_REMINDER_TYPE,
  UPDATE_HOME_INSURANCE_ADDRESS,
  UPDATE_HOME_INSURANCE_DATA,
  UPDATE_HOME_INSURANCE_FULL_ADDRESS,
  UPDATE_HOME_INSURANCE_INTEREST_RATE,
  UPDATE_HOME_INSURANCE_PAY_TYPE,
  UPDATE_HOME_INSURANCE_POLICY_EXPIRE_DATE,
  UPDATE_HOME_INSURANCE_POLICY_NUMBER,
  UPDATE_HOME_INSURANCE_POSTCODE,
  UPDATE_HOME_INSURANCE_PREMIUM_AMOUNT,
  UPDATE_HOME_INSURANCE_PROVIDER,
  UPDATE_HOME_INSURANCE_QUICK_NAME,
  UPDATE_HOME_INSURANCE_TYPE,
} from '../../actions/types';

const initialState = {
  objectId: '',
  parentId: 'Insurance',
  productId: 'Property',
  productType: 'Home',
  address: '',
  postcode: '',
  contents: -1,
  insuranceProvider: null,
  policyNumber: '',
  premiumAmount: '',
  interestRate: '',
  premiumFrequency: -1,
  quickName: '',
  remainderFrequency: [],
  expireDate: null,
};

export default (state = initialState, action) => {
  switch (action.type) {
    case UPDATE_HOME_INSURANCE_DATA:
      return action.payload;
    case UPDATE_HOME_INSURANCE_ADDRESS:
      return {
        ...state,
        address: action.payload,
      };
    case UPDATE_HOME_INSURANCE_POSTCODE:
      return {
        ...state,
        postcode: action.payload,
      };
    case UPDATE_HOME_INSURANCE_FULL_ADDRESS:
      return {
        ...state,
        fullAddress: action.payload,
      };
    case UPDATE_HOME_INSURANCE_TYPE:
      return {
        ...state,
        contents: action.payload,
      };
    case UPDATE_HOME_INSURANCE_PROVIDER:
      return {
        ...state,
        insuranceProvider: action.payload,
      };
    case UPDATE_HOME_INSURANCE_POLICY_NUMBER:
      return {
        ...state,
        policyNumber: action.payload,
      };
    case UPDATE_HOME_INSURANCE_INTEREST_RATE:
      return {
        ...state,
        interestRate: action.payload,
      };
    case UPDATE_HOME_INSURANCE_PAY_TYPE:
      return {
        ...state,
        premiumFrequency: action.payload,
      };
    case UPDATE_HOME_INSURANCE_PREMIUM_AMOUNT:
      return {
        ...state,
        premiumAmount: action.payload,
      };
    case UPDATE_HOME_INSURANCE_QUICK_NAME:
      return {
        ...state,
        quickName: action.payload,
      };
    case UPDATE_HOME_DUE_DATE_REMINDER_TYPE:
      return {
        ...state,
        remainderFrequency: action.payload,
      };
    case UPDATE_HOME_INSURANCE_POLICY_EXPIRE_DATE:
      return {
        ...state,
        expireDate: action.payload,
      };
    case RESET_HOME_INSURANCE_DATA:
      return initialState;
    default:
      return state;
  }
};
