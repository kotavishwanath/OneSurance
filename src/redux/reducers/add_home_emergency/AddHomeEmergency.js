import {
  RESET_HOME_EMERGENCY_DATA,
  UPDATE_HOME_EMERGENCY_ADDRESS,
  UPDATE_HOME_EMERGENCY_BUILDING_TYPE,
  UPDATE_HOME_EMERGENCY_DATA,
  UPDATE_HOME_EMERGENCY_DUE_DATE_REMINDERS,
  UPDATE_HOME_EMERGENCY_PAY_TYPE,
  UPDATE_HOME_EMERGENCY_POLICY_COVERS,
  UPDATE_HOME_EMERGENCY_POLICY_EXPIRE_DATE,
  UPDATE_HOME_EMERGENCY_POLICY_NUMBER,
  UPDATE_HOME_EMERGENCY_POLICY_TYPE,
  UPDATE_HOME_EMERGENCY_POSTCODE,
  UPDATE_HOME_EMERGENCY_PREMIUM_AMOUNT,
  UPDATE_HOME_EMERGENCY_PROVIDER,
  UPDATE_HOME_EMERGENCY_QUICK_NAME,
} from '../../actions/types';

const initialState = {
  objectId: '',
  parentId: 'Insurance',
  productId: 'Property',
  productType: 'HomeEmergencyCover',
  address: '',
  postcode: '',
  policyType: -1,
  buildingType: -1,
  insuranceProvider: null,
  policyNumber: '',
  policyCover: [],
  premiumFrequency: -1,
  premiumAmount: '',
  expireDate: null,
  quickName: '',
  remainderFrequency: [],
};

export default (state = initialState, action) => {
  switch (action.type) {
    case UPDATE_HOME_EMERGENCY_DATA:
      return action.payload;
    case UPDATE_HOME_EMERGENCY_ADDRESS:
      return {
        ...state,
        address: action.payload,
      };
    case UPDATE_HOME_EMERGENCY_POSTCODE:
      return {
        ...state,
        postcode: action.payload,
      };
    case UPDATE_HOME_EMERGENCY_POLICY_TYPE:
      return {
        ...state,
        policyType: action.payload,
      };
    case UPDATE_HOME_EMERGENCY_BUILDING_TYPE:
      return {
        ...state,
        buildingType: action.payload,
      };
    case UPDATE_HOME_EMERGENCY_PROVIDER:
      return {
        ...state,
        insuranceProvider: action.payload,
      };
    case UPDATE_HOME_EMERGENCY_POLICY_NUMBER:
      return {
        ...state,
        policyNumber: action.payload,
      };
    case UPDATE_HOME_EMERGENCY_POLICY_COVERS:
      return {
        ...state,
        policyCover: action.payload,
      };
    case UPDATE_HOME_EMERGENCY_PAY_TYPE:
      return {
        ...state,
        premiumFrequency: action.payload,
      };
    case UPDATE_HOME_EMERGENCY_PREMIUM_AMOUNT:
      return {
        ...state,
        premiumAmount: action.payload,
      };
    case UPDATE_HOME_EMERGENCY_QUICK_NAME:
      return {
        ...state,
        quickName: action.payload,
      };
    case UPDATE_HOME_EMERGENCY_DUE_DATE_REMINDERS:
      return {
        ...state,
        remainderFrequency: action.payload,
      };
    case UPDATE_HOME_EMERGENCY_POLICY_EXPIRE_DATE:
      return {
        ...state,
        expireDate: action.payload,
      };
    case RESET_HOME_EMERGENCY_DATA:
      return initialState;
    default:
      return state;
  }
};
