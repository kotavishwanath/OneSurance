import {createSelector} from 'reselect';

// Selectors
// Registration Selectors
const getRegisterFirstLastNameDataSelector = state => {
  const {firstNameData, lastNameData} = state.register;
  return {
    firstNameData,
    lastNameData,
  };
};
const getRegisterEmailMobileNumberDataSelector = state => {
  const {emailData, mobileNumberData} = state.register;
  return {
    emailData,
    mobileNumberData,
  };
};
const getRegisterMobileNumberDataSelector = state => {
  const {countryData, value} = state.register.mobileNumberData;
  return {
    countryData,
    mobileNumber: value,
  };
};
const getRegisterPasscodeSelector = state => state.register.passcode;
const getRegisterOtpDataSelector = state => state.register.alert;

// Saved address
const getSavedAddressSelector = state => state.saveAddress.address;

// Add Car Insurance Selectors
const getCarRegistrationNumberSelector = state => state.addCarInsurance.registrationNumber;
const getCarPolicyNumberSelector = state => state.addCarInsurance.policyNumber;
const getCarPolicyNumberAndExpiryDateSelector = ({
                                                   addCarInsurance: {
                                                     policyNumber,
                                                     policyExpiryDate,
                                                   },
                                                 }) => ({
  policyNumber,
  policyExpiryDate,
});
const getMoreCarInsurancePolicyDetailsSelector = ({
                                                    addCarInsurance: {
                                                      insuranceProvider,
                                                      insuranceCoverTypeIndex,
                                                      policyNumber,
                                                      insurancePrice,
                                                      insurancePayTypeIndex,
                                                    },
                                                  }) => ({
  insuranceProvider,
  insuranceCoverTypeIndex,
  policyNumber,
  insurancePrice,
  insurancePayTypeIndex,
});
const getCarInsuranceFinalBitsDataSelector = ({
                                                addCarInsurance: {
                                                  quickName,
                                                  policyExpiryDate,
                                                  dueDateReminderTypeIndex,
                                                },
                                              }) => ({
  quickName,
  policyExpiryDate,
  dueDateReminderTypeIndex,
});
const getAddCarInsuranceDateSelector = state => state.addCarInsurance;

// Add Bike Insurance Selectors
const getBikeRegistrationNumberSelector = state => state.addBikeInsurance.registrationNumber;
const getBikeModelDetailsSelector = state => state.addBikeInsurance.modelDetails;
const getBikeInsurancePolicyDetailsSelector = ({
                                                 addBikeInsurance: {
                                                   insuranceProvider,
                                                   insuranceCoverTypeIndex,
                                                   policyNumber,
                                                   insurancePrice,
                                                   insurancePayTypeIndex,
                                                 },
                                               }) => ({
  insuranceProvider,
  insuranceCoverTypeIndex,
  policyNumber,
  insurancePrice,
  insurancePayTypeIndex,
});
const getBikeInsuranceFinalBitsSelector = ({
                                             addBikeInsurance: {
                                               quickName,
                                               policyExpiryDate,
                                               dueDateReminderTypeIndex,
                                             },
                                           }) => ({
  quickName,
  policyExpiryDate,
  dueDateReminderTypeIndex,
});
const getBikeInsuranceFullDetailsSelector = state => state.addBikeInsurance;

// Add Recovery Insurance Selectors
const getRecoveryVehicleRegistrationNumberSelector = state => state.addRecoveryPolicy.registrationNumber;
const getRecoveryVehicleModelDetailsSelector = state => state.addRecoveryPolicy.modelDetails;
const getRecoveryInsurancePolicyDetailsSelector = ({
                                                     addRecoveryPolicy: {
                                                       insuranceProvider,
                                                       insuranceCoverTypeIndex,
                                                       policyNumber,
                                                       insurancePrice,
                                                       insurancePayTypeIndex,
                                                     },
                                                   }) => ({
  insuranceProvider,
  insuranceCoverTypeIndex,
  policyNumber,
  insurancePrice,
  insurancePayTypeIndex,
});
const getRecoveryInsuranceFinalBitsSelector = ({
                                                 addRecoveryPolicy: {
                                                   quickName,
                                                   policyExpiryDate,
                                                   dueDateReminderTypeIndex,
                                                 },
                                               }) => ({
  quickName,
  policyExpiryDate,
  dueDateReminderTypeIndex,
});
const getRecoveryInsuranceFullDetailsSelector = state => state.addRecoveryPolicy;

// Add Health Insurance Selectors
const getHealthPolicyDetailsSelector = ({
                                          addHealthInsurance: {
                                            isCustomPolicyOwnerNameIndex,
                                            policyOwnerName,
                                            policyNumber,
                                            policyExpireDate,
                                          },
                                        }) => ({
  isCustomPolicyOwnerNameIndex,
  policyOwnerName,
  policyNumber,
  policyExpireDate,
});

const getMoreHealthPolicyDetailsSelector = ({
                                              addHealthInsurance: {
                                                insuranceProvider,
                                                insuranceCoverTypeIndex,
                                                insuranceRenewalTypeIndex,
                                                policyNumber,
                                                insurancePrice,
                                              },
                                            }) => ({
  insuranceProvider,
  insuranceCoverTypeIndex,
  insuranceRenewalTypeIndex,
  policyNumber,
  insurancePrice,
});

// Add Home Insurance Selectors
const getHomeAddressSelector = state => state.addHomeInsurance.address;
const getHomeAddressWithManualEntrySelector = state => state.addHomeInsurance.fullAddress;
const getHomeAddressPostcodeSelector = state => state.addHomeInsurance.postcode;
const getMoreHomeInsurancePolicyDetailsSelector = ({
                                                     addHomeInsurance: {
                                                       insuranceProvider,
                                                       contents,
                                                       insurancePrice,
                                                       policyNumber,
                                                       interestRate,
                                                       insurancePayTypeIndex,
                                                     },
                                                   }) => ({
  insuranceProvider,
  contents,
  insurancePrice,
  interestRate,
  policyNumber,
  insurancePayTypeIndex,
});
const getHomeInsuranceFinalBitsSelector = ({
                                             addHomeInsurance: {
                                               policyExpireDate,
                                               quickName,
                                               dueDateRemainderTypeIndex,
                                             },
                                           }) => ({
  policyExpireDate,
  quickName,
  dueDateRemainderTypeIndex,
});
const getHomeInsuranceFullDetailsSelector = ({addHomeInsurance}) => addHomeInsurance; //state => state.addHomeInsurance; 'Object distruction ES5'

// Add Mortgage Information Selectors
const getMortgageInformationAddressSelector = state => state.addMortgageInformation.fullAddress;
const getMortgageInformationPropertyTypeSelector = state => state.addMortgageInformation.propertyIndex;
const getMortgageInformationPolicyDetailsSelector = ({
                                                       addMortgageInformation: {
                                                         fullAddress,
                                                         insuranceProvider,
                                                         insuranceTypeIndex,
                                                         policyNumber,
                                                         interestRate,
                                                         insurancePrice,
                                                         insurancePayTypeIndex,
                                                       },
                                                     }) => ({
  fullAddress,
  insuranceProvider,
  insuranceTypeIndex,
  policyNumber,
  interestRate,
  insurancePrice,
  insurancePayTypeIndex,
});
const getMortgageInformationFinalBitsSelector = ({
                                                   addMortgageInformation: {
                                                     policyExpireDate,
                                                     quickName,
                                                     dueDateRemainderTypeIndex,
                                                   },
                                                 }) => ({
  policyExpireDate,
  quickName,
  dueDateRemainderTypeIndex,
});
const getMortgageInformationFullDetailsSelector = state => state.addMortgageInformation; //({addMortgageInformation}) => addMortgageInformation;

//---------------------------------------------------------------------//

// Reselectors
// Registration Reselectors
export const getRegisterFirstLastNameDataReselector = createSelector(
    getRegisterFirstLastNameDataSelector,
    firstLastNameData => firstLastNameData);
export const getRegisterEmailMobileNumberDataReselector = createSelector(
    getRegisterEmailMobileNumberDataSelector,
    emailMobileNumberData => emailMobileNumberData);
export const getRegisterMobileNumberDataReselector = createSelector(
    getRegisterMobileNumberDataSelector, mobileNumberData => mobileNumberData);
export const getRegisterOtpDataReselector = createSelector(
    getRegisterOtpDataSelector, otpData => otpData);
export const getRegisterPasscodeReselector = createSelector(
    getRegisterPasscodeSelector, passcode => passcode);

// Saved Address Reselectors
export const getSavedAddressReselector = createSelector(getSavedAddressSelector,
    address => address);

// Add Car Insurance Reselectors
export const getCarRegistrationNumberReselector = createSelector(
    getCarRegistrationNumberSelector,
    carRegistrationNumber => carRegistrationNumber);
export const getCarPolicyNumberReselector = createSelector(
    getCarPolicyNumberSelector, carPolicyNumber => carPolicyNumber);
export const getCarPolicyNumberAndExpiryDateReselector = createSelector(
    getCarPolicyNumberAndExpiryDateSelector,
    policyNumberAndExpiryDate => policyNumberAndExpiryDate);
export const getMoreCarInsurancePolicyDetailsReselector = createSelector(
    getMoreCarInsurancePolicyDetailsSelector,
    moreCarInsurancePolicyDetails => moreCarInsurancePolicyDetails);
export const getCarInsuranceFinalBitsDataReselector = createSelector(
    getCarInsuranceFinalBitsDataSelector,
    carInsuranceFinalBits => carInsuranceFinalBits);
export const getAddCarInsuranceDateReselector = createSelector(
    getAddCarInsuranceDateSelector, addCarInsurance => addCarInsurance);

// Add Bike Insurance Reselectors
export const getBikeRegistrationNumberReSelector = createSelector(
    getBikeRegistrationNumberSelector,
    bikeRegistrationNumber => bikeRegistrationNumber);
export const getBikeModelDetailsReSelector = createSelector(
    getBikeModelDetailsSelector, bikeModelDetails => bikeModelDetails);
export const getBikeInsurancePolicyDetailsReselector = createSelector(
    getBikeInsurancePolicyDetailsSelector,
    bikePolicyDetails => bikePolicyDetails);
export const getBikeInsuranceFinalBitsReselector = createSelector(
    getBikeInsuranceFinalBitsSelector,
    bikeInsuranceFinalBits => bikeInsuranceFinalBits);
export const getBikeInsuranceFullDetailsReselector = createSelector(
    getBikeInsuranceFullDetailsSelector,
    bikeInsuranceFullDetails => bikeInsuranceFullDetails);

// Add Recovery Insurance Reselectors
export const getRecoveryVehicleRegistrationNumberReSelector = createSelector(
    getRecoveryVehicleRegistrationNumberSelector,
    recoveryVehiclRegistrationNumber => recoveryVehiclRegistrationNumber);
export const getRecoveryVehicleModelDetailsReSelector = createSelector(
    getRecoveryVehicleModelDetailsSelector,
    recoveryVehicleModelDetails => recoveryVehicleModelDetails);
export const getRecoveryInsurancePolicyDetailsReSelector = createSelector(
    getRecoveryInsurancePolicyDetailsSelector,
    recoveryPolicyDetails => recoveryPolicyDetails);
export const getRecoveryInsuranceFinalBitsReSelector = createSelector(
    getRecoveryInsuranceFinalBitsSelector,
    recoveryInsuranceFinalBits => recoveryInsuranceFinalBits);
export const getRecoveryInsuranceFullDetailsReSelector = createSelector(
    getRecoveryInsuranceFullDetailsSelector,
    recoveryInsuranceFullDetails => recoveryInsuranceFullDetails);

// Add Health Insurance Reselectors
export const getHealthPolicyDetailsReselector = createSelector(
    getHealthPolicyDetailsSelector,
    healthInsurancePolicyDetails => healthInsurancePolicyDetails);
export const getMoreHealthPolicyDetailsReselector = createSelector(
    getMoreHealthPolicyDetailsSelector,
    healthMoreInsurancePolicyDetails => healthMoreInsurancePolicyDetails);

// Add Home Insurance Reselectors
export const getHomeAddressReselector = createSelector(getHomeAddressSelector,
    address => address);
export const getHomeAddressWithManualEntryReselector = createSelector(
    getHomeAddressWithManualEntrySelector, fullAddress => fullAddress);
export const getHomeAddressPostcodeReselector = createSelector(
    getHomeAddressPostcodeSelector, postcode => postcode);
export const getMoreHomeInsurancePolicyDetailsReselector = createSelector(
    getMoreHomeInsurancePolicyDetailsSelector,
    moreHomeInsurancePolicyDetails => moreHomeInsurancePolicyDetails);
export const getHomeInsuranceFinalBitsReselector = createSelector(
    getHomeInsuranceFinalBitsSelector,
    homeInsuranceFinalBitsDetails => homeInsuranceFinalBitsDetails);
export const getFullHomeInsuranceDetailsReselector = createSelector(
    getHomeInsuranceFullDetailsSelector, addHomeInsurance => addHomeInsurance);

// Add Mortgage Information Reselectors
export const getMortgageInformationAddressReselecotr = createSelector(
    getMortgageInformationAddressSelector, fullAddress => fullAddress);
export const getMortgageInformationPropertyTypeReselector = createSelector(
    getMortgageInformationPropertyTypeSelector, propertyIndex => propertyIndex);
export const getMortgageInformationPolicyDetailsReselector = createSelector(
    getMortgageInformationPolicyDetailsSelector,
    mortgageInformationPolicyDetails => mortgageInformationPolicyDetails);
export const getMortgageInformationFinalBitsReselector = createSelector(
    getMortgageInformationFinalBitsSelector,
    mortgageInformationFinalBits => mortgageInformationFinalBits);
export const getMortgageInformationFullDetailsReselector = createSelector(
    getMortgageInformationFullDetailsSelector,
    mortgageInformationFullDetails => mortgageInformationFullDetails);
