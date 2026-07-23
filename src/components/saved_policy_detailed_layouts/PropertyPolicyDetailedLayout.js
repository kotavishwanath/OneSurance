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
import {useDispatch} from 'react-redux';
import moment from 'moment';
import {useNavigation} from '@react-navigation/native';
import Feather from 'react-native-vector-icons/Feather';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {Button} from '../button/Button';
import {
  BUILDING_TYPE,
  getInsuranceDisplayName,
  HOME_EMERGENCY_POLICY_TYPES,
  HOME_INSURANCE_TYPES,
  INSURANCE_PAY_TYPE,
  isExpired,
  parseAddress,
  PROPERTY_TYPES,
} from '../../helpers/utils';
import {globalStyles} from '../../helpers/globalStyles';
import {styles} from '../../screens/saved_policy_detailed/SavedPolicyDetailedStyles';
import {
  UPDATE_HOME_EMERGENCY_DATA,
  UPDATE_HOME_INSURANCE_DATA,
  UPDATE_MORTGAGE_INFORMATION_DATA,
} from '../../redux/actions/types';
import bx_bx_home_smile
  from '../../../asserts/Images/Insurances/PropertyInsurances/HomeInsurance.png';
import ic_outline_home_work
  from '../../../asserts/Images/Insurances/PropertyInsurances/MortgageInformation.png';
import homeEmergency
  from '../../../asserts/Images/Insurances/PropertyInsurances/LandlordInsurance.png';
import dealsImage from '../../../asserts/Images/DealsDefaultSPD.png';

const PropertyPolicyDetailedLayout = ({
                                        data,
                                        onArchive,
                                        onDelete,
                                        actionFrom,
                                      }) => {
  const navigation = useNavigation();
  const [showMore, setShowMore] = useState(false);
  const dispatch = useDispatch();

  if (typeof data !== 'undefined' && data !== null) {
    const {
      productType,
      address,
      interestRate,
      insuranceProvider,
      policyNumber,
      expireDate,
      remainderMode,
      premiumAmount,
      contents,
      policyType,
      buildingType,
      remainderFrequency: {
        _1week,
        _2week,
        _1month,
        _2month,
      },
      qucikName,
      archivePolicy,
    } = data;
    const dueDateReminderText = () => {
      if (remainderMode) {
        let txt = '';
        //Need to loop 4 times
        if (_1week === 'Yes') {
          txt += '1 week\n';
        }
        if (_2week === 'Yes') {
          txt += '2 weeks\n';
        }
        if (_1month === 'Yes') {
          txt += '1 month\n';
        }
        if (_2month === 'Yes') {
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

    const getInsuranceType = () => {
      switch (productType) {
        case 'MortgageProtection':
          return 'Mortgage';
        case 'Home':
          return 'Home';
        case 'HomeEmergencyCover':
          return 'Home Emergency';
        default:
          return '';
      }
    };
    const insuranceType = getInsuranceType();
    const {doorNumber, streetName, postcode} = parseAddress(address);

    const {
      imageUrl = '',
      contactNumber = '',
    } = insuranceProvider || {};

    const calling = () => {
      // Use Utils callNumber, if we want to handle negative test cases or else just use Linking
      // callNumber(contactNumber);
      Linking.openURL(`tel:${contactNumber}`);
    };

    const redirectToUpdatePolicyInsurance = () => {
      if (productType === 'Home') {
        let tempHomeInsuranceData = {...data};

        if (tempHomeInsuranceData.contents) {
          const contentIndex = HOME_INSURANCE_TYPES.indexOf(
              tempHomeInsuranceData.contents);
          if (contentIndex > -1) tempHomeInsuranceData.contents = contentIndex;
        } else tempHomeInsuranceData.contents = -1;

        if (tempHomeInsuranceData.premiumFrequency) {
          const premiumFrequencyIndex = INSURANCE_PAY_TYPE.indexOf(
              tempHomeInsuranceData.premiumFrequency);
          if (premiumFrequencyIndex >
              -1) tempHomeInsuranceData.premiumFrequency = premiumFrequencyIndex;
        } else tempHomeInsuranceData.premiumFrequency = -1;

        if (tempHomeInsuranceData.remainderFrequency) {
          const frequencyData = tempHomeInsuranceData.remainderFrequency;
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
          tempHomeInsuranceData.remainderFrequency = tempRemainderFrequency;
        }

        if (tempHomeInsuranceData.expireDate) {
          tempHomeInsuranceData.expireDate = moment(
              tempHomeInsuranceData.expireDate, 'DD.MMM.YYYY').toDate();
        } else tempHomeInsuranceData.expireDate = null;

        tempHomeInsuranceData.quickName = tempHomeInsuranceData.qucikName ?? '';
        delete tempHomeInsuranceData.qucikName;

        tempHomeInsuranceData.objectId = tempHomeInsuranceData.idAsString;

        tempHomeInsuranceData.premiumAmount += '';

        dispatch({
          type: UPDATE_HOME_INSURANCE_DATA,
          payload: tempHomeInsuranceData,
        });
        navigation.navigate('AddHomeInsurance');
      } else if (productType === 'MortgageProtection') {
        let tempMortgageInsurance = {...data};

        if (tempMortgageInsurance.contents) {
          const contentIndex = PROPERTY_TYPES.indexOf(
              tempMortgageInsurance.contents);
          if (contentIndex > -1) tempMortgageInsurance.contents = contentIndex;
        } else tempMortgageInsurance.contents = -1;

        if (tempMortgageInsurance.premiumFrequency) {
          const premiumFrequencyIndex = INSURANCE_PAY_TYPE.indexOf(
              tempMortgageInsurance.premiumFrequency);
          if (premiumFrequencyIndex >
              -1) tempMortgageInsurance.premiumFrequency = premiumFrequencyIndex;
        } else tempMortgageInsurance.premiumFrequency = -1;

        if (tempMortgageInsurance.remainderFrequency) {
          const frequencyData = tempMortgageInsurance.remainderFrequency;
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
          tempMortgageInsurance.remainderFrequency = tempRemainderFrequency;
        } else tempMortgageInsurance.remainderFrequency = [];

        if (tempMortgageInsurance.expireDate) {
          tempMortgageInsurance.expireDate = moment(
              tempMortgageInsurance.expireDate, 'DD.MMM.YYYY').toDate();
        } else tempMortgageInsurance.expireDate = null;

        tempMortgageInsurance.quickName = tempMortgageInsurance.qucikName ?? '';

        tempMortgageInsurance.objectId = tempMortgageInsurance.idAsString;

        // tempMortgageInsurance.interestRate = "";

        tempMortgageInsurance.premiumAmount += '';

        console.log(tempMortgageInsurance);

        dispatch({
          type: UPDATE_MORTGAGE_INFORMATION_DATA,
          payload: tempMortgageInsurance,
        });
        navigation.navigate('AddMortgageInformation');
      } else if (productType === 'HomeEmergencyCover') {
        let tempHomeEmergencyCover = {...data};
        console.log(tempHomeEmergencyCover);
        if (tempHomeEmergencyCover.homeOwnerOrLandlordPolicy) {
          const policyTypeRentOrLandlord = HOME_EMERGENCY_POLICY_TYPES.indexOf(
              tempHomeEmergencyCover.homeOwnerOrLandlordPolicy);
          if (policyTypeRentOrLandlord >
              -1) tempHomeEmergencyCover.policyType = policyTypeRentOrLandlord;
        } else tempHomeEmergencyCover.policyType = -1;

        if (tempHomeEmergencyCover.typeOfBuilding) {
          const emergencyBuildingType = BUILDING_TYPE.indexOf(
              tempHomeEmergencyCover.typeOfBuilding);
          if (emergencyBuildingType >
              -1) tempHomeEmergencyCover.buildingType = emergencyBuildingType;
        } else tempHomeEmergencyCover.buildingType = -1;

        if (tempHomeEmergencyCover.contents) {
          const policyFeaturesData = tempHomeEmergencyCover.contents;
          let tempFeatures = [];
          let splitData = policyFeaturesData.split(', ');

          if (splitData.includes('Boiler')) {
            tempFeatures.push(0);
          }
          if (splitData.includes('Plumbing')) {
            tempFeatures.push(1);
          }
          if (splitData.includes('Heating')) {
            tempFeatures.push(2);
          }
          if (splitData.includes('Electrical')) {
            tempFeatures.push(3);
          }
          tempHomeEmergencyCover.policyCover = tempFeatures;
        }
        delete tempHomeEmergencyCover.contents;

        if (tempHomeEmergencyCover.premiumFrequency) {
          const premiumFrequencyIndex = INSURANCE_PAY_TYPE.indexOf(
              tempHomeEmergencyCover.premiumFrequency);
          if (premiumFrequencyIndex >
              -1) tempHomeEmergencyCover.premiumFrequency = premiumFrequencyIndex;
        } else tempHomeEmergencyCover.premiumFrequency = -1;

        if (tempHomeEmergencyCover.remainderFrequency) {
          const frequencyData = tempHomeEmergencyCover.remainderFrequency;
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
          tempHomeEmergencyCover.remainderFrequency = tempRemainderFrequency;
        } else tempHomeEmergencyCover.remainderFrequency = [];

        if (tempHomeEmergencyCover.expireDate) {
          tempHomeEmergencyCover.expireDate = moment(
              tempHomeEmergencyCover.expireDate, 'DD.MMM.YYYY').toDate();
        } else tempHomeEmergencyCover.expireDate = null;

        tempHomeEmergencyCover.quickName = tempHomeEmergencyCover.qucikName ??
            '';

        tempHomeEmergencyCover.objectId = tempHomeEmergencyCover.idAsString;

        tempHomeEmergencyCover.premiumAmount += '';

        console.log(tempHomeEmergencyCover);

        dispatch({
          type: UPDATE_HOME_EMERGENCY_DATA,
          payload: tempHomeEmergencyCover,
        });
        navigation.navigate('AddHomeEmergency');
      }
    };

    const showMoreClicked = () => {
      setShowMore(prevState => !prevState);
    };

    return (
        <ScrollView
            style={[styles.spd, globalStyles.p0, globalStyles.containerColor]}>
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
            {backgroundColor: 'rgb(243, 221, 222)'}]}>
            {/* <View style={{marginTop: 0}}> */}
            <View style={styles.spdHeader}>
              {/* <Ionicons
                  name='ios-home-outline'
                  size={62}
                  color="rgb(157, 128, 137)"
              /> */}
              {
                insuranceType === 'Home' &&
                <Image source={bx_bx_home_smile} style={{width: 75, height: 75}}
                       resizeMode="contain"/>
              }
              {
                insuranceType === 'Mortgage' &&
                <Image source={ic_outline_home_work}
                       style={{width: 75, height: 75}} resizeMode="contain"/>
              }
              {
                insuranceType === 'Home Emergency' &&
                <Image source={homeEmergency} style={{width: 75, height: 75}}
                       resizeMode="contain"/>
              }
              <View style={styles.spdHeaderContent}>
                <Text
                    style={styles.spdHeaderContentPreText}>{insuranceType} Insurance</Text>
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
                    <Text style={styles.spdTabsListLabel}>{insuranceType} policy
                      number</Text>
                  </View>
                  <View style={styles.spdTabsListContentInnerRight}>
                    <Text
                        style={styles.spdTabsListContentText}>{policyNumber}</Text>
                  </View>
                </View>
                <View style={styles.spdTabsListLine}/>
                <View style={styles.spdTabsListContentInner}>
                  <View style={styles.spdTabsListContentInnerLeft}>
                    <Text style={styles.spdTabsListLabel}>{insuranceType} cover
                      type</Text>
                  </View>
                  <View style={styles.spdTabsListContentInnerRight}>
                    <Text
                        style={styles.spdTabsListContentText}>{contents}</Text>
                  </View>
                </View>
                <View style={styles.spdTabsListLine}/>
                <View style={styles.spdTabsListContentInner}>
                  <View style={styles.spdTabsListContentInnerLeft}>
                    <Text style={styles.spdTabsListLabel}>{insuranceType} expiry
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
                  insuranceType === 'Mortgage' && (
                      <View style={styles.spdTabsListContentInner}>
                        <View style={styles.spdTabsListContentInnerLeft}>
                          <Text style={styles.spdTabsListLabel}>Interest
                            rate</Text>
                        </View>
                        <View style={styles.spdTabsListContentInnerRight}>
                          {
                            interestRate !== null && <Text
                                style={styles.spdTabsListContentText}>{interestRate} %
                              per annum</Text>
                          }
                        </View>
                      </View>
                  )
                }
                <View style={styles.spdTabsListLine}/>
                <View style={styles.spdTabsListContentInner}>
                  <View style={styles.spdTabsListContentInnerLeft}>
                    <Text
                        style={styles.spdTabsListLabel}>{insuranceType} monthly
                      premium</Text>
                  </View>
                  <View style={styles.spdTabsListContentInnerRight}>
                    <Text
                        style={styles.spdTabsListContentText}>£{premiumAmount}</Text>
                  </View>
                </View>
                <View style={styles.spdTabsListLine}/>
                <View style={styles.spdTabsListContentInner}>
                  <View style={styles.spdTabsListContentInnerLeft}>
                    <Text style={styles.spdTabsListLabel}>Quick name</Text>
                  </View>
                  <View style={styles.spdTabsListContentInnerRight}>
                    <Text
                        style={styles.spdTabsListContentText}>{qucikName}</Text>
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
                                onPress={redirectToUpdatePolicyInsurance}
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

export default PropertyPolicyDetailedLayout;
