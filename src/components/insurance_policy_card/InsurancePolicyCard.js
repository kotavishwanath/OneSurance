import React from 'react';
import {Image, Pressable, Text, View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons';
import PropTypes from 'prop-types';
import {
  getExpiryStatus,
  GLOBAL_FONT_FAMILY,
  parseAddress,
  POLICIES_COLOR_SCHEMA,
} from '../../helpers/utils';
import {globalStyles} from '../../helpers/globalStyles';
import {smallCardStyles} from '../policy_expiry_card/PolicyExpiryCardStyles';
import {styles} from './InsurancePolicyCardStyles';
import {P} from '../index';
import calendar from '../../../asserts/Images/calendar.png';
import ChevronRight from '../../../asserts/Images/ChevronRight.png';

const getCalculatedPolicyCardData = data => {
  const {productId = '', productType = ''} = data || {};
  const defaultObj = {
    categoryType: '-1',
    insuranceTypeText: '',
    headingText: '',
    subHeadingText: '',
    expiryText: '',
    insuranceProvider: {},
  };

  if (productId === 'Motor') {
    if (productType === 'Car') {
      const {
        vehicleRegistrationNumber,
        qucikName,
        vehicleDetails,
        expireDate,
        insuranceProvider,
      } = data;
      return {
        categoryType: '0',
        insuranceTypeText: `Car Insurance`,
        headingText: vehicleRegistrationNumber[0] ?? '',
        subHeadingText: `${qucikName}${vehicleDetails[0]?.make ?
            ' (' + vehicleDetails[0].make + ')' :
            ''}`,
        expiryText: expireDate,
        insuranceProvider,
      };
    } else if (productType === 'Motorbike') {
      const {
        vehicleRegistrationNumber,
        qucikName,
        vehicleDetails,
        expireDate,
        insuranceProvider,
      } = data;
      return {
        categoryType: '0',
        insuranceTypeText: `Motorbike Insurance`,
        headingText: vehicleRegistrationNumber[0] ?? '',
        subHeadingText: `${qucikName}${vehicleDetails[0]?.make ?
            ' (' + vehicleDetails[0].make + ')' :
            ''} )`,
        expiryText: expireDate,
        insuranceProvider,
      };
    } else if (productType === 'Roadside_Recovery') {
      const {
        vehicleRegistrationNumber,
        qucikName,
        vehicleDetails,
        expireDate,
        insuranceProvider,
      } = data;
      return {
        categoryType: '0',
        insuranceTypeText: `Roadside Recovery Insurance`,
        headingText: vehicleRegistrationNumber[0] ?? '',
        subHeadingText: `${qucikName}${vehicleDetails[0]?.make ?
            ' (' + vehicleDetails[0].make + ')' :
            ''} )`,
        expiryText: expireDate,
        insuranceProvider,
      };
    } else if (productType === 'Gap') {
      const {
        vehicleRegistrationNumber,
        qucikName,
        vehicleDetails,
        expireDate,
        insuranceProvider,
      } = data;
      return {
        categoryType: '0',
        insuranceTypeText: `Gap Insurance`,
        headingText: vehicleRegistrationNumber[0] ?? '',
        subHeadingText: `${qucikName}${vehicleDetails[0]?.make ?
            ' (' + vehicleDetails[0].make + ')' :
            ''} )`,
        expiryText: expireDate,
        insuranceProvider,
      };
    } else if (productType === 'ExtendedWarranty') {
      const {
        vehicleRegistrationNumber,
        qucikName,
        vehicleDetails,
        expireDate,
        insuranceProvider,
      } = data;
      return {
        categoryType: '0',
        insuranceTypeText: `Extended Warranty`,
        headingText: vehicleRegistrationNumber[0] ?? '',
        subHeadingText: `${qucikName}${vehicleDetails[0]?.make ?
            ' (' + vehicleDetails[0].make + ')' :
            ''} )`,
        expiryText: expireDate,
        insuranceProvider,
      };
    } else if (productType === 'Van') {
      const {
        vehicleRegistrationNumber,
        qucikName,
        vehicleDetails,
        expireDate,
        insuranceProvider,
      } = data;
      return {
        categoryType: '0',
        insuranceTypeText: `Van Insurance`,
        headingText: vehicleRegistrationNumber[0] ?? '',
        subHeadingText: `${qucikName}${vehicleDetails[0]?.make ?
            ' (' + vehicleDetails[0].make + ')' :
            ''} )`,
        expiryText: expireDate,
        insuranceProvider,
      };
    } else if (productType === 'Caravan') {
      const {
        vehicleRegistrationNumber,
        qucikName,
        vehicleDetails,
        expireDate,
        insuranceProvider,
      } = data;
      return {
        categoryType: '0',
        insuranceTypeText: `Caravan Insurance`,
        headingText: vehicleRegistrationNumber[0] ?? '',
        subHeadingText: `${qucikName}${vehicleDetails[0]?.make ?
            ' (' + vehicleDetails[0].make + ')' :
            ''} )`,
        expiryText: expireDate,
        insuranceProvider,
      };
    } else if (productType === 'ElectricCar') {
      const {
        vehicleRegistrationNumber,
        qucikName,
        vehicleDetails,
        expireDate,
        insuranceProvider,
      } = data;
      return {
        categoryType: '0',
        insuranceTypeText: `ElectricCar Insurance`,
        headingText: vehicleRegistrationNumber[0] ?? '',
        subHeadingText: `${qucikName}${vehicleDetails[0]?.make ?
            ' (' + vehicleDetails[0].make + ')' :
            ''} )`,
        expiryText: expireDate,
        insuranceProvider,
      };
    } else if (productType === 'Boat') {
      const {
        vehicleRegistrationNumber,
        qucikName,
        vehicleDetails,
        expireDate,
        insuranceProvider,
      } = data;
      return {
        categoryType: '0',
        insuranceTypeText: `Boat Insurance`,
        headingText: vehicleRegistrationNumber[0] ?? '',
        subHeadingText: `${qucikName}${vehicleDetails[0]?.make ?
            ' (' + vehicleDetails[0].make + ')' :
            ''} )`,
        expiryText: expireDate,
        insuranceProvider,
      };
    } else if (productType === 'HeavyVehicle') {
      const {
        vehicleRegistrationNumber,
        qucikName,
        vehicleDetails,
        expireDate,
        insuranceProvider,
      } = data;
      return {
        categoryType: '0',
        insuranceTypeText: `Heavy Vehicle Insurance`,
        headingText: vehicleRegistrationNumber[0] ?? '',
        subHeadingText: `${qucikName}${vehicleDetails[0]?.make ?
            ' (' + vehicleDetails[0].make + ')' :
            ''} )`,
        expiryText: expireDate,
        insuranceProvider,
      };
    } else return defaultObj;
  } else if (productId === 'Health') {
    if (productType === 'Health') {
      const {nickName, premiumAmount, expireDate, insuranceProvider} = data;
      return {
        categoryType: '2',
        insuranceTypeText: `Health Insurance`,
        headingText: 'Life Plan',
        subHeadingText: `${nickName} £${premiumAmount} policy`,
        expiryText: expireDate,
        insuranceProvider,
      };
    } else if (productType === 'CriticalIllness') {
      const {nickName, premiumAmount, expireDate, insuranceProvider} = data;
      return {
        categoryType: '2',
        insuranceTypeText: `Health Insurance`,
        headingText: 'Critical Illness',
        subHeadingText: `${nickName} £${premiumAmount} policy`,
        expiryText: expireDate,
        insuranceProvider,
      };
    } else return defaultObj;
  } else if (productId === 'Property') {
    if (productType === 'Home') {
      const {address, expireDate, insuranceProvider} = data;
      const {doorNumber, streetName, postcode} = parseAddress(address);
      return {
        categoryType: '1',
        insuranceTypeText: `Home Insurance`,
        headingText: `${postcode}`,
        subHeadingText: streetName,
        expiryText: expireDate,
        insuranceProvider,
      };
    } else if (productType === 'HomeEmergencyCover') {
      const {address, expireDate, insuranceProvider} = data;
      const {doorNumber, streetName, postcode} = parseAddress(address);
      return {
        categoryType: '1',
        insuranceTypeText: `Home Emergency`,
        headingText: `${postcode}`,
        subHeadingText: streetName,
        expiryText: expireDate,
        insuranceProvider,
      };
    } else if (productType === 'MortgageProtection') {
      const {address, expireDate, insuranceProvider} = data;
      const {doorNumber, streetName, postcode} = parseAddress(address);
      return {
        categoryType: '1',
        insuranceTypeText: `Mortgage information`,
        headingText: `${postcode}`,
        subHeadingText: streetName,
        expiryText: expireDate,
        insuranceProvider,
      };
    } else return defaultObj;
  } else if (productId === 'Utilities') {
    if (productType === 'GasAndElectricity') {
      const {address, renewalDate, utilitiesProvider} = data;
      const {doorNumber, streetName, postcode} = parseAddress(address);
      return {
        categoryType: '3',
        insuranceTypeText: 'Utility Bill',
        headingText: 'Gas & Electricity',
        subHeadingText: `${postcode}`,
        expiryText: renewalDate,
        insuranceProvider: utilitiesProvider,
      };
    } else if (productType === 'Broadband') {
      const {address, renewalDate, utilitiesProvider} = data;
      const {doorNumber, streetName, postcode} = parseAddress(address);
      return {
        categoryType: '3',
        insuranceTypeText: 'Utility Bill',
        headingText: 'Broadband',
        subHeadingText: `${postcode}`,
        expiryText: renewalDate,
        insuranceProvider: utilitiesProvider,
      };
    } else return defaultObj;
  } else return defaultObj;
};

const InsurancePolicyCard = ({data = {}, size = 'medium', isArchive = false}) => {
  const navigation = useNavigation();

  const {
    categoryType = '-1',
    insuranceTypeText = '',
    headingText = '',
    subHeadingText = '',
    expiryText = '',
    insuranceProvider,
  } = getCalculatedPolicyCardData(data);

  if (categoryType === '-1') return null;

  const {idAsString, productId, expireDate, productType} = data;
  const policyExpiryStatus = getExpiryStatus(expireDate, 'DD.MMM.YYYY');

  let {
    bgColor,
    subCategory,
    policyCardsBgColor,
  } = POLICIES_COLOR_SCHEMA[categoryType];

  const imagePath = isArchive ?
      subCategory[productType].archivedImagePath :
      subCategory[productType].imagePath;

  if (isArchive) {
    bgColor = 'rgb(242, 242, 242)';
    policyCardsBgColor = 'rgb(245, 246, 251)';
  }

  const redirectToPolicyDetailScreen = () => {
    navigation.navigate('SavedPolicyDetailed', {
      id: idAsString,
      productId,
    });
  };

  const innerIpc = () => {
    const {insuranceProviderName = ''} = insuranceProvider || {};

    if (size === 'small') {
      return (
          <Pressable
              style={smallCardStyles.policyExpiryCard}
              onPress={redirectToPolicyDetailScreen}
          >
            <View
                style={[
                  smallCardStyles.policyExpiryCardSubCategoryIconWrapper,
                  {backgroundColor: bgColor},
                ]}
            >
              <Image
                  source={imagePath}
                  resizeMode="contain"
                  style={smallCardStyles.policyExpiryCardSubCategoryIcon}
              />
            </View>
            <View style={smallCardStyles.policyExpiryCardContent}>
              <Text
                  style={smallCardStyles.policyExpiryCardContentHeading}>{insuranceTypeText}{headingText ?
                  <P fontSize={10}
                     color="rgb(51, 51, 51)"> [{headingText}]</P> :
                  ''}</Text>
              <Text
                  style={smallCardStyles.policyExpiryCardContentSubHeading}>{subHeadingText}</Text>
              <View
                  style={smallCardStyles.policyExpiryCardContentCautionTextWrapper}>
                <Icon name="warning-outline" size={12} color={'#DB4747'}/>
                <Text
                    style={smallCardStyles.policyExpiryCardContentCautionText}>{productId ===
                'Utilities' ?
                    'Utilities renew on' :
                    'Expires on'} {expiryText}</Text>
              </View>
            </View>
            {/* <Feather
                name="chevron-right"
                color={'rgb(102, 102, 102)'}
                size={25}
            /> */}
            <Image
                source={ChevronRight}
                style={styles.rightIcon}
            />
          </Pressable>
      );
    }

    let calculatedStyles = [globalStyles.br6];
    if (policyExpiryStatus === 1) {
      calculatedStyles.push({
        backgroundColor: policyCardsBgColor,
        borderColor: 'rgb(226, 51, 51)',
      });
    } else calculatedStyles.push({
      backgroundColor: policyCardsBgColor,
      borderColor: bgColor,
      marginBottom: 10,
    });

    return (
        <Pressable onPress={redirectToPolicyDetailScreen}>
          <View style={calculatedStyles}>
            {
              isArchive && <View style={globalStyles.aife}>
                <View
                    style={{
                      backgroundColor: 'rgb(228, 230, 237)',
                      borderBottomLeftRadius: 6,
                      borderTopRightRadius: 6,
                    }}
                >
                  <Text
                      style={{
                        fontFamily: GLOBAL_FONT_FAMILY.Medium,
                        fontSize: 12,
                        lineHeight: 10,
                        letterSpacing: -0.18,
                        color: 'rgb(68, 68, 68)',
                        paddingHorizontal: 10,
                        paddingVertical: 10,
                      }}
                  >Archived</Text>
                </View>
              </View>
            }
            <View style={[styles.ipc, !isArchive && globalStyles.mt15]}>
              <View style={styles.ipcLeft}>
                <Image
                    source={imagePath}
                    resizeMode="contain"
                    style={styles.ipcSubCategoryIcon}
                />
              </View>
              <View style={styles.ipcCenter}>
                <Text
                    style={styles.ipcSubCategoryText}>{insuranceTypeText.toUpperCase()}</Text>
                <Text style={styles.ipcText}>{headingText}</Text>
                {subHeadingText !== '' &&
                <Text style={styles.ipcSubText}>{subHeadingText}</Text>}
                {insuranceProviderName !== '' && <Text
                    style={styles.ipcInsuranceNameText}>from {insuranceProviderName}</Text>}
                <View style={[0, 1].includes(policyExpiryStatus) ?
                    styles.ipcExpiryRedChip :
                    styles.ipcExpiryChip}>
                  {policyExpiryStatus === 0 &&
                  <Icon name="warning-outline" size={12}
                        style={globalStyles.mr5}
                        color={[0, 1].includes(policyExpiryStatus) ?
                            'rgb(255, 255, 255)' :
                            'rgb(51, 51, 51)'}/>}
                  {policyExpiryStatus !== 0 &&
                  <Image
                      source={calendar}
                      resizeMode="contain"
                      style={styles.calenderIcon}
                  />}
                  <Text style={[0, 1].includes(policyExpiryStatus) ?
                      styles.ipcExpiryChipRedText :
                      styles.ipcExpiryChipText}>
                    {policyExpiryStatus === 0 ?
                        'Expired on' :
                        productId === 'Utilities' ?
                            'Utilities renew on' :
                            'Policy expires on'}: {policyExpiryStatus === 1 ?
                      'Today' :
                      expiryText}
                  </Text>
                </View>
              </View>
              <View style={styles.ipcRight}>
                <Image
                    source={ChevronRight}
                    style={styles.rightIcon}
                />
              </View>
            </View>
          </View>
        </Pressable>
    );
  };

  if (size === 'medium' && policyExpiryStatus === 1) {
    return (
        <View style={styles.ipcWrapper}>
          <Pressable
              style={styles.ipcAlert}
              onPress={redirectToPolicyDetailScreen}
          >
            <Text style={styles.ipcAlertText}>{insuranceTypeText} expires
              on {expiryText}</Text>
          </Pressable>
          {innerIpc()}
        </View>
    );
  }

  return innerIpc();
};

InsurancePolicyCard.propTypes = {
  data: PropTypes.object,
  size: PropTypes.oneOf(['small', 'medium']),
  isArchive: PropTypes.bool,
};

export {InsurancePolicyCard};
