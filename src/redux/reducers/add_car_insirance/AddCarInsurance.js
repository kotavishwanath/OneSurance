import {
  CAR_INSURANCE_DATA,
  RESET_CAR_INSURANCE_DATA,
  UPDATE_CAR_DETAILS,
  UPDATE_CAR_INSURANCE_COVER_TYPE,
  UPDATE_CAR_INSURANCE_DUE_DATE_REMINDER,
  UPDATE_CAR_INSURANCE_DUE_DATE_REMINDER_TYPE,
  UPDATE_CAR_INSURANCE_PAY_TYPE,
  UPDATE_CAR_INSURANCE_PRICE,
  UPDATE_CAR_INSURANCE_PRODUCT_TYPE,
  UPDATE_CAR_INSURANCE_PROVIDER,
  UPDATE_CAR_INSURANCE_QUICK_NAME,
  UPDATE_CAR_POLICY_EXPIRY_DATE,
  UPDATE_CAR_POLICY_NUMBER,
  UPDATE_CAR_REGISTRATION_NUMBER,
} from '../../actions/types';

const initialState = {
  objectId: '',
  productType: '',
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
  policyNumber: '',
  policyExpiryDate: null,
  insuranceProvider: null,
  insuranceCoverTypeIndex: -1,
  insurancePrice: '',
  insurancePayTypeIndex: -1,
  quickName: '',
  dueDateReminderTypeIndex: [],
};

export default (state = initialState, action) => {
  switch (action.type) {
    case CAR_INSURANCE_DATA:
      return action.payload;
    case UPDATE_CAR_INSURANCE_PRODUCT_TYPE:
      return {
        ...state,
        productType: action.payload,
      };
    case UPDATE_CAR_REGISTRATION_NUMBER:
      return {
        ...state,
        registrationNumber: action.payload,
      };
    case UPDATE_CAR_DETAILS:
      return {
        ...state,
        vehicleDetails: {
          ...state.vehicleDetails, 
          make: action.payload.vehicleDetails.make, //action.payload.Response.DataItems.VehicleRegistration.Make,
          yearOfManufacture: action.payload.vehicleDetails.yearOfManufacture,//action.payload.Response.DataItems.VehicleRegistration.YearOfManufacture,
          fuelType: action.payload.vehicleDetails.fuelType,//action.payload.Response.DataItems.VehicleRegistration.FuelType,
          Transmission: action.payload.vehicleDetails.Transmission,//action.payload.Response.DataItems.VehicleRegistration.Transmission,
          DoorPlanLiteral: action.payload.vehicleDetails.DoorPlanLiteral,//action.payload.Response.DataItems.VehicleRegistration.DoorPlanLiteral,
          colour: action.payload.vehicleDetails.colour,//action.payload.Response.DataItems.VehicleRegistration.Colour,
          NextMotDueDate: action.payload.vehicleDetails.motExpiryDate,//action.payload.Response.DataItems.VehicleStatus.NextMotDueDate,
          engineCapacity: action.payload.vehicleDetails.engineCapacity,//action.payload.Response.DataItems.SmmtDetails.NominalEngineCapacity,
          taxDueDate: action.payload.vehicleDetails.taxDueDate,// ''
          motExpiryDate: action.payload.vehicleDetails.motExpiryDate,// ''
        },
      };

    case UPDATE_CAR_POLICY_NUMBER:
      return {
        ...state,
        policyNumber: action.payload,
      };
    case UPDATE_CAR_POLICY_EXPIRY_DATE:
      return {
        ...state,
        policyExpiryDate: action.payload,
      };
    case UPDATE_CAR_INSURANCE_PROVIDER:
      return {
        ...state,
        insuranceProvider: action.payload,
      };
    case UPDATE_CAR_INSURANCE_COVER_TYPE:
      return {
        ...state,
        insuranceCoverTypeIndex: action.payload,
      };
    case UPDATE_CAR_INSURANCE_PRICE:
      return {
        ...state,
        insurancePrice: action.payload,
      };
    case UPDATE_CAR_INSURANCE_PAY_TYPE:
      return {
        ...state,
        insurancePayTypeIndex: action.payload,
      };
    case UPDATE_CAR_INSURANCE_QUICK_NAME:
      return {
        ...state,
        quickName: action.payload,
      };
    case UPDATE_CAR_INSURANCE_DUE_DATE_REMINDER:
      return {
        ...state,
        dueDateReminder: action.payload,
      };
    case UPDATE_CAR_INSURANCE_DUE_DATE_REMINDER_TYPE:
      return {
        ...state,
        dueDateReminderTypeIndex: action.payload,
      };
    case RESET_CAR_INSURANCE_DATA:
      return initialState;
    default:
      return state;
  }
};
