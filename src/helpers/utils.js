import React, {useEffect, useRef, useState} from 'react';
import {Alert, Dimensions, Linking, Platform, StatusBar} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import moment from 'moment';
import CarInsuranceIcon
  from '../../asserts/Images/Insurances/MotorInsurances/MotorInsurance.png';
import HealthInsuranceIcon
  from '../../asserts/Images/Insurances/HealthInsurances/HealhInsuranceMain.png';
import PropertyInsuranceIcon
  from '../../asserts/Images/Insurances/PropertyInsurances/PropertyInsuranceMain.png';
import BusinessInsuranceIcon
  from '../../asserts/Images/Insurances/Finances/FinanceMain.png';
import FinanceIcon
  from '../../asserts/Images/Insurances/Finances/FinanceMain.png';
import UtilityBillsIcon
  from '../../asserts/Images/Insurances/Utilities/UtilitiesMain.png';
import {store} from '../redux/store';

const {width, height} = Dimensions.get('window');
export const deviceWidth = width;
export const deviceHeight = Platform.OS === 'android' ?
    height - StatusBar.currentHeight :
    height;

export const getTextFieldValidationData = (text) => {
  const specialCharRegFormat = /[^\w\*]/;
  if (text === '' || text === undefined || text === null) {
    return {
      isValid: false,
      validationText: 'Field should not be empty',
    };
  } else if (specialCharRegFormat.test(text)) {
    return {
      isValid: false,
      validationText: 'Please enter without digits and special characters',
    };
  } else if (/\d/.test(text)) {
    return {
      isValid: false,
      validationText: 'Please enter without digits and special characters',
    };
  } else return {
    isValid: true,
    validationText: '',
  };
};

export const getEmailTextFieldValidationData = (text) => {
  const regName = /^(([^<>()\[\]\\.,;:\s@”]+(\.[^<>()\[\]\\.,;:\s@”]+)*)|(“.+”))@((\[[0–9]{1,3}\.[0–9]{1,3}\.[0–9]{1,3}\.[0–9]{1,3}])|(([a-zA-Z\-0–9]+\.)+[a-zA-Z]{2,}))$/;
  if (text === '' || text === undefined || text === null) {
    return {
      isValid: false,
      validationText: 'Field should not be empty',
    };
  } else if (!regName.test(text)) {
    return {
      isValid: false,
      validationText: 'Please enter a valid email',
    };
  } else return {
    isValid: true,
    validationText: '',
  };
};

export const getVerificationCodeFieldValidationData = verificationCode => {
  const regName = /^\d+$/;
  if (verificationCode === '' || verificationCode === undefined ||
      verificationCode === null) {
    return {
      isValid: true,//false,
      validationText: '',//'Field should not be empty',
    };
  } else if (!regName.test(verificationCode)) {
    return {
      isValid: true,//false,
      validationText: '',//'Please enter valid verification code',
    };
  } else if (verificationCode.length < 6) {
    return {
      isValid: true,//false,
      validationText: '',//'Enter 6 digit verification code',
    };
  } else return {
    isValid: true,
    validationText: '',
  };
};

export const getMobileNumberFieldValidationData = mobileNumber => {
  const regName = /^\d+$/;
  if (mobileNumber === '' || mobileNumber === undefined || mobileNumber ===
      null || mobileNumber.length <= 9) {
    return {
      isValid: false,
      validationText: 'Field should not be empty',
    };
  } else if (!regName.test(mobileNumber)) {
    return {
      isValid: false,
      validationText: 'Please enter valid mobile number',
    };
  } else return {
    isValid: true,
    validationText: '',
  };
};

export const validateTextField = text => {
  const specialCharRegFormat = /[^\w\*]/;
  if (specialCharRegFormat.test(text)) {
    return false;
  } else return !/\d/.test(text);
};

export const validateEmail = email => {
  const regName = /^(([^<>()\[\]\\.,;:\s@”]+(\.[^<>()\[\]\\.,;:\s@”]+)*)|(“.+”))@((\[[0–9]{1,3}\.[0–9]{1,3}\.[0–9]{1,3}\.[0–9]{1,3}])|(([a-zA-Z\-0–9]+\.)+[a-zA-Z]{2,}))$/;
  return regName.test(email);
};

export const GLOBAL_FONT_FAMILY = {
  HEADING: {
    Thin: Platform.OS === 'ios' ? 'SFProDisplay-Thin' : 'Roboto-Thin',
    Light: Platform.OS === 'ios' ? 'SFProDisplay-Light' : 'Roboto-Light',
    Regular: Platform.OS === 'ios' ? 'SFProDisplay-Regular' : 'Roboto-Regular',
    Medium: Platform.OS === 'ios' ? 'SFProDisplay-Semibold' : 'Roboto-Medium',//SFProDisplay-Medium
    SemiBold: Platform.OS === 'ios' ? 'SFProDisplay-Semibold' : 'Roboto-Bold',
    Bold: Platform.OS === 'ios' ? 'SFProDisplay-Bold' : 'Roboto-Bold',
    Black: Platform.OS === 'ios' ? 'SFProDisplay-Black' : 'Roboto-Black',
  },
  Thin: Platform.OS === 'ios' ? 'SFProText-Thin' : 'Roboto-Thin',
  Light: Platform.OS === 'ios' ? 'SFProText-Light' : 'Roboto-Light',
  Regular: Platform.OS === 'ios' ? 'SFProText-Regular' : 'Roboto-Regular',
  Medium: Platform.OS === 'ios' ? 'SFProText-Semibold' : 'Roboto-Medium',
  SemiBold: Platform.OS === 'ios' ? 'SFProText-Semibold' : 'Roboto-Bold',
  Bold: Platform.OS === 'ios' ? 'SFProText-Bold' : 'Roboto-Bold',
  Black: Platform.OS === 'ios' ? 'SFProText-Black' : 'Roboto-Black',
  // Vehicle number font
  NumberPlate: 'UKNumberPlate',
};

export const getPlatformBasedColor = (iosColor, androidColor) => {
  return Platform.OS === 'ios' ?
      iosColor || '#019ae8' :
      androidColor || '#019ae8';
};

export const debounce = (func, wait, immediate = false) => {
  let timeout;
  return (...args) => {
    const later = () => {
      timeout = null; // added this to set same behaviour as ES5
      if (!immediate) func(...args); // this is called conditionally, just like in the ES5 version
    };
    const callNow = immediate && !timeout;
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
    if (callNow) func(...args);
  };
};

export const useDebounce = (value, delay) => {
  // State and setters for debounced value
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
        // Update debounced value after delay
        const handler = setTimeout(() => {
          setDebouncedValue(value);
        }, delay);

        // Cancel the timeout if value changes (also on delay change or unmount)
        // This is how we prevent debounced value from updating if value is changed ...
        // .. within the delay period. Timeout gets cleared and restarted.
        return () => {
          clearTimeout(handler);
        };
      }, [value, delay], // Only re-call effect if value or delay changes
  );

  return debouncedValue;
};

export const callNumber = (phone) => {
  let phoneNumber = phone;
  if (Platform.OS !== 'android') {
    phoneNumber = `telprompt:${phone}`;
  } else {
    phoneNumber = `tel:${phone}`;
  }
  Linking.canOpenURL(phoneNumber).then(supported => {
    if (!supported) {
      Alert.alert('Phone number is not available');
    } else {
      return Linking.openURL(phoneNumber);
    }
  }).catch(err => console.log(err));
};

export const parseDate = date => moment(date).format('DD.MMM.YYYY');

export const TYPES_OF_INSURANCE = [
  'Comprehensive',
  'Third party, Fire & Theft',
  'Third party only',
];

export const INSURANCE_PAY_TYPE = [
  'Monthly',
  'Yearly',
];

export const CAR_INSURANCE_REMINDERS = [
  '1 Week before',
  '2 Weeks before',
  '1 Month before',
  '2 Months before',
];

export const HOME_EMERGENCY_POLICY_TYPES = [
  'Home owner Policy',
  'Landlord Policy',
];

export const BUILDING_TYPE = [
  'House',
  'Bungalow',
  'Apartment',
];

export const HOME_EMERGENCY_POLICY_COVERS = [
  'Boiler',
  'Plumbing',
  'Heating',
  'Electrical',
];

export const RECOVERY_POLICY_FEATURES = [
  'Personal',
  'Vehicle Specific',
  'National Recovery',
  'Road Side Assistance',
  'European Cover',
  'Home Start',
  'Onward Travel',
];

export const UTILITY_TYPES = [
  'Gas & Electricity',
  'Electricity Only',
];

export const UTILITY_METER_TYPES = [
  'Standard',
  'Multi-rate',
  'Smart',
];

export const UTILITY_ECONOMY_METER_TYPES = [
  'Economy 7',
  'Day Rate',
  'Night Rate',
];

export const UTILITY_PAYMENT_MODE = [
  'Monthly Direct Debit',
  'Quaterly Cash or Cheque',
  'Pay As You Go',
];

export const UTILITY_ENERGY_USE = [
  'I don’t know',
  'I know in kWh',
];

export const UTILITY_BROADBAND_SERVICES = [
  'TV',
  'Internet',
  'Phone',
  'Mobile SIM',
];

export const HOME_INSURANCE_TYPES = [
  'Building & contents',
  'Building only',
  'Contents only',
];

export const HOME_INSURANCE_REMAINDERS = [
  '1 Week before',
  '2 Weeks before',
  '1 Month before',
  '2 Months before',
];

export const MORTGAGE_TYPES = [
  'Fixed',
  'Variable',
];

export const PROPERTY_TYPES = [
  'Residential',
  'Buy-to-let',
  'Commercial',
];
export const HEALTH_INSURANCE_COVER_TYPE = [
  'Individual or joint cover',
  'Family health insurance',
  'International health insurance',
  'Dental insurance',
  'Healthcare cash plans',
];

export const HEALTH_INSURANCE_RENEWAL_TYPE = [
  'Monthly',
  'Yearly',
];

export const INSURANCE_DUE_REMINDERS = [
  '1 Week before',
  '2 Weeks before',
  '1 Month before',
  '2 Months before',
];

export const getInsuranceReminderListUsingDate = date => {
  if (typeof date !== 'undefined' && date !== null && date !== '') {
    const diffDays = Math.abs(
        moment().startOf('day').diff(moment(date).startOf('day'), 'days'));
    if (diffDays >= 60) {
      return INSURANCE_DUE_REMINDERS;
    } else if (diffDays >= 31 && diffDays <= 60) {
      return [
        '1 Week before',
        '2 Weeks before',
        '1 Month before',
      ];
    } else if (diffDays >= 13 && diffDays <= 30) {
      return [
        '1 Week before',
        '2 Weeks before',
      ];
    } else if (diffDays >= 8 && diffDays <= 13) {
      return [
        '2 Days before',
        '3 Days before',
        '1 Week before',
      ];
    } else if (diffDays >= 5 && diffDays <= 7) {
      return [
        '2 Days before',
        '3 Days before',
      ];
    } else if (diffDays === 4) {
      return ['2 Days before'];
    }
  } else return [];
};

export const useComponentWillMount = func => {
  const willMount = useRef(true);
  if (willMount.current) func();
  willMount.current = false;
};

export const getInsuranceDisplayName = name => {
  if (name == 'HeavyVehicle') {
    return 'Heavy Vehicle';
  } else if (name == 'Motorbike') {
    return 'Motor Bike';
  } else if (name == 'ElectricCar') {
    return 'Electric Car';
  } else if (name == 'ExtendedWarranty') {
    return 'Extended Warranty';
  } else if (name == 'Roadside_Recovery') {
    return 'Roadside Recovery';
  } else if (name == 'CriticalIllness') {
    return 'Critical Illness';
  } else if (name == 'MortgageProtection') {
    return 'Mortgage Protection';
  } else if (name == 'HomeEmergencyCover') {
    return 'Home Emergency';
  } else if (name == 'GasAndElectricity') {
    return 'Gas And Electricity';
  } else return name;
};

export const POLICIES_COLOR_SCHEMA = {
  '0': {
    text: 'Motor Insurances',
    color: 'rgb(145, 115, 185)',
    graphColor: 'rgb(145, 115, 185)',//'#C8B9DC',
    topColor: 'rgb(233, 218, 255)',
    bottomColor: 'rgb(244, 238, 250)',
    bgColor: 'rgb(241, 232, 255)',
    icon: 'car-sport-outline',
    imagePath: CarInsuranceIcon,
    policyCardsBgColor: 'rgb(242, 235, 250)',
    subCategory: {
      'Car': {
        imagePath: require(
            '../../asserts/Images/Insurances/MotorInsurances/CarInsurance.png'),
        archivedImagePath: require(
            '../../asserts/Images/Insurances/MotorInsurances/CarInsuranceGrey.png'),
      },
      'Motorbike': {
        imagePath: require(
            '../../asserts/Images/Insurances/MotorInsurances/MotorcycleInsurance.png'),
        archivedImagePath: require(
            '../../asserts/Images/Insurances/MotorInsurances/MotorcycleInsuranceGrey.png'),
      },
      'Boat': {
        imagePath: require(
            '../../asserts/Images/Insurances/MotorInsurances/BoatInsurance.png'),
        archivedImagePath: require(
            '../../asserts/Images/Insurances/MotorInsurances/BoatInsuranceGrey.png'),
      },
      'Caravan': {
        imagePath: require(
            '../../asserts/Images/Insurances/MotorInsurances/CaravanInsurance.png'),
        archivedImagePath: require(
            '../../asserts/Images/Insurances/MotorInsurances/CaravanInsuranceGrey.png'),
      },
      'ElectricCar': {
        imagePath: require(
            '../../asserts/Images/Insurances/MotorInsurances/ElectricCarInsurance.png'),
        archivedImagePath: require(
            '../../asserts/Images/Insurances/MotorInsurances/ElectricCarInsuranceGrey.png'),
      },
      'HeavyVehicle': {
        imagePath: require(
            '../../asserts/Images/Insurances/MotorInsurances/heavyVehicle.png'),
        archivedImagePath: require(
            '../../asserts/Images/Insurances/MotorInsurances/heavyVehicleGrey.png'),
      },
      'Van': {
        imagePath: require(
            '../../asserts/Images/Insurances/MotorInsurances/VanInsurance.png'),
        archivedImagePath: require(
            '../../asserts/Images/Insurances/MotorInsurances/VanInsuranceGrey.png'),
      },
      'ExtendedWarranty': {
        imagePath: require(
            '../../asserts/Images/Insurances/MotorInsurances/ExtendedWarranty.png'),
        archivedImagePath: require(
            '../../asserts/Images/Insurances/MotorInsurances/ExtendedWarrantyGrey.png'),
      },
      'Gap': {
        imagePath: require(
            '../../asserts/Images/Insurances/MotorInsurances/GapInsurance.png'),
        archivedImagePath: require(
            '../../asserts/Images/Insurances/MotorInsurances/GapInsuranceGrey.png'),
      },
      'Roadside_Recovery': {
        imagePath: require(
            '../../asserts/Images/Insurances/MotorInsurances/EmergencyAssistance.png'),
        archivedImagePath: require(
            '../../asserts/Images/Insurances/MotorInsurances/EmergencyAssistanceGrey.png'),
      },
    },
  },
  '2': {
    text: 'Health Insurances',
    color: 'rgb(85, 154, 204)',
    graphColor: 'rgb(85, 154, 204)',//'#AACCE5',
    topColor: 'rgb(201, 228, 250)',
    bottomColor: 'rgb(232, 244, 253)',
    bgColor: 'rgb(222, 240, 254)',
    icon: 'medkit-outline',
    imagePath: HealthInsuranceIcon,
    policyCardsBgColor: 'rgb(232, 244, 253)',
    subCategory: {
      'Health': {
        imagePath: require(
            '../../asserts/Images/Insurances/HealthInsurances/HealthInsurance.png'),
        archivedImagePath: require(
            '../../asserts/Images/Insurances/HealthInsurances/HealthInsuranceGrey.png'),
      },
      'CriticalIllness': {
        imagePath: require(
            '../../asserts/Images/Insurances/HealthInsurances/CriticalIllness.png'),
        archivedImagePath: require(
            '../../asserts/Images/Insurances/HealthInsurances/CriticalIllnessGrey.png'),
      },
    },
  },
  '1': {
    text: 'Property Insurances',
    color: 'rgb(177, 98, 100)',
    graphColor: 'rgb(177, 98, 100)',//'#D8B0B1',
    topColor: 'rgb(232, 217, 223)',
    bottomColor: 'rgb(248, 240, 243)',
    bgColor: 'rgb(243, 221, 222)',
    icon: 'home-outline',
    imagePath: PropertyInsuranceIcon,
    policyCardsBgColor: 'rgb(243, 228, 229)',
    subCategory: {
      'Home': {
        imagePath: require(
            '../../asserts/Images/Insurances/PropertyInsurances/HomeInsurance.png'),
        archivedImagePath: require(
            '../../asserts/Images/Insurances/PropertyInsurances/HomeInsuranceGrey.png'),
      },
      'MortgageProtection': {
        imagePath: require(
            '../../asserts/Images/Insurances/PropertyInsurances/MortgageInformation.png'),
        archivedImagePath: require(
            '../../asserts/Images/Insurances/PropertyInsurances/MortgageInformationGrey.png'),
      },
      'HomeEmergencyCover': {
        imagePath: require(
            '../../asserts/Images/Insurances/PropertyInsurances/LandlordInsurance.png'),
        archivedImagePath: require(
            '../../asserts/Images/Insurances/PropertyInsurances/LandlordInsuranceGrey.png'),
      },
    },
  },
  '5': {
    text: 'Business Insurances',
    color: 'rgb(58, 133, 148)',
    graphColor: '#9CC2C9',
    topColor: 'rgb(206, 234, 237)',
    bottomColor: 'rgb(238, 249, 250)',
    bgColor: 'rgb(219, 237, 241)',
    icon: 'home-outline',
    imagePath: BusinessInsuranceIcon,
    policyCardsBgColor: 'rgb(226, 242, 244)',
    subCategory: {},
  },
  '4': {
    text: 'Finances Insurances',
    color: 'rgb(88, 135, 52)',
    graphColor: '#ABC399',
    topColor: 'rgb(216, 228, 233)',
    bottomColor: 'rgb(239, 247, 250)',
    bgColor: 'rgb(226, 240, 214)',
    icon: 'home-outline',
    imagePath: FinanceIcon,
    policyCardsBgColor: 'rgb(232, 248, 221)',
    subCategory: {},
  },
  '6': {
    text: 'Digital Wallet',
    color: 'rgb(88, 135, 52)',
    graphColor: '#ABC399',
    topColor: 'rgb(216, 228, 233)',
    bottomColor: 'rgb(239, 247, 250)',
    bgColor: 'rgb(226, 240, 214)',
    icon: 'home-outline',
    imagePath: FinanceIcon,
    policyCardsBgColor: 'rgb(232, 248, 221)',
    subCategory: {
      'Passport': {
        imagePath: require(
            '../../asserts/Images/passport.png'),
        archivedImagePath: require(
            '../../asserts/Images/passport.png'),
      },
      'DrivingLicense': {
        imagePath: require(
            '../../asserts/Images/DrivingLicense.png'),
        archivedImagePath: require(
            '../../asserts/Images/DrivingLicense.png'),
      },
    },
  },
  '3': {
    text: 'Utility Bills\n',
    color: 'rgb(151, 98, 15)',
    graphColor: 'rgb(151, 98, 15)',//'#CBB087',
    topColor: 'rgb(242, 219, 213)',
    bottomColor: 'rgb(248, 240, 243)',
    bgColor: 'rgb(251, 230, 198)',
    icon: 'home-outline',
    imagePath: UtilityBillsIcon,
    policyCardsBgColor: 'rgb(251, 240, 222)',
    subCategory: {
      'GasAndElectricity': {
        imagePath: require(
            '../../asserts/Images/Insurances/Utilities/GasElecNew.png'),
        archivedImagePath: require(
            '../../asserts/Images/Insurances/Utilities/GasElecGrey.png'),
      },
      'Broadband': {
        imagePath: require(
            '../../asserts/Images/Insurances/Utilities/Broadband.png'),
        archivedImagePath: require(
            '../../asserts/Images/Insurances/Utilities/BroadbandGrey.png'),
      },
    },
  },
};

export const INSURANCE_TYPES = {
  'motor': {
    text: 'Motor Insurances',
    color: 'rgb(153, 122, 193)',
    topColor: 'rgb(233, 218, 255)',
    bottomColor: 'rgb(244, 238, 250)',
    bgColor: 'rgb(244, 238, 250)',
    icon: 'car-sport-outline',
    imagePath: CarInsuranceIcon,
    subCategory: {
      'Car': {
        imagePath: require(
            '../../asserts/Images/Insurances/MotorInsurances/CarInsurance.png'),
        archivedImagePath: require(
            '../../asserts/Images/Insurances/MotorInsurances/CarInsuranceGrey.png'),
      },
      'Motorbike': {
        imagePath: require(
            '../../asserts/Images/Insurances/MotorInsurances/MotorcycleInsurance.png'),
        archivedImagePath: require(
            '../../asserts/Images/Insurances/MotorInsurances/MotorcycleInsuranceGrey.png'),
      },
      'ExtendedWarranty': {
        imagePath: require(
            '../../asserts/Images/Insurances/MotorInsurances/ExtendedWarranty.png'),
        archivedImagePath: require(
            '../../asserts/Images/Insurances/MotorInsurances/ExtendedWarrantyGrey.png'),
      },
      'Gap': {
        imagePath: require(
            '../../asserts/Images/Insurances/MotorInsurances/GapInsurance.png'),
        archivedImagePath: require(
            '../../asserts/Images/Insurances/MotorInsurances/GapInsuranceGrey.png'),
      },
      'Roadside_Recovery': {
        imagePath: require(
            '../../asserts/Images/Insurances/MotorInsurances/EmergencyAssistance.png'),
        archivedImagePath: require(
            '../../asserts/Images/Insurances/MotorInsurances/EmergencyAssistanceGrey.png'),
      },
    },
  },
  'health': {
    text: 'Health Insurances',
    color: 'rgb(97, 165, 215)',
    topColor: 'rgb(201, 228, 250)',
    bottomColor: 'rgb(232, 244, 253)',
    bgColor: 'rgb(232, 244, 253)',
    icon: 'medkit-outline',
    imagePath: HealthInsuranceIcon,
    subCategory: {
      'Health': {
        imagePath: require(
            '../../asserts/Images/Insurances/HealthInsurances/HealthInsurance.png'),
        archivedImagePath: require(
            '../../asserts/Images/Insurances/HealthInsurances/HealthInsuranceGrey.png'),
      },
    },
  },
  'property': {
    text: 'Property Insurances',
    color: 'rgb(157, 128, 137)',
    topColor: 'rgb(232, 217, 223)',
    bottomColor: 'rgb(248, 240, 243)',
    bgColor: 'rgb(248, 240, 243)',
    icon: 'home-outline',
    imagePath: PropertyInsuranceIcon,
    subCategory: {
      'Home': {
        imagePath: require(
            '../../asserts/Images/Insurances/PropertyInsurances/HomeInsurance.png'),
        archivedImagePath: require(
            '../../asserts/Images/Insurances/PropertyInsurances/HomeInsuranceGrey.png'),
      },
      'MortgageProtection': {
        imagePath: require(
            '../../asserts/Images/Insurances/PropertyInsurances/MortgageInsurance.png'),
        archivedImagePath: require(
            '../../asserts/Images/Insurances/PropertyInsurances/MortgageInsuranceGrey.png'),
      },
    },
  },
  'business': {
    text: 'Business Insurances',
    color: 'rgb(53, 187, 202)',
    topColor: 'rgb(206, 234, 237)',
    bottomColor: 'rgb(238, 249, 250)',
    bgColor: 'rgb(238, 249, 250)',
    icon: 'home-outline',
    imagePath: BusinessInsuranceIcon,
    subCategory: {},
  },
  'finances': {
    text: 'Finances',
    color: 'rgb(117, 151, 168)',
    topColor: 'rgb(216, 228, 233)',
    bottomColor: 'rgb(239, 247, 250)',
    bgColor: 'rgb(239, 247, 250)',
    icon: 'home-outline',
    imagePath: FinanceIcon,
    subCategory: {},
  },
  'utility': {
    text: 'Utility Bills',
    color: 'rgb(233, 118, 91)',
    topColor: 'rgb(242, 219, 213)',
    bottomColor: 'rgb(248, 240, 243)',
    bgColor: 'rgb(248, 240, 243)',
    icon: 'home-outline',
    imagePath: UtilityBillsIcon,
    subCategory: {
      'GasElectricity': {
        imagePath: require(
            '../../asserts/Images/Insurances/PropertyInsurances/HomeInsurance.png'),
        archivedImagePath: require(
            '../../asserts/Images/Insurances/PropertyInsurances/HomeInsuranceGrey.png'),
      },
      'Broadband': {
        imagePath: require(
            '../../asserts/Images/Insurances/PropertyInsurances/MortgageInformation.png'),
        archivedImagePath: require(
            '../../asserts/Images/Insurances/PropertyInsurances/MortgageInformationGrey.png'),
      },
    },
  },
};

export const getDMYFromDateString = dateString => {
  if (dateString) {
    const splitDateString = ('' + dateString).split(' ');
    return `${splitDateString[1]} ${splitDateString[2]} ${splitDateString[3]}`;
  } else return '';
};

export const getDDMMYYYYFormat = dateString => {
  if (dateString) {
    //isSame(moment(), 'day');
    return moment(dateString).format('DD.MMM.YYYY');
  } else return '';
};

export const fetchNewSessionToken = async (customerId, kyctoken) => {
  let tempCustomerId = '', tempKycToken = '';

  if (customerId && kyctoken) {
    tempCustomerId = customerId;
    tempKycToken = kyctoken;
  } else {
    const data = await AsyncStorage.multiGet(['customerId', 'kyctoken']);
    tempCustomerId = data[0][1];
    tempKycToken = data[1][1];
  }

  return new Promise((resolve, reject) => {
    axios.get(
        `https://api.onesurance.co.uk/customer/${tempCustomerId}/token/session?id=${tempCustomerId}`,
        {
          headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
            'Authorization': tempKycToken,
          },
        }).
        then(response => {
          const {status, sessiontoken} = response.data;
          if (status === 'success') {
            AsyncStorage.setItem('sessiontoken', sessiontoken);
            resolve(sessiontoken);
          } else reject('Error while getting new session token');
        }).
        catch(error => reject(error));
  });
};

export const isEmptyObject = obj => Object.getOwnPropertyNames(obj).length ===
    0 && Object.getOwnPropertySymbols(obj).length === 0 &&
    Object.getPrototypeOf(obj) === Object.prototype;

export const parseAddress = address => {
  if (address) {
    let splitAddressAry = address.split(',');
    let doorAndStreet = splitAddressAry[0] ?? '';

    if (doorAndStreet.match(/^\d/)) {
      const [doorNumber = '', ...streetName] = doorAndStreet.split(' ');
      return {
        doorNumber,
        streetName: streetName ? streetName.join(' ') : '',
        postcode: splitAddressAry.length > 0 ?
            (splitAddressAry[splitAddressAry.length - 1]).trim() :
            '',
      };
    } else {
      return {
        doorNumber: '',
        streetName: doorAndStreet,
        postcode: splitAddressAry.length > 0 ?
            (splitAddressAry[splitAddressAry.length - 1]).trim() :
            '',
      };
    }
  } else return {
    doorNumber: '',
    streetName: '',
    postcode: '',
  };
};

export const isExpired = (date, dateFormat) => {
  if (typeof date !== 'undefined' && date !== null) {
    const givenDate = moment(date, dateFormat);
    const today = moment();
    const diffDays = givenDate.diff(today, 'days');
    return diffDays < 0;
  } else return false;
};

export const getExpiryStatus = (date, dateFormat = 'DD.MMM.YYYY') => {
  if (typeof date !== 'undefined' && date !== null) {
    const givenDate = moment(date + '00:00', dateFormat + 'hh:mm');
    const today = moment();
    const diffDays = givenDate.diff(today, 'days');

    if (diffDays < 0) {
      const isExpiringToday = moment(date, 'DD.MMM.YYYY').
          isSame(moment(), 'day');
      if (isExpiringToday) {
        return 1;
      } else {
        // Expired
        return 0;
      }
    } else if (diffDays < 6) {
      // Expiring in a week
      return 2;
    } else {
      // Not expiring
      return 3;
    }
  } else return 3;
};

export const checkExpiryInAWeek = (expireDate, objectId) => {
  let weekExpiry = false;

  if (typeof expireDate !== 'undefined' && expireDate !== null) {
    const givenDate = moment(expireDate, 'DD.MMM.YYYY');
    const today = moment();
    const diffDays = givenDate.diff(today, 'days');

    if (diffDays < 8 || objectId) {
      weekExpiry = true;
    }
  }

  return weekExpiry;
};

export const capitalize = (str, lower = false) => (lower ?
    str.toLowerCase() :
    str).replace(/(?:^|\s|["'([{])+\S/g, match => match.toUpperCase());

export const getIndexesByArrayValues = (arr, selectedArr) => {
  let indexes = [];
  selectedArr.forEach(value => {
    const currIndex = arr.indexOf(value);
    if (currIndex > -1) {
      indexes.push(currIndex);
    }
  });
  return indexes;
};

export const checkForNewNotifications = list => {
  const foundIndex = list.findIndex(item => item.readStatus === false);
  return foundIndex > -1;
};

export const getUnreadNotificationBellCount = () => {
  const {notificationsList} = store.getState().util;
  console.log(notificationsList);
  let count = 0;
  notificationsList.forEach(item => {
    if (item.readStatus === false) count += 1;
  });
  console.log(count);
  return count === 0 ? null : count;
};

export const getInsurancePremiumText = (
    insurancePrice, insuranceRenewalTypeIndex) => {
  let text = '';
  if (insurancePrice && insuranceRenewalTypeIndex > -1) {
    text = `£${insurancePrice} per ${insuranceRenewalTypeIndex === 0 ?
        'month' :
        'year'}`;
  }
  return text;
};
