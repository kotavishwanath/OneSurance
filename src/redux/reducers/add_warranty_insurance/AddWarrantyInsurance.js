import {
  RESET_WARRANTY_INSURANCE_DATA,
  UPDATE_WARRANTY_DATA,
  UPDATE_WARRANTY_INSURANCE_DUE_DATE_REMAINDERS,
  UPDATE_WARRANTY_INSURANCE_EXPIRE_DATE,
  UPDATE_WARRANTY_INSURANCE_PAY_TYPE,
  UPDATE_WARRANTY_INSURANCE_POLICY_NUMBER,
  UPDATE_WARRANTY_INSURANCE_PREMIUM_AMOUNT,
  UPDATE_WARRANTY_INSURANCE_PROVIDER,
  UPDATE_WARRANTY_INSURANCE_QUICK_NAME,
  UPDATE_WARRANTY_VEHICLE_MODEL_DETAILS,
  UPDATE_WARRANTY_VEHICLE_REGISTRATION_NUMBER,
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
  policyNumber: '',
  insurancePrice: '',
  insurancePayTypeIndex: -1,
  quickName: '',
  policyExpiryDate: null,
  dueDateReminderTypeIndex: [],
};

export default (state = initialState, action) => {
  switch (action.type) {
    case UPDATE_WARRANTY_DATA:
      return action.payload;
    case UPDATE_WARRANTY_VEHICLE_REGISTRATION_NUMBER:
      return {
        ...state,
        registrationNumber: action.payload,
      };
    case UPDATE_WARRANTY_VEHICLE_MODEL_DETAILS:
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
    case UPDATE_WARRANTY_INSURANCE_PROVIDER:
      return {
        ...state,
        insuranceProvider: action.payload,
      };
    case UPDATE_WARRANTY_INSURANCE_POLICY_NUMBER:
      return {
        ...state,
        policyNumber: action.payload,
      };
    case UPDATE_WARRANTY_INSURANCE_PREMIUM_AMOUNT:
      return {
        ...state,
        insurancePrice: action.payload,
      };
    case UPDATE_WARRANTY_INSURANCE_PAY_TYPE:
      return {
        ...state,
        insurancePayTypeIndex: action.payload,
      };
    case UPDATE_WARRANTY_INSURANCE_QUICK_NAME:
      return {
        ...state,
        quickName: action.payload,
      };
    case UPDATE_WARRANTY_INSURANCE_EXPIRE_DATE:
      return {
        ...state,
        policyExpiryDate: action.payload,
      };
    case UPDATE_WARRANTY_INSURANCE_DUE_DATE_REMAINDERS:
      return {
        ...state,
        dueDateReminderTypeIndex: action.payload,
      };
    case RESET_WARRANTY_INSURANCE_DATA:
      return {
        ...initialState,
      };
    default:
      return state;
  }
}
