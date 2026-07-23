import React, {useState} from 'react';
import {
  Dimensions,
  Image,
  Linking,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';
import moment from 'moment';
import Feather from 'react-native-vector-icons/Feather';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {Button} from '../button/Button';
import {
  getInsuranceDisplayName,
  INSURANCE_PAY_TYPE,
  isExpired,
  TYPES_OF_INSURANCE,
} from '../../helpers/utils';
import {globalStyles} from '../../helpers/globalStyles';
import {styles} from '../../screens/saved_policy_detailed/SavedPolicyDetailedStyles';
import {
  CAR_INSURANCE_DATA,
  UPDATE_GAP_INSURANCE_DATA,
  UPDATE_RECOVERY_INSURANCE_DATA,
  UPDATE_WARRANTY_DATA,
} from '../../redux/actions/types';
import {useDispatch} from 'react-redux';
import {useNavigation} from '@react-navigation/core';
import ion_car_sport_outline
  from '../../../asserts/Images/Insurances/MotorInsurances/CarInsurance.png';
import ri_motorbike_line
  from '../../../asserts/Images/Insurances/MotorInsurances/MotorcycleInsurance.png';
import ri_roadSide_line
  from '../../../asserts/Images/Insurances/MotorInsurances/EmergencyAssistance.png';
import GapImg
  from '../../../asserts/Images/Insurances/MotorInsurances/GapInsurance.png';
import warrentyImg
  from '../../../asserts/Images/Insurances/MotorInsurances/ExtendedWarranty.png';
import boat
  from '../../../asserts/Images/Insurances/MotorInsurances/BoatInsurance.png';
import electricCar
  from '../../../asserts/Images/Insurances/MotorInsurances/ElectricCarInsurance.png';
import caravan
  from '../../../asserts/Images/Insurances/MotorInsurances/CaravanInsurance.png';
import van
  from '../../../asserts/Images/Insurances/MotorInsurances/VanInsurance.png';
import dealsImage from '../../../asserts/Images/DealsDefaultSPD.png';

const MotorPolicyDetailedLayout = ({data, onArchive, onDelete, actionFrom}) => {
  const [activeTab, setActiveTab] = useState(0);
  const [showMore, setShowMore] = useState(false);
  const navigation = useNavigation();
  const dispatch = useDispatch();

  const changeActiveTab = index => {
    setActiveTab(index);
  };

  if (typeof data !== 'undefined' && data !== null) {
    const {
      productId,
      productType,
      vehicleDetails,
      vehicleRegistrationNumber,
      qucikName,
      expireDate,
      typeOfCover,
      premiumAmount,
      insuranceProvider,
      premiumFrequency,
      remainderMode,
      policyNumber,
      remainderFrequency: {
        _1week,
        _2week,
        _1month,
        _2month,
      },
      motExpiryDate,
      archivePolicy,
    } = data;

    const dueDateReminderText = () => {
      if (remainderMode) {
        let txt = '';
        if (_1week !== 'No') {
          txt += '1 week\n';
        }
        if (_2week !== 'No') {
          txt += '2 weeks\n';
        }
        if (_1month !== 'No') {
          txt += '1 month\n';
        }
        if (_2month !== 'No') {
          txt += '2 months';
        }
        return txt;
      } else return 'No';
    };

    const isPolicyExpired = isExpired(expireDate, 'DD.MMM.YYYY');
    const isExpiringToday = moment(expireDate, 'DD.MMM.YYYY').
        isSame(moment(), 'day');

    const getExpiryStrings = () => {
      if (isPolicyExpired) {
        return {
          typeOneError: 'This policy is already expired',
          typeTwoError: 'Policy expired',
        };
      } else if (isExpiringToday) {
        return {
          typeOneError: 'This policy is expiring today',
          typeTwoError: 'Policy expires today',
        };
      } else return {
        typeOneError: '',
        typeTwoError: '',
      };
    };

    const {typeOneError, typeTwoError} = getExpiryStrings();

    const {
      imageUrl = '',
      contactNumber = '',
    } = insuranceProvider || {};

    const calling = () => {
      // Use Utils callNumber, if we want to handle negative test cases or else just use Linking
      // callNumber(contactNumber);
      Linking.openURL(`tel:${contactNumber}`);
    };

    const updatePolicyDetails = () => {
      if ([
        'Car',
        'Motorbike',
        'Caravan',
        'Boat',
        'ElectricCar',
        'Van',
        'HeavyVehicle'].includes(productType)) {
        const tempCarInsuranceData = {...data};
        console.log(data);
        tempCarInsuranceData.objectId = tempCarInsuranceData.motorInsuranceId;
        tempCarInsuranceData.registrationNumber = tempCarInsuranceData.vehicleRegistrationNumber[0] ??
            '';
        delete tempCarInsuranceData.vehicleRegistrationNumber;

        // tempCarInsuranceData.policyNumber = tempCarInsuranceData.policyNumber ?? ''
        if (tempCarInsuranceData.typeOfCover) {
          const index = TYPES_OF_INSURANCE.indexOf(
              tempCarInsuranceData.typeOfCover);
          if (index > -1) tempCarInsuranceData.insuranceCoverTypeIndex = index;
        } else tempCarInsuranceData.insuranceCoverTypeIndex = -1;
        delete tempCarInsuranceData.typeOfCover;

        if (tempCarInsuranceData.premiumFrequency) {
          const index = INSURANCE_PAY_TYPE.indexOf(
              tempCarInsuranceData.premiumFrequency);
          if (index > -1) tempCarInsuranceData.insurancePayTypeIndex = index;
        } else tempCarInsuranceData.insurancePayTypeIndex = -1;
        delete tempCarInsuranceData.premiumFrequency;

        tempCarInsuranceData.insurancePrice = tempCarInsuranceData.premiumAmount ?
            '' + tempCarInsuranceData.premiumAmount :
            '';
        delete tempCarInsuranceData.premiumAmount;

        tempCarInsuranceData.quickName = tempCarInsuranceData.qucikName ?? '';
        delete tempCarInsuranceData.qucikName;

        if (tempCarInsuranceData.expireDate) {
          tempCarInsuranceData.policyExpiryDate = moment(
              tempCarInsuranceData.expireDate, 'DD.MMM.YYYY').toDate();
        } else tempCarInsuranceData.policyExpiryDate = null;
        delete tempCarInsuranceData.expireDate;

        if (tempCarInsuranceData.remainderFrequency) {
          const frequencyData = tempCarInsuranceData.remainderFrequency;
          let tempRemainderFrequency = [];

          if (frequencyData._1week === 'Yes') {
            tempRemainderFrequency.push(0);
          }
          if (frequencyData._2week === 'Yes') {
            tempRemainderFrequency.push(1);
          }
          if (frequencyData._1month === 'Yes') {
            tempRemainderFrequency.push(2);
          }
          if (frequencyData._2month === 'Yes') {
            tempRemainderFrequency.push(3);
          }
          tempCarInsuranceData.dueDateReminderTypeIndex = tempRemainderFrequency;
        }

        dispatch({
          type: CAR_INSURANCE_DATA,
          payload: tempCarInsuranceData,
        });
        navigation.navigate('AddCarInsurance', {
          from: 'update',
        });
      } else if (productType === 'Roadside_Recovery') {
        const tempRecoveryInsuranceData = {...data};
        console.log(tempRecoveryInsuranceData);
        tempRecoveryInsuranceData.objectId = tempRecoveryInsuranceData.motorInsuranceId;
        delete tempRecoveryInsuranceData.motorInsuranceId;
        tempRecoveryInsuranceData.registrationNumber = tempRecoveryInsuranceData.vehicleRegistrationNumber[0] ??
            '';
        delete tempRecoveryInsuranceData.vehicleRegistrationNumber;

        if (tempRecoveryInsuranceData.typeOfCover) {
          console.log(tempRecoveryInsuranceData.typeOfCover);
          const policyFeaturesData = tempRecoveryInsuranceData.typeOfCover;
          let tempFeatures = [];
          let splitData = policyFeaturesData.split(', ');

          if (splitData.includes('Personal')) {
            tempFeatures.push(0);
          }
          if (splitData.includes('Vehicle Specific')) {
            tempFeatures.push(1);
          }
          if (splitData.includes('National Recovery')) {
            tempFeatures.push(2);
          }
          if (splitData.includes('Road Side Assistance')) {
            tempFeatures.push(3);
          }
          if (splitData.includes('European Cover')) {
            tempFeatures.push(4);
          }
          if (splitData.includes('Home Start')) {
            tempFeatures.push(5);
          }
          if (splitData.includes('Onward Travel')) {
            tempFeatures.push(6);
          }
          tempRecoveryInsuranceData.insuranceCoverTypeIndex = tempFeatures;
        }
        delete tempRecoveryInsuranceData.typeOfCover;

        if (tempRecoveryInsuranceData.premiumFrequency) {
          const index = INSURANCE_PAY_TYPE.indexOf(
              tempRecoveryInsuranceData.premiumFrequency);
          if (index >
              -1) tempRecoveryInsuranceData.insurancePayTypeIndex = index;
        } else tempRecoveryInsuranceData.insurancePayTypeIndex = -1;
        delete tempRecoveryInsuranceData.premiumFrequency;

        tempRecoveryInsuranceData.insurancePrice = tempRecoveryInsuranceData.premiumAmount ?
            '' + tempRecoveryInsuranceData.premiumAmount :
            '';
        delete tempRecoveryInsuranceData.premiumAmount;

        tempRecoveryInsuranceData.quickName = tempRecoveryInsuranceData.qucikName ??
            '';
        delete tempRecoveryInsuranceData.qucikName;

        if (tempRecoveryInsuranceData.expireDate) {
          tempRecoveryInsuranceData.policyExpiryDate = moment(
              tempRecoveryInsuranceData.expireDate, 'DD.MMM.YYYY').toDate();
        } else tempRecoveryInsuranceData.policyExpiryDate = null;
        delete tempRecoveryInsuranceData.expireDate;

        if (tempRecoveryInsuranceData.remainderFrequency) {
          const frequencyData = tempRecoveryInsuranceData.remainderFrequency;
          let tempRemainderFrequency = [];

          if (frequencyData._1week === 'Yes') {
            tempRemainderFrequency.push(0);
          }
          if (frequencyData._2week === 'Yes') {
            tempRemainderFrequency.push(1);
          }
          if (frequencyData._1month === 'Yes') {
            tempRemainderFrequency.push(2);
          }
          if (frequencyData._2month === 'Yes') {
            tempRemainderFrequency.push(3);
          }
          tempRecoveryInsuranceData.dueDateReminderTypeIndex = tempRemainderFrequency;
        }
        dispatch({
          type: UPDATE_RECOVERY_INSURANCE_DATA,
          payload: tempRecoveryInsuranceData,
        });
        navigation.navigate('AddRecoveryPolicy');
      } else if (productType === 'Gap') {
        const tempGapInsuranceData = {...data};
        console.log(tempGapInsuranceData);
        tempGapInsuranceData.objectId = tempGapInsuranceData.motorInsuranceId;
        delete tempGapInsuranceData.motorInsuranceId;
        tempGapInsuranceData.registrationNumber = tempGapInsuranceData.vehicleRegistrationNumber[0] ??
            '';
        delete tempGapInsuranceData.vehicleRegistrationNumber;

        tempGapInsuranceData.insurancePrice = tempGapInsuranceData.premiumAmount ?
            '' + tempGapInsuranceData.premiumAmount :
            '';
        delete tempGapInsuranceData.premiumAmount;

        tempGapInsuranceData.quickName = tempGapInsuranceData.qucikName ?? '';
        delete tempGapInsuranceData.qucikName;

        if (tempGapInsuranceData.expireDate) {
          tempGapInsuranceData.policyExpiryDate = moment(
              tempGapInsuranceData.expireDate, 'DD.MMM.YYYY').toDate();
        } else tempGapInsuranceData.policyExpiryDate = null;
        delete tempGapInsuranceData.expireDate;

        if (tempGapInsuranceData.remainderFrequency) {
          const frequencyData = tempGapInsuranceData.remainderFrequency;
          let tempRemainderFrequency = [];

          if (frequencyData._1week === 'Yes') {
            tempRemainderFrequency.push(0);
          }
          if (frequencyData._2week === 'Yes') {
            tempRemainderFrequency.push(1);
          }
          if (frequencyData._1month === 'Yes') {
            tempRemainderFrequency.push(2);
          }
          if (frequencyData._2month === 'Yes') {
            tempRemainderFrequency.push(3);
          }
          tempGapInsuranceData.dueDateReminderTypeIndex = tempRemainderFrequency;
        }
        dispatch({
          type: UPDATE_GAP_INSURANCE_DATA,
          payload: tempGapInsuranceData,
        });
        navigation.navigate('AddGapInsurance');
      } else if (productType === 'ExtendedWarranty') {
        const tempWarrentyInsuranceData = {...data};

        tempWarrentyInsuranceData.objectId = tempWarrentyInsuranceData.motorInsuranceId;
        delete tempWarrentyInsuranceData.motorInsuranceId;
        tempWarrentyInsuranceData.registrationNumber = tempWarrentyInsuranceData.vehicleRegistrationNumber[0] ??
            '';
        delete tempWarrentyInsuranceData.vehicleRegistrationNumber;

        if (tempWarrentyInsuranceData.premiumFrequency) {
          const index = INSURANCE_PAY_TYPE.indexOf(
              tempWarrentyInsuranceData.premiumFrequency);
          if (index >
              -1) tempWarrentyInsuranceData.insurancePayTypeIndex = index;
        } else tempWarrentyInsuranceData.insurancePayTypeIndex = -1;
        delete tempWarrentyInsuranceData.premiumFrequency;

        tempWarrentyInsuranceData.insurancePrice = tempWarrentyInsuranceData.premiumAmount ?
            '' + tempWarrentyInsuranceData.premiumAmount :
            '';
        delete tempWarrentyInsuranceData.premiumAmount;

        tempWarrentyInsuranceData.quickName = tempWarrentyInsuranceData.qucikName ??
            '';
        delete tempWarrentyInsuranceData.qucikName;

        if (tempWarrentyInsuranceData.expireDate) {
          tempWarrentyInsuranceData.policyExpiryDate = moment(
              tempWarrentyInsuranceData.expireDate, 'DD.MMM.YYYY').toDate();
        } else tempWarrentyInsuranceData.policyExpiryDate = null;
        delete tempWarrentyInsuranceData.expireDate;

        if (tempWarrentyInsuranceData.remainderFrequency) {
          const frequencyData = tempWarrentyInsuranceData.remainderFrequency;
          let tempRemainderFrequency = [];

          if (frequencyData._1week === 'Yes') {
            tempRemainderFrequency.push(0);
          }
          if (frequencyData._2week === 'Yes') {
            tempRemainderFrequency.push(1);
          }
          if (frequencyData._1month === 'Yes') {
            tempRemainderFrequency.push(2);
          }
          if (frequencyData._2month === 'Yes') {
            tempRemainderFrequency.push(3);
          }
          tempWarrentyInsuranceData.dueDateReminderTypeIndex = tempRemainderFrequency;
        }
        dispatch({
          type: UPDATE_WARRANTY_DATA,
          payload: tempWarrentyInsuranceData,
        });
        navigation.navigate('AddWarrantyInsurance');
      }
    };
    // const motorDetails = vehicleDetails.split(',');
    const showMoreClicked = () => {
      setShowMore(prevState => !prevState);
    };

    return (
        <ScrollView
            style={[styles.spd, {padding: 0}, globalStyles.containerColor]}>
          <View style={styles.dealsDesc}>
            <Image source={dealsImage} style={styles.dealsImage}/>
            <View style={styles.dealsMessage}>
              <Text style={styles.dealsTitle}>Deals on
                the {getInsuranceDisplayName(productType)} Insurance</Text>
              <Text style={styles.dealsDescMsg}>Let us know more about
                your {getInsuranceDisplayName(productType)} and your driving
                preferences so can gather some deals for you.</Text>
              {
                showMore !== false && (
                    <>
                      <Text style={styles.dealsStep}>1. Go on to our website
                        www.onesurance.co.uk {'\n'}
                        2. Login with your details {'\n'}
                        3. Click on the boxes in “more details” section
                      </Text>
                    </>
                )
              }
              <Pressable style={styles.dealsShowMore} onPress={showMoreClicked}>
                <Text style={styles.dealsShowMoreText}>{showMore === false ?
                    '+ show more' :
                    '- show less'}</Text>
              </Pressable>
            </View>
          </View>
          {
            typeOneError !== '' && (
                <View style={styles.spError}>
                  <Feather
                      name="alert-triangle"
                      size={15}
                      color="rgb(255, 255, 255)"
                  />
                  <Text style={styles.spErrorText}>{typeOneError}</Text>
                </View>
            )
          }
          <View style={[
            globalStyles.pv25,
            {backgroundColor: 'rgb(241, 232, 255)', paddingBottom: 40}]}>
            <View style={styles.spdHeader}>
              {
                productType === 'Car' && <Image source={ion_car_sport_outline}
                                                style={{width: 75, height: 75}}
                                                resizeMode="contain"/>
              }
              {
                productType === 'Motorbike' && <Image source={ri_motorbike_line}
                                                      style={{
                                                        width: 75,
                                                        height: 75,
                                                      }} resizeMode="contain"/>
              }
              {
                productType === 'Roadside_Recovery' &&
                <Image source={ri_roadSide_line} style={{width: 75, height: 75}}
                       resizeMode="contain"/>
              }
              {
                productType === 'Gap' &&
                <Image source={GapImg} style={{width: 75, height: 75}}
                       resizeMode="contain"/>
              }
              {
                productType === 'ExtendedWarranty' &&
                <Image source={warrentyImg} style={{width: 75, height: 75}}
                       resizeMode="contain"/>
              }
              {
                productType === 'Boat' &&
                <Image source={boat} style={{width: 75, height: 75}}
                       resizeMode="contain"/>
              }
              {
                productType === 'ElectricCar' &&
                <Image source={electricCar} style={{width: 75, height: 75}}
                       resizeMode="contain"/>
              }
              {
                productType === 'Caravan' &&
                <Image source={caravan} style={{width: 75, height: 75}}
                       resizeMode="contain"/>
              }
              {
                productType === 'Van' &&
                <Image source={van} style={{width: 75, height: 75}}
                       resizeMode="contain"/>
              }
              <View style={styles.spdHeaderContent}>
                <Text
                    style={styles.spdHeaderContentPreText}>{productId} Insurance</Text>
                <Text
                    style={styles.spdHeaderContentText}>{vehicleRegistrationNumber[0]}</Text>
                <Text
                    style={styles.spdHeaderContentSubText}>{qucikName} ({vehicleDetails[0].make})</Text>
              </View>
            </View>
          </View>
          <ScrollView style={{paddingHorizontal: 18, marginTop: -20.5}}>
            <View style={styles.spdTabs}>
              <Pressable
                  style={[
                    styles.spdTab,
                    activeTab === 0 ?
                        styles.spdTabActive :
                        styles.spdTabInactive,
                  ]}
                  onPress={() => changeActiveTab(0)}
              >
                <Text style={styles.spdTabText}>Policy Details</Text>
              </Pressable>
              <Pressable
                  style={[
                    styles.spdTab,
                    activeTab === 1 ?
                        styles.spdTabActive :
                        styles.spdTabInactive,
                  ]}
                  onPress={() => changeActiveTab(1)}
              >
                <Text style={styles.spdTabText}>Tax & MOT details</Text>
              </Pressable>
            </View>
            {
              activeTab === 0 ? (
                  <View style={styles.spdTabsContent}>
                    <View style={styles.spdTabsListContent}>
                      {
                        imageUrl !== '' && (
                            <View style={styles.spdTabsListContentInner}>
                              <View style={[globalStyles.aic, {width: '40%'}]}>
                                <View
                                    style={[
                                      globalStyles.fl1,
                                      globalStyles.fdc,
                                      globalStyles.aic,
                                      globalStyles.jcc,
                                      globalStyles.p5,
                                    ]}
                                >
                                  {
                                    imageUrl !== '' && (
                                        <Image
                                            style={{
                                              flex: 1,
                                              aspectRatio: 1.5,
                                            }}
                                            source={{uri: imageUrl}}
                                            resizeMode="contain"
                                        />
                                    )
                                  }
                                  {
                                    imageUrl === '' && (
                                        <View
                                            style={styles.tinyLogo}
                                        />
                                    )
                                  }
                                </View>
                              </View>
                              <View style={{
                                width: '60%',
                                alignItems: 'flex-end',
                              }}>
                                <Pressable style={styles.spdTabContentButton}
                                           onPress={() => calling()}>
                                  <View style={styles.spdCallingIconView}>
                                    <Ionicons
                                        name="call-outline"
                                        size={20}
                                        color="rgb(1, 154, 232)"
                                    />
                                  </View>
                                  <Text style={styles.spdTabContentButtonText}>Customer
                                    service</Text>
                                </Pressable>

                                <Pressable style={styles.spdTabContentButton}
                                           onPress={() => calling()}>
                                  <View style={styles.spdCallingIconView}>
                                    <Ionicons
                                        name="call-outline"
                                        size={20}
                                        color="rgb(1, 154, 232)"
                                    />
                                  </View>
                                  <Text style={styles.spdTabContentButtonText}>Claims
                                    dept.</Text>
                                </Pressable>
                              </View>
                            </View>
                        )
                      }
                      <View style={styles.spdTabsListLine}/>
                      <View style={styles.spdTabsListContentInner}>
                        <View style={styles.spdTabsListContentInnerLeft}>
                          <Text style={styles.spdTabsListLabel}>Policy expiry
                            date</Text>
                        </View>
                        <View style={styles.spdTabsListContentInnerRight}>
                          <Text
                              style={styles.spdTabsListContentText}>{expireDate}</Text>
                          {
                            typeTwoError !== '' && (
                                <View
                                    style={[
                                      globalStyles.fdr,
                                      globalStyles.aic,
                                      globalStyles.mt5,
                                    ]}
                                >
                                  <Feather
                                      name="alert-triangle"
                                      size={13}
                                      color="rgb(226, 51, 51)"
                                  />
                                  <Text
                                      style={styles.spdTabsListContentErrorText}>{typeTwoError}</Text>
                                </View>
                            )
                          }
                        </View>
                      </View>
                      <View style={styles.spdTabsListLine}/>
                      {
                        productType !== 'Gap' || productType !==
                        'ExtendedWarranty' && (
                            <>
                              <View style={styles.spdTabsListContentInner}>
                                <View
                                    style={styles.spdTabsListContentInnerLeft}>
                                  <Text style={styles.spdTabsListLabel}>Type of
                                    insurance
                                    cover</Text>
                                </View>
                                <View
                                    style={styles.spdTabsListContentInnerRight}>
                                  <Text
                                      style={styles.spdTabsListContentText}>{typeOfCover}</Text>
                                </View>
                              </View>
                              <View style={styles.spdTabsListLine}/>
                            </>
                        )
                      }
                      {
                        productType === 'Gap' || productType ===
                        'ExtendedWarranty' && (
                            <>
                              <View style={styles.spdTabsListContentInner}>
                                <View
                                    style={styles.spdTabsListContentInnerLeft}>
                                  <Text style={styles.spdTabsListLabel}>Policy
                                    Number</Text>
                                </View>
                                <View
                                    style={styles.spdTabsListContentInnerRight}>
                                  <Text
                                      style={styles.spdTabsListContentText}>{policyNumber}</Text>
                                </View>
                              </View>
                              <View style={styles.spdTabsListLine}/>
                            </>
                        )
                      }
                      <View style={styles.spdTabsListContentInner}>
                        <View style={styles.spdTabsListContentInnerLeft}>
                          <Text style={styles.spdTabsListLabel}>Insurance
                            premium</Text>
                        </View>
                        <View style={styles.spdTabsListContentInnerRight}>
                          <Text
                              style={styles.spdTabsListContentText}>£{premiumAmount} per
                            year</Text>
                        </View>
                      </View>
                      <View style={styles.spdTabsListLine}/>
                      <View style={styles.spdTabsListContentInner}>
                        <View style={styles.spdTabsListContentInnerLeft}>
                          <Text style={styles.spdTabsListLabel}>Insurance
                            payment
                            option</Text>
                        </View>
                        <View style={styles.spdTabsListContentInnerRight}>
                          <Text
                              style={styles.spdTabsListContentText}>{premiumFrequency}</Text>
                        </View>
                      </View>
                      <View style={styles.spdTabsListLine}/>
                      <View style={styles.spdTabsListContentInner}>
                        <View style={styles.spdTabsListContentInnerLeft}>
                          <Text style={styles.spdTabsListLabel}>Quick
                            name</Text>
                        </View>
                        <View style={styles.spdTabsListContentInnerRight}>
                          <Text
                              style={styles.spdTabsListContentText}>{qucikName}</Text>
                        </View>
                      </View>
                      <View style={styles.spdTabsListLine}/>
                      <View style={styles.spdTabsListContentInner}>
                        <View style={styles.spdTabsListContentInnerLeft}>
                          <Text style={styles.spdTabsListLabel}>Reminder
                            set</Text>
                        </View>
                        <View style={styles.spdTabsListContentInnerRight}>
                          <Text
                              style={styles.spdTabsListContentText}>{dueDateReminderText()}</Text>
                        </View>
                      </View>
                    </View>
                    {
                      actionFrom != 'Notifications' && (
                          <>
                            {
                              !archivePolicy && (
                                  <Button
                                      text="Update Policy"
                                      buttonStyle={globalStyles.mr5}
                                      onPress={updatePolicyDetails}
                                      outline={true}
                                  />
                              )
                            }
                            {
                              archivePolicy && (
                                  <Button
                                      text="Delete Policy"
                                      buttonStyle={globalStyles.mr5}
                                      onPress={onDelete}
                                      outline={true}
                                  />
                              )
                            }
                            {
                              !archivePolicy && (
                                  <View
                                      style={[
                                        globalStyles.fdr,
                                        globalStyles.aic,
                                        globalStyles.jcc,
                                        globalStyles.mt30,
                                        globalStyles.mb15,
                                      ]}
                                  >
                                    <Button
                                        text="Archive policy"
                                        buttonStyle={[
                                          globalStyles.mr5,
                                          {
                                            width: Dimensions.get(
                                                'window').width / 2 - 40,
                                          }]}
                                        size="small"
                                        outline={true}
                                        onPress={onArchive}
                                    />
                                    <Button
                                        text="Delete policy"
                                        buttonStyle={[
                                          globalStyles.mr5,
                                          {
                                            width: Dimensions.get(
                                                'window').width / 2 - 40,
                                          }]}
                                        size="small"
                                        outline={true}
                                        onPress={onDelete}
                                    />
                                  </View>
                              )
                            }
                          </>
                      )
                    }
                  </View>
              ) : (
                  <View style={styles.spdTabsContent}>
                    <View style={styles.spdTabsListContent}>
                      <View style={styles.spdTabsListContentInner}>
                        <View style={styles.spdTabsContentTMSection}>
                          <View style={styles.spdTabsContentTMSectionLeft}>
                            <Text
                                style={styles.spdTabsContentTMSectionLeftTitle}>Taxed</Text>
                            <Text
                                style={styles.spdTabsContentTMSectionLeftSubTitle}>Tax
                              due: {vehicleDetails[0].taxDueDate}</Text>
                          </View>
                          <View style={styles.spdTabsContentTMSectionRight}>
                            <Ionicons name="checkmark-circle-outline"
                                      size={40} color={'green'}/>
                          </View>
                        </View>
                      </View>
                      <View style={styles.spdTabsListLine}/>
                      <View style={styles.spdTabsListContentInner}>
                        <View style={styles.spdTabsContentTMSection}>
                          <View style={styles.spdTabsContentTMSectionLeft}>
                            <Text
                                style={styles.spdTabsContentTMSectionLeftTitle}>MOT</Text>
                            <Text
                                style={styles.spdTabsContentTMSectionLeftSubTitle}>Due
                              on: {vehicleDetails[0].motExpiryDate}</Text>
                          </View>
                          <View style={styles.spdTabsContentTMSectionRight}>
                            <Ionicons name="checkmark-circle-outline"
                                      size={40} color={'green'}/>
                          </View>
                        </View>
                      </View>
                    </View>
                    <Text style={styles.spdTabsContentCarDetailsTitle}>Vehicle
                      details</Text>
                    <View style={styles.spdTabsListContent}>
                      <View style={styles.spdTabsListContentInner}>
                        <View style={styles.spdTabsListContentInnerLeft}>
                          <Text
                              style={styles.spdTabsListLabel}>{getInsuranceDisplayName(
                              productType)} Details</Text>
                        </View>
                        <View style={styles.spdTabsListContentInnerRight}>
                          <Text
                              style={styles.spdTabsListContentText}>{vehicleDetails[0].make} ({vehicleRegistrationNumber[0]})</Text>
                        </View>
                      </View>
                      <View style={styles.spdTabsListLine}/>
                      <View style={styles.spdTabsListContentInner}>
                        <View style={styles.spdTabsListContentInnerLeft}>
                          <Text style={styles.spdTabsListLabel}>Policy expiry
                            date</Text>
                        </View>
                        <View style={styles.spdTabsListContentInnerRight}>
                          <Text
                              style={styles.spdTabsListContentText}>{expireDate}</Text>
                        </View>
                      </View>
                      <View style={styles.spdTabsListLine}/>
                      {
                        productType !== 'Gap' && (
                            <>
                              <View style={styles.spdTabsListContentInner}>
                                <View
                                    style={styles.spdTabsListContentInnerLeft}>
                                  <Text style={styles.spdTabsListLabel}>Type of
                                    insurance
                                    cover</Text>
                                </View>
                                <View
                                    style={styles.spdTabsListContentInnerRight}>
                                  <Text
                                      style={styles.spdTabsListContentText}>{typeOfCover}</Text>
                                </View>
                              </View>
                              <View style={styles.spdTabsListLine}/>
                            </>
                        )
                      }
                      <View style={styles.spdTabsListContentInner}>
                        <View style={styles.spdTabsListContentInnerLeft}>
                          <Text style={styles.spdTabsListLabel}>Insurance
                            premium</Text>
                        </View>
                        <View style={styles.spdTabsListContentInnerRight}>
                          <Text
                              style={styles.spdTabsListContentText}>£{premiumAmount} per
                            year</Text>
                        </View>
                      </View>
                      <View style={styles.spdTabsListLine}/>
                      <View style={styles.spdTabsListContentInner}>
                        <View style={styles.spdTabsListContentInnerLeft}>
                          <Text style={styles.spdTabsListLabel}>Insurance
                            payment option</Text>
                        </View>
                        <View style={styles.spdTabsListContentInnerRight}>
                          <Text
                              style={styles.spdTabsListContentText}>{premiumFrequency}</Text>
                        </View>
                      </View>
                      <View style={styles.spdTabsListLine}/>
                      <View style={styles.spdTabsListContentInner}>
                        <View style={styles.spdTabsListContentInnerLeft}>
                          <Text style={styles.spdTabsListLabel}>Quick
                            name</Text>
                        </View>
                        <View style={styles.spdTabsListContentInnerRight}>
                          <Text
                              style={styles.spdTabsListContentText}>{qucikName}</Text>
                        </View>
                      </View>
                      <View style={styles.spdTabsListLine}/>
                      <View style={styles.spdTabsListContentInner}>
                        <View style={styles.spdTabsListContentInnerLeft}>
                          <Text style={styles.spdTabsListLabel}>Reminder
                            set</Text>
                        </View>
                        <View style={styles.spdTabsListContentInnerRight}>
                          <Text
                              style={styles.spdTabsListContentText}>{dueDateReminderText()}</Text>
                        </View>
                      </View>
                    </View>
                  </View>
              )
            }
          </ScrollView>
        </ScrollView>
    );
  } else {
    return (
        <View style={[globalStyles.fl1, globalStyles.aic, globalStyles.jcc]}>
          <Text>No policy data found or Policy has been deleted</Text>
        </View>
    );
  }
};

export default MotorPolicyDetailedLayout;
