import {
  RESET_BIKE_INSURANCE_DATA,
  UPDATE_BIKE_DATA,
  UPDATE_BIKE_INDURANCE_PROVIDER,
  UPDATE_BIKE_INSURANCE_COVER_TYPE,
  UPDATE_BIKE_INSURANCE_DUE_DATE_REMINDERS,
  UPDATE_BIKE_INSURANCE_EXPIRE_DATE,
  UPDATE_BIKE_INSURANCE_PAY_TYPE,
  UPDATE_BIKE_INSURANCE_POLICY_NUMBER,
  UPDATE_BIKE_INSURANCE_PREMIUM_AMOUNT,
  UPDATE_BIKE_INSURANCE_QUICK_NAME,
  UPDATE_BIKE_MODEL_DETAILS,
  UPDATE_BIKE_REGISTRATION_NUMBER,
} from '../../actions/types';

const initialState = {
  objectId: '',
  registrationNumber: '',
  vehicleDetails: {
    registrationNumber: '',
    co2Emissions: '',
    engineCapacity: 0,
    euroStatus: '',
    markedForExport: false,
    fuelType: '',
    motStatus: '',
    revenueWeight: 0,
    colour: '',
    make: '',
    typeApproval: '',
    yearOfManufacture: 0,
    taxDueDate: '',
    taxStatus: '',
    dateOfLastV5CIssued: '',
    wheelplan: '',
    monthOfFirstRegistration: '',
    motExpiryDate: '',
  },
  insuranceProvider: null,
  insuranceCoverTypeIndex: -1,
  policyNumber: '',
  insurancePrice: '',
  insurancePayTypeIndex: -1,
  quickName: '',
  policyExpiryDate: null,
  dueDateReminderTypeIndex: [],
};

export default (state = initialState, action) => {
  switch (action.type) {
    case UPDATE_BIKE_DATA:
      return action.payload;
    case UPDATE_BIKE_REGISTRATION_NUMBER:
      return {
        ...state,
        registrationNumber: action.payload,
      };
    case UPDATE_BIKE_MODEL_DETAILS:
      return {
        ...state,
        vehicleDetails: action.payload,
      };
    case UPDATE_BIKE_INDURANCE_PROVIDER:
      return {
        ...state,
        insuranceProvider: action.payload,
      };
    case UPDATE_BIKE_INSURANCE_COVER_TYPE:
      return {
        ...state,
        insuranceCoverTypeIndex: action.payload,
      };
    case UPDATE_BIKE_INSURANCE_POLICY_NUMBER:
      return {
        ...state,
        policyNumber: action.payload,
      };
    case UPDATE_BIKE_INSURANCE_PREMIUM_AMOUNT:
      return {
        ...state,
        insurancePrice: action.payload,
      };
    case UPDATE_BIKE_INSURANCE_PAY_TYPE:
      return {
        ...state,
        insurancePayTypeIndex: action.payload,
      };
    case UPDATE_BIKE_INSURANCE_QUICK_NAME:
      return {
        ...state,
        quickName: action.payload,
      };
    case UPDATE_BIKE_INSURANCE_EXPIRE_DATE:
      return {
        ...state,
        policyExpiryDate: action.payload,
      };
    case UPDATE_BIKE_INSURANCE_DUE_DATE_REMINDERS:
      return {
        ...state,
        dueDateReminderTypeIndex: action.payload,
      };
    case RESET_BIKE_INSURANCE_DATA:
      return {
        ...initialState,
      };
    default:
      return state;
  }
}
