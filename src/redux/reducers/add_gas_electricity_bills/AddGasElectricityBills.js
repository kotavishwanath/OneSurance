import {
  RESET_GAS_ELECTRICITY_DATA,
  UPDATE_ELECTRICITY_USAGE,
  UPDATE_GAS_ELECTRICITY_ADDRESS,
  UPDATE_GAS_ELECTRICITY_AMOUNT,
  UPDATE_GAS_ELECTRICITY_DATA,
  UPDATE_GAS_ELECTRICITY_DUE_DATE_REMINDERS,
  UPDATE_GAS_ELECTRICITY_ECONOMY_METER,
  UPDATE_GAS_ELECTRICITY_ENERGY_USE,
  UPDATE_GAS_ELECTRICITY_METER,
  UPDATE_GAS_ELECTRICITY_PAY_MODE,
  UPDATE_GAS_ELECTRICITY_POSTCODE,
  UPDATE_GAS_ELECTRICITY_PROVIDER,
  UPDATE_GAS_ELECTRICITY_QUICK_NAME,
  UPDATE_GAS_ELECTRICITY_RENEWAL_DATE,
  UPDATE_GAS_ELECTRICITY_TYPE,
  UPDATE_GAS_USAGE,
  UPDATE_NUMBER_OF_BEDROOMS,
  UPDATE_NUMBER_OF_PEOPLE,
} from '../../actions/types';

const initialState = {
  objectId: '',
  parentId: 'Insurance',
  productId: 'Utilites',
  productType: 'GasElectricity',
  address: '',
  postcode: '',
  utilityType: -1,
  insuranceProvider: null,
  meterType: -1,
  payMode: -1,
  economyMeter: -1,
  premiumAmount: '',
  energyUse: -1,
  gasUsage: '',
  electricityUsage: '',
  numberOfBedrooms: '',
  numberOfPeople: '',
  quickName: '',
  renewalDate: null,
  remainderFrequency: [],
};

export default (state = initialState, action) => {
  switch (action.type) {
    case UPDATE_GAS_ELECTRICITY_DATA:
      return action.payload;
    case UPDATE_GAS_ELECTRICITY_ADDRESS:
      return {
        ...state,
        address: action.payload,
      };
    case UPDATE_GAS_ELECTRICITY_POSTCODE:
      return {
        ...state,
        postcode: action.payload,
      };
    case UPDATE_GAS_ELECTRICITY_TYPE:
      return {
        ...state,
        utilityType: action.payload,
      };
    case UPDATE_GAS_ELECTRICITY_PROVIDER:
      return {
        ...state,
        insuranceProvider: action.payload,
      };
    case UPDATE_GAS_ELECTRICITY_METER:
      return {
        ...state,
        meterType: action.payload,
      };
    case UPDATE_GAS_ELECTRICITY_ECONOMY_METER:
      return {
        ...state,
        economyMeter: action.payload,
      };
    case UPDATE_GAS_ELECTRICITY_PAY_MODE:
      return {
        ...state,
        payMode: action.payload,
      };
    case UPDATE_GAS_ELECTRICITY_AMOUNT:
      return {
        ...state,
        premiumAmount: action.payload,
      };
    case UPDATE_GAS_ELECTRICITY_ENERGY_USE:
      return {
        ...state,
        energyUse: action.payload,
      };
    case UPDATE_GAS_USAGE:
      return {
        ...state,
        gasUsage: action.payload,
      };
    case UPDATE_ELECTRICITY_USAGE:
      return {
        ...state,
        electricityUsage: action.payload,
      };
    case UPDATE_NUMBER_OF_BEDROOMS:
      return {
        ...state,
        numberOfBedrooms: action.payload,
      };
    case UPDATE_NUMBER_OF_PEOPLE:
      return {
        ...state,
        numberOfPeople: action.payload,
      };
    case UPDATE_GAS_ELECTRICITY_QUICK_NAME:
      return {
        ...state,
        quickName: action.payload,
      };
    case UPDATE_GAS_ELECTRICITY_RENEWAL_DATE:
      return {
        ...state,
        renewalDate: action.payload,
      };
    case UPDATE_GAS_ELECTRICITY_DUE_DATE_REMINDERS:
      return {
        ...state,
        remainderFrequency: action.payload,
      };
    case RESET_GAS_ELECTRICITY_DATA:
      return initialState;
    default:
      return state;
  }
};
