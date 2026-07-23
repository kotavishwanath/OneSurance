import {
  RESET_BROADBAND_BILLS_DATA,
  UPDATE_BROADBAND_BILLS_ADDRESS,
  UPDATE_BROADBAND_BILLS_AMOUNT,
  UPDATE_BROADBAND_BILLS_DATA,
  UPDATE_BROADBAND_BILLS_DUE_DATE_REMINDERS,
  UPDATE_BROADBAND_BILLS_POSTCODE,
  UPDATE_BROADBAND_BILLS_PROVIDER,
  UPDATE_BROADBAND_BILLS_QUICK_NAME,
  UPDATE_BROADBAND_BILLS_RENEWAL_DATE,
  UPDATE_BROADBAND_BILLS_SERVICES,
} from '../../actions/types';

const initialState = {
  objectId: '',
  parentId: 'Insurance',
  productId: 'Utilities',
  productType: 'Broadband',
  address: '',
  postcode: '',
  services: [],
  insuranceProvider: null,
  amount: '',
  quickName: '',
  renewalDate: null,
  remainderFrequency: [],
};

export default (state = initialState, action) => {
  switch (action.type) {
    case UPDATE_BROADBAND_BILLS_DATA:
      return action.payload;
    case UPDATE_BROADBAND_BILLS_ADDRESS:
      return {
        ...state,
        address: action.payload,
      };
    case UPDATE_BROADBAND_BILLS_POSTCODE:
      return {
        ...state,
        postcode: action.payload,
      };
    case UPDATE_BROADBAND_BILLS_SERVICES:
      return {
        ...state,
        services: action.payload,
      };
    case UPDATE_BROADBAND_BILLS_PROVIDER:
      return {
        ...state,
        insuranceProvider: action.payload,
      };
    case UPDATE_BROADBAND_BILLS_AMOUNT:
      return {
        ...state,
        amount: action.payload,
      };
    case UPDATE_BROADBAND_BILLS_QUICK_NAME:
      return {
        ...state,
        quickName: action.payload,
      };
    case UPDATE_BROADBAND_BILLS_RENEWAL_DATE:
      return {
        ...state,
        renewalDate: action.payload,
      };
    case UPDATE_BROADBAND_BILLS_DUE_DATE_REMINDERS:
      return {
        ...state,
        remainderFrequency: action.payload,
      };
    case RESET_BROADBAND_BILLS_DATA:
      return initialState;
    default:
      return state;
  }
};
