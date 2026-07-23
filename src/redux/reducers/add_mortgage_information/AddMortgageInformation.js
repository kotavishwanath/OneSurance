import {
  RESET_MORTGAGE_ADDRESS_AND_PROPERTY_TYPE,
  RESET_MORTGAGE_INSURANCE_DATA,
  UPDATE_MORTGAGE_INFORMATION_ADDRESS,
  UPDATE_MORTGAGE_INFORMATION_DATA,
  UPDATE_MORTGAGE_INFORMATION_EXPIRE_DATE,
  UPDATE_MORTGAGE_INFORMATION_INTEREST_RATE,
  UPDATE_MORTGAGE_INFORMATION_POLICY_NUMBER,
  UPDATE_MORTGAGE_INFORMATION_PREMIUM_AMOUNT,
  UPDATE_MORTGAGE_INFORMATION_PROVIDER,
  UPDATE_MORTGAGE_INFORMATION_QUICK_NAME,
  UPDATE_MORTGAGE_INFORMATION_REMAINER_TYPE,
  UPDATE_MORTGAGE_INFORMATION_TYPE,
  UPDATE_MORTGAGE_INSURANCE_PAY_TYPE,
  UPDATE_PROPERTY_TYPE,
} from '../../actions/types';

const initialState = {
  address: '',
  contents: -1,
  insuranceProvider: null,
  insuranceTypeIndex: -1,
  policyNumber: '',
  interestRate: '',
  premiumAmount: '',
  premiumFrequency: -1,
  expireDate: null,
  qucikName: '',
  remainderFrequency: [],
};

export default (state = initialState, action) => {
  switch (action.type) {
    case UPDATE_MORTGAGE_INFORMATION_DATA:
      return action.payload;
    case UPDATE_MORTGAGE_INFORMATION_ADDRESS:
      return {
        ...state,
        address: action.payload,
      };
    case UPDATE_PROPERTY_TYPE:
      return {
        ...state,
        contents: action.payload,
      };
    case UPDATE_MORTGAGE_INFORMATION_PROVIDER:
      return {
        ...state,
        insuranceProvider: action.payload,
      };
    case UPDATE_MORTGAGE_INFORMATION_TYPE:
      return {
        ...state,
        insuranceTypeIndex: action.payload,
      };
    case UPDATE_MORTGAGE_INFORMATION_POLICY_NUMBER:
      return {
        ...state,
        policyNumber: action.payload,
      };
    case UPDATE_MORTGAGE_INFORMATION_INTEREST_RATE:
      return {
        ...state,
        interestRate: action.payload,
      };
    case UPDATE_MORTGAGE_INFORMATION_PREMIUM_AMOUNT:
      return {
        ...state,
        premiumAmount: action.payload,
      };
    case UPDATE_MORTGAGE_INSURANCE_PAY_TYPE:
      return {
        ...state,
        premiumFrequency: action.payload,
      };
    case UPDATE_MORTGAGE_INFORMATION_EXPIRE_DATE:
      return {
        ...state,
        expireDate: action.payload,
      };
    case UPDATE_MORTGAGE_INFORMATION_QUICK_NAME:
      return {
        ...state,
        qucikName: action.payload,
      };
    case UPDATE_MORTGAGE_INFORMATION_REMAINER_TYPE:
      return {
        ...state,
        remainderFrequency: action.payload,
      };
    case RESET_MORTGAGE_ADDRESS_AND_PROPERTY_TYPE:
      return {
        ...state,
        address: '',
        contents: -1,
      };
    case RESET_MORTGAGE_INSURANCE_DATA:
      return initialState;
    default:
      return state;
  }
};
