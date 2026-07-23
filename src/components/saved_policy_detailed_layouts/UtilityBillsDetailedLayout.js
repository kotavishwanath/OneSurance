import React, {useState} from 'react';
import moment from 'moment';
import {
  Dimensions,
  Image,
  Linking,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';
import {styles} from '../../screens/saved_policy_detailed/SavedPolicyDetailedStyles';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {globalStyles} from '../../helpers/globalStyles';
import {Button} from '../button/Button';
import {
  getInsuranceDisplayName,
  isExpired,
  parseAddress,
  UTILITY_ECONOMY_METER_TYPES,
  UTILITY_ENERGY_USE,
  UTILITY_METER_TYPES,
  UTILITY_PAYMENT_MODE,
  UTILITY_TYPES,
} from '../../helpers/utils';
import Feather from 'react-native-vector-icons/Feather';
import {useDispatch} from 'react-redux';
import {useNavigation} from '@react-navigation/core';
import GasElec
  from '../../../asserts/Images/Insurances/Utilities/GasElecNew.png';
import Broadband
  from '../../../asserts/Images/Insurances/Utilities/Broadband.png';
import {
  UPDATE_BROADBAND_BILLS_DATA,
  UPDATE_GAS_ELECTRICITY_DATA,
} from '../../redux/actions/types';
import dealsImage from '../../../asserts/Images/DealsDefaultSPD.png';

const UtilityBillsDetailedLayout = ({
                                      data,
                                      onArchive,
                                      onDelete,
                                      actionFrom,
                                    }) => {
  const [showMore, setShowMore] = useState(false);
  const navigation = useNavigation();
  const dispatch = useDispatch();

  if (data !== null) {
    const {
      address,
      insuranceProvider,
      kwhForElectricity,
      kwhForGas,
      monthlyBill,
      nickName,
      paymentMethod,
      productType,
      remainderFrequency: {
        _1week,
        _2week,
        _1month,
        _2month,
      },
      renewalDate,
      typeOfEconomyMeter,
      typeOfMeter,
      utilityType,
      archivePolicy,
      howMuchEnergyYouUse,
      numberOfBedrooms,
      numberOfPeople,
    } = data;

    const dueDateReminderText = () => {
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
    };

    const isPolicyExpired = isExpired(renewalDate, 'DD.MMM.YYYY');
    const isExpiringToday = moment(renewalDate, 'DD.MMM.YYYY').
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
    const {doorNumber, streetName, postcode} = parseAddress(address);

    const {
      insuranceProviderId = '',
      insuranceProviderName = '',
      imageUrl = '',
      contactNumber = '',
    } = insuranceProvider || {};

    const calling = () => {
      // Use Utils callNumber, if we want to handle negative test cases or else just use Linking
      // callNumber(contactNumber);
      Linking.openURL(`tel:${contactNumber}`);
    };
    // const dueDateReminderText = healthInsuranceReminderIndex.map(item => INSURANCE_DUE_REMINDERS[item]).join(',\n');

    const updatePolicyDetails = () => {
      if (productType === 'GasAndElectricity') {
        /*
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
        */
        let tempGasElectricBillsData = {...data};
        console.log(data);
        console.log(tempGasElectricBillsData);
        tempGasElectricBillsData.objectId = tempGasElectricBillsData.idAsString;

        tempGasElectricBillsData.utilityType = typeof tempGasElectricBillsData.utilityType ===
        'number' ?
            tempGasElectricBillsData.utilityType :
            UTILITY_TYPES.indexOf(tempGasElectricBillsData?.utilityType ?? '');

        if (typeof tempGasElectricBillsData.typeOfMeter !== 'undefined' &&
            tempGasElectricBillsData.typeOfMeter !== null) {
          const meterTypeIndex = UTILITY_METER_TYPES.indexOf(
              tempGasElectricBillsData.typeOfMeter);
          if (meterTypeIndex >
              -1) tempGasElectricBillsData.meterType = meterTypeIndex;
          tempGasElectricBillsData.meterType = typeof tempGasElectricBillsData.typeOfMeter ===
          'number' ?
              tempGasElectricBillsData.typeOfMeter :
              UTILITY_METER_TYPES.indexOf(
                  tempGasElectricBillsData?.typeOfMeter ?? '');
          delete tempGasElectricBillsData.typeOfMeter;
        } else tempGasElectricBillsData.meterType = -1;

        if (typeof tempGasElectricBillsData.typeOfEconomyMeter !==
            'undefined' && tempGasElectricBillsData.typeOfEconomyMeter !==
            null) {
          tempGasElectricBillsData.economyMeter = typeof tempGasElectricBillsData.typeOfEconomyMeter ===
          'number' ?
              tempGasElectricBillsData.typeOfEconomyMeter :
              UTILITY_ECONOMY_METER_TYPES.indexOf(
                  tempGasElectricBillsData?.typeOfEconomyMeter ?? '');
          delete tempGasElectricBillsData.typeOfEconomyMeter;
        } else tempGasElectricBillsData.economyMeter = -1;

        if (typeof tempGasElectricBillsData.paymentMethod !== 'undefined' &&
            tempGasElectricBillsData.paymentMethod !== null) {
          tempGasElectricBillsData.payMode = typeof tempGasElectricBillsData.paymentMethod ===
          'number' ?
              tempGasElectricBillsData.paymentMethod :
              UTILITY_PAYMENT_MODE.indexOf(
                  tempGasElectricBillsData?.paymentMethod ?? '');
          delete tempGasElectricBillsData.paymentMethod;
        } else tempGasElectricBillsData.payMode = -1;

        if (typeof tempGasElectricBillsData.howMuchEnergyYouUse !==
            'undefined' && tempGasElectricBillsData.howMuchEnergyYouUse !==
            null) {
          tempGasElectricBillsData.energyUse = typeof tempGasElectricBillsData.howMuchEnergyYouUse ===
          'number' ?
              tempGasElectricBillsData.howMuchEnergyYouUse :
              UTILITY_ENERGY_USE.indexOf(
                  tempGasElectricBillsData?.howMuchEnergyYouUse ?? '');
          delete tempGasElectricBillsData.howMuchEnergyYouUse;
        } else tempGasElectricBillsData.energyUse = -1;

        // if (tempGasElectricBillsData.howMuchEnergyYouUse) {
        //   const energyUseTypeIndex = UTILITY_ENERGY_USE.indexOf(
        //       tempGasElectricBillsData.howMuchEnergyYouUse);
        //   if (energyUseTypeIndex >
        //       -1) tempGasElectricBillsData.energyUse = energyUseTypeIndex;
        // } else tempGasElectricBillsData.energyUse = -1;

        tempGasElectricBillsData.electricityUsage = '' +
            tempGasElectricBillsData.kwhForElectricity ?? '';
        delete tempGasElectricBillsData.kwhForElectricity;

        tempGasElectricBillsData.gasUsage = '' +
            tempGasElectricBillsData.kwhForGas ?? '';
        delete tempGasElectricBillsData.kwhForGas;

        // tempGasElectricBillsData.numberOfBedrooms = '';
        // tempGasElectricBillsData.numberOfPeople = '';

        tempGasElectricBillsData.premiumAmount = '' +
            tempGasElectricBillsData.monthlyBill ?? '';
        delete tempGasElectricBillsData.monthlyBill;

        if (tempGasElectricBillsData.renewalDate) {
          tempGasElectricBillsData.renewalDate = moment(
              tempGasElectricBillsData.renewalDate, 'DD.MMM.YYYY').toDate();
        } else tempGasElectricBillsData.renewalDate = null;

        tempGasElectricBillsData.quickName = tempGasElectricBillsData.nickName ??
            '';
        delete tempGasElectricBillsData.nickName;

        if (tempGasElectricBillsData.remainderFrequency) {
          const frequencyData = tempGasElectricBillsData.remainderFrequency;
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
          tempGasElectricBillsData.remainderFrequency = tempRemainderFrequency;
        }

        dispatch({
          type: UPDATE_GAS_ELECTRICITY_DATA,
          payload: tempGasElectricBillsData,
        });
        navigation.navigate('AddGasElectricityBills');
      } else if (productType === 'Broadband') {
        let tempBroadbandBillsData = {...data};
        console.log('Uiiiitititi..');
        console.log(tempBroadbandBillsData);
        tempBroadbandBillsData.objectId = tempBroadbandBillsData.idAsString;

        if (tempBroadbandBillsData.utilityType) {
          const servicesList = tempBroadbandBillsData.utilityType;
          let tempServices = [];
          let splitData = servicesList.split(', ');

          if (splitData.includes('TV')) {
            tempServices.push(0);
          }
          if (splitData.includes('Phone')) {
            tempServices.push(1);
          }
          if (splitData.includes('Mobile SIM')) {
            tempServices.push(2);
          }
          tempBroadbandBillsData.services = tempServices;
          delete tempBroadbandBillsData.utilityType;
        }

        tempBroadbandBillsData.amount = '' +
            tempBroadbandBillsData.monthlyBill ?? '';

        if (tempBroadbandBillsData.renewalDate) {
          tempBroadbandBillsData.renewalDate = moment(
              tempBroadbandBillsData.renewalDate, 'DD.MMM.YYYY').toDate();
        } else tempBroadbandBillsData.renewalDate = null;

        tempBroadbandBillsData.quickName = tempBroadbandBillsData.nickName ??
            '';
        delete tempBroadbandBillsData.nickName;

        if (tempBroadbandBillsData.remainderFrequency) {
          const frequencyData = tempBroadbandBillsData.remainderFrequency;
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
          tempBroadbandBillsData.remainderFrequency = tempRemainderFrequency;
        }

        dispatch({
          type: UPDATE_BROADBAND_BILLS_DATA,
          payload: tempBroadbandBillsData,
        });
        navigation.navigate('AddBroadbandBills');
      }
    };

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
                preferences so can gather
                some deals for you.</Text>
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
            {backgroundColor: 'rgb(251, 230, 198)'}]}>
            <View style={styles.spdHeader}>
              {
                productType === 'Broadband' && <Image source={Broadband}
                                                      style={{
                                                        width: 75,
                                                        height: 75,
                                                      }} resizeMode="contain"/>
              }
              {
                productType === 'GasAndElectricity' && <Image source={GasElec}
                                                              style={{
                                                                width: 75,
                                                                height: 75,
                                                              }}
                                                              resizeMode="contain"/>
              }
              <View style={styles.spdHeaderContent}>
                <Text
                    style={styles.spdHeaderContentPreText}>{getInsuranceDisplayName(
                    productType)}</Text>
                <Text
                    style={styles.spdHeaderContentText}>{postcode}</Text>
                <Text style={styles.spdHeaderContentSubText}>{streetName}</Text>
              </View>
            </View>
          </View>
          <ScrollView style={{paddingHorizontal: 18, marginTop: -30.5}}>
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
                        <View style={{width: '60%', alignItems: 'flex-end'}}>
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
                    <Text style={styles.spdTabsListLabel}>Property
                      Address</Text>
                  </View>
                  <View style={styles.spdTabsListContentInnerRight}>
                    <Text
                        style={styles.spdTabsListContentText}>{address}</Text>
                  </View>
                </View>
                <View style={styles.spdTabsListLine}/>
                <View style={styles.spdTabsListContentInner}>
                  <View style={styles.spdTabsListContentInnerLeft}>
                    <Text style={styles.spdTabsListLabel}>Utility Type</Text>
                  </View>
                  <View style={styles.spdTabsListContentInnerRight}>
                    <Text
                        style={styles.spdTabsListContentText}>{utilityType}</Text>
                  </View>
                </View>
                <View style={styles.spdTabsListLine}/>
                {
                  productType !== 'Broadband' && (
                      <>
                        <View style={styles.spdTabsListContentInner}>
                          <View style={styles.spdTabsListContentInnerLeft}>
                            <Text style={styles.spdTabsListLabel}>Type of
                              Meter</Text>
                          </View>
                          <View style={styles.spdTabsListContentInnerRight}>
                            <Text
                                style={styles.spdTabsListContentText}>{typeOfMeter}</Text>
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
                        <View style={styles.spdTabsListContentInner}>
                          <View style={styles.spdTabsListContentInnerLeft}>
                            <Text style={styles.spdTabsListLabel}>Type of
                              Economy Meter</Text>
                          </View>
                          <View style={styles.spdTabsListContentInnerRight}>
                            <Text
                                style={styles.spdTabsListContentText}>{typeOfEconomyMeter}</Text>
                          </View>
                        </View>
                        <View style={styles.spdTabsListLine}/>
                        <View style={styles.spdTabsListContentInner}>
                          <View style={styles.spdTabsListContentInnerLeft}>
                            <Text style={styles.spdTabsListLabel}>Payment
                              Frequency</Text>
                          </View>
                          <View style={styles.spdTabsListContentInnerRight}>
                            <Text
                                style={styles.spdTabsListContentText}>{paymentMethod}</Text>
                          </View>
                        </View>
                        {
                          howMuchEnergyYouUse == 'I don’t know' && (
                              <>
                                <View style={styles.spdTabsListLine}/>
                                <View style={styles.spdTabsListContentInner}>
                                  <View
                                      style={styles.spdTabsListContentInnerLeft}>
                                    <Text style={styles.spdTabsListLabel}>Number
                                      of Bedrooms</Text>
                                  </View>
                                  <View
                                      style={styles.spdTabsListContentInnerRight}>
                                    <Text
                                        style={styles.spdTabsListContentText}>{numberOfBedrooms}</Text>
                                  </View>
                                </View>
                                <View style={styles.spdTabsListLine}/>
                                <View style={styles.spdTabsListContentInner}>
                                  <View
                                      style={styles.spdTabsListContentInnerLeft}>
                                    <Text style={styles.spdTabsListLabel}>Number
                                      of People</Text>
                                  </View>
                                  <View
                                      style={styles.spdTabsListContentInnerRight}>
                                    <Text
                                        style={styles.spdTabsListContentText}>{numberOfPeople}</Text>
                                  </View>
                                </View>
                              </>
                          )
                        }
                        {
                          howMuchEnergyYouUse == 'I know in kWh' && (
                              <>
                                {utilityType == 'Electricity Only' && (
                                    <>
                                      <View style={styles.spdTabsListLine}/>
                                      <View
                                          style={styles.spdTabsListContentInner}>
                                        <View
                                            style={styles.spdTabsListContentInnerLeft}>
                                          <Text style={styles.spdTabsListLabel}>kWh
                                            for
                                            Electricity</Text>
                                        </View>
                                        <View
                                            style={styles.spdTabsListContentInnerRight}>
                                          <Text
                                              style={styles.spdTabsListContentText}>{kwhForElectricity}</Text>
                                        </View>
                                      </View>
                                    </>
                                )}
                                {utilityType == 'Gas & Electricity' && (
                                    <>
                                      <View style={styles.spdTabsListLine}/>
                                      <View
                                          style={styles.spdTabsListContentInner}>
                                        <View
                                            style={styles.spdTabsListContentInnerLeft}>
                                          <Text style={styles.spdTabsListLabel}>kWh
                                            for
                                            Gas</Text>
                                        </View>
                                        <View
                                            style={styles.spdTabsListContentInnerRight}>
                                          <Text
                                              style={styles.spdTabsListContentText}>{kwhForGas}</Text>
                                        </View>
                                      </View>
                                      <View style={styles.spdTabsListLine}/>
                                      <View
                                          style={styles.spdTabsListContentInner}>
                                        <View
                                            style={styles.spdTabsListContentInnerLeft}>
                                          <Text style={styles.spdTabsListLabel}>kWh
                                            for
                                            Electricity</Text>
                                        </View>
                                        <View
                                            style={styles.spdTabsListContentInnerRight}>
                                          <Text
                                              style={styles.spdTabsListContentText}>{kwhForElectricity}</Text>
                                        </View>
                                      </View>
                                    </>
                                )}
                              </>
                          )
                        }
                        <View style={styles.spdTabsListLine}/>
                      </>
                  )
                }
                <View style={styles.spdTabsListContentInner}>
                  <View style={styles.spdTabsListContentInnerLeft}>
                    <Text style={styles.spdTabsListLabel}>Monthly Bill</Text>
                  </View>
                  <View style={styles.spdTabsListContentInnerRight}>
                    <Text
                        style={styles.spdTabsListContentText}>£ {monthlyBill}</Text>
                  </View>
                </View>
                <View style={styles.spdTabsListLine}/>
                <View style={styles.spdTabsListContentInner}>
                  <View style={styles.spdTabsListContentInnerLeft}>
                    <Text style={styles.spdTabsListLabel}>Next Renewal
                      Date</Text>
                  </View>
                  <View style={styles.spdTabsListContentInnerRight}>
                    <Text
                        style={styles.spdTabsListContentText}>{renewalDate}</Text>
                  </View>
                </View>
                <View style={styles.spdTabsListLine}/>
                <View style={styles.spdTabsListContentInner}>
                  <View style={styles.spdTabsListContentInnerLeft}>
                    <Text style={styles.spdTabsListLabel}>Quick name</Text>
                  </View>
                  <View style={styles.spdTabsListContentInnerRight}>
                    <Text
                        style={styles.spdTabsListContentText}>{nickName}</Text>
                  </View>
                </View>
                <View style={styles.spdTabsListLine}/>
                <View style={styles.spdTabsListContentInner}>
                  <View style={styles.spdTabsListContentInnerLeft}>
                    <Text style={styles.spdTabsListLabel}>Reminder set</Text>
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
                                      width: Dimensions.get('window').width /
                                          2 - 40,
                                    }]}
                                  onPress={onArchive}
                                  size="small"
                                  outline={true}
                              />
                              <Button
                                  text="Delete policy"
                                  buttonStyle={[
                                    globalStyles.mr5,
                                    {
                                      width: Dimensions.get('window').width /
                                          2 - 40,
                                    }]}
                                  onPress={onDelete}
                                  size="small"
                                  outline={true}
                              />
                            </View>
                        )
                      }
                    </>
                )
              }

            </View>
          </ScrollView>
        </ScrollView>
    );
  } else {
    return (
        <View style={[globalStyles.fl1, globalStyles.aic, globalStyles.jcc]}>
          <Text>No policy data found</Text>
        </View>
    );
  }
};

export default UtilityBillsDetailedLayout;
