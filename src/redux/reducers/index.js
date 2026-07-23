import {combineReducers} from 'redux';
import Util from './util/Util';
import UserData from './user_data_/UserData';
import Register from './register/Register';
import AddCarInsurance from './add_car_insirance/AddCarInsurance';
import AddHealthInsurance from './add_health_insurance/AddHealthInsurance';
import AddCriticalIllnessInsurance
  from './add_critical_illness_insurance/AddCriticalIllnessInsurance';
import AddHomeInsurance from './add_home_insurance/AddHomeInsurance';
import AddHomeEmergency from './add_home_emergency/AddHomeEmergency';
import AddMortgageInformation
  from './add_mortgage_information/AddMortgageInformation';
import AddBikeInsurance from './add_bike_insurance/AddBikeInsurance';
import AddRecoveryPolicy from './add_recovery_policy/AddRecoveryPolicy';
import AddGapInsurance from './add_gap_insurance/AddGapInsurance';
import SaveAddress from './save_address/SaveAddress';
import AddGasElectricityBills
  from './add_gas_electricity_bills/AddGasElectricityBills';
import AddBroadbanBills from './add_broadband_bills/AddBroadbanBills';
import AddWarrantyInsurance
  from './add_warranty_insurance/AddWarrantyInsurance';
import Wallet from './wallet/Wallet';

export default combineReducers({
  wallet: Wallet,
  util: Util,
  userData: UserData,
  register: Register,
  addCarInsurance: AddCarInsurance,
  addHealthInsurance: AddHealthInsurance,
  addCriticalIllnessInsurance: AddCriticalIllnessInsurance,
  addHomeInsurance: AddHomeInsurance,
  addHomeEmergency: AddHomeEmergency,
  addMortgageInformation: AddMortgageInformation,
  addBikeInsurance: AddBikeInsurance,
  addRecoveryPolicy: AddRecoveryPolicy,
  addGapInsurance: AddGapInsurance,
  addWarrantyInsurance: AddWarrantyInsurance,
  saveAddress: SaveAddress,
  addGasElectricityBills: AddGasElectricityBills,
  addBroadbanBills: AddBroadbanBills,
});
