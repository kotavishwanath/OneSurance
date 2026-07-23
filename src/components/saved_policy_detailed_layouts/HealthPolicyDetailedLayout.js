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
import {useNavigation} from '@react-navigation/native';
import {styles} from '../../screens/saved_policy_detailed/SavedPolicyDetailedStyles';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {globalStyles} from '../../helpers/globalStyles';
import {Button} from '../button/Button';
import {
  getInsuranceDisplayName,
  HEALTH_INSURANCE_COVER_TYPE,
  HEALTH_INSURANCE_RENEWAL_TYPE,
  isExpired,
} from '../../helpers/utils';
import Feather from 'react-native-vector-icons/Feather';
import {useDispatch, useSelector} from 'react-redux';
import clarity_first_aid_kit_line
  from '../../../asserts/Images/Insurances/HealthInsurances/HealthInsurance.png';
import criticalIllnessImg
  from '../../../asserts/Images/Insurances/HealthInsurances/CriticalIllness.png';
import dealsImage from '../../../asserts/Images/DealsDefaultSPD.png';

const HealthPolicyDetailedLayout = ({
                                      data,
                                      onArchive,
                                      onDelete,
                                      actionFrom,
                                    }) => {
  console.log('Health Insurance');
  console.log(data);
  const {firstName, lastName} = useSelector(state => state.userData);
  const [showMore, setShowMore] = useState(false);
  const navigation = useNavigation();
  const dispatch = useDispatch();

  if (data !== null) {
    const {
      productType,
      personName,
      premiumFrequency,
      policyNumber,
      expireDate,
      remainderMode,
      insuranceProvider,
      premiumAmount,
      type,
      remainderFrequency: {_1week, _2week, _1month, _2month},
      nickName,
      archivePolicy,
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
      if (productType === 'Health') {
        let tempHealthInsuranceData = {...data};
        tempHealthInsuranceData.objectId = tempHealthInsuranceData.healthInsuranceId;
        if (`${firstName} ${lastName}` === personName) {
          tempHealthInsuranceData.isCustomPolicyOwnerNameIndex = 0;
        } else {
          tempHealthInsuranceData.isCustomPolicyOwnerNameIndex = 1;
        }
        tempHealthInsuranceData.policyOwnerName = personName;

        if (tempHealthInsuranceData.type) {
          const index = HEALTH_INSURANCE_COVER_TYPE.indexOf(
              tempHealthInsuranceData.type);
          if (index >
              -1) tempHealthInsuranceData.insuranceCoverTypeIndex = index;
        } else tempHealthInsuranceData.insuranceCoverTypeIndex = -1;
        delete tempHealthInsuranceData.type;

        tempHealthInsuranceData.policyNumber = tempHealthInsuranceData.policyNumber ??
            '';

        if (tempHealthInsuranceData.premiumFrequency) {
          const index = HEALTH_INSURANCE_RENEWAL_TYPE.indexOf(
              tempHealthInsuranceData.premiumFrequency);
          if (index >
              -1) tempHealthInsuranceData.insuranceRenewalTypeIndex = index;
        } else tempHealthInsuranceData.insuranceRenewalTypeIndex = -1;
        delete tempHealthInsuranceData.premiumFrequency;

        tempHealthInsuranceData.insurancePrice = tempHealthInsuranceData.premiumAmount ?
            '' + tempHealthInsuranceData.premiumAmount :
            '';
        delete tempHealthInsuranceData.premiumAmount;

        tempHealthInsuranceData.gpAddress = tempHealthInsuranceData.gp ?? '';
        delete tempHealthInsuranceData.gp;

        if (tempHealthInsuranceData.expireDate) {
          tempHealthInsuranceData.policyExpireDate = moment(
              tempHealthInsuranceData.expireDate, 'DD.MMM.YYYY').toDate();
        } else tempHealthInsuranceData.policyExpireDate = null;
        delete tempHealthInsuranceData.expireDate;

        tempHealthInsuranceData.quickName = tempHealthInsuranceData.nickName ??
            '';
        delete tempHealthInsuranceData.nickName;

        if (tempHealthInsuranceData.remainderFrequency) {
          const frequencyData = tempHealthInsuranceData.remainderFrequency;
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
          tempHealthInsuranceData.healthInsuranceReminderIndex = tempRemainderFrequency;
        }
        delete tempHealthInsuranceData.remainderFrequency;

        dispatch({
          type: 'update_health_insurance_data',
          payload: tempHealthInsuranceData,
        });
        navigation.navigate('AddHealthInsurance');
      } else if (productType === 'CriticalIllness') {
        console.log('critical illnesss');
        let tempHealthInsuranceData = {...data};
        tempHealthInsuranceData.objectId = tempHealthInsuranceData.healthInsuranceId;
        if (`${firstName} ${lastName}` === personName) {
          tempHealthInsuranceData.isCustomPolicyOwnerNameIndex = 0;
        } else {
          tempHealthInsuranceData.isCustomPolicyOwnerNameIndex = 1;
        }
        tempHealthInsuranceData.policyOwnerName = personName;

        if (tempHealthInsuranceData.type) {
          const index = HEALTH_INSURANCE_COVER_TYPE.indexOf(
              tempHealthInsuranceData.type);
          if (index >
              -1) tempHealthInsuranceData.insuranceCoverTypeIndex = index;
        } else tempHealthInsuranceData.insuranceCoverTypeIndex = -1;
        delete tempHealthInsuranceData.type;

        tempHealthInsuranceData.policyNumber = tempHealthInsuranceData.policyNumber ??
            '';

        if (tempHealthInsuranceData.premiumFrequency) {
          const index = HEALTH_INSURANCE_RENEWAL_TYPE.indexOf(
              tempHealthInsuranceData.premiumFrequency);
          if (index >
              -1) tempHealthInsuranceData.insuranceRenewalTypeIndex = index;
        } else tempHealthInsuranceData.insuranceRenewalTypeIndex = -1;
        delete tempHealthInsuranceData.premiumFrequency;

        tempHealthInsuranceData.insurancePrice = tempHealthInsuranceData.premiumAmount ?
            '' + tempHealthInsuranceData.premiumAmount :
            '';
        delete tempHealthInsuranceData.premiumAmount;

        tempHealthInsuranceData.gpAddress = tempHealthInsuranceData.gp ?? '';
        delete tempHealthInsuranceData.gp;

        if (tempHealthInsuranceData.expireDate) {
          tempHealthInsuranceData.policyExpireDate = moment(
              tempHealthInsuranceData.expireDate, 'DD.MMM.YYYY').toDate();
        } else tempHealthInsuranceData.policyExpireDate = null;
        delete tempHealthInsuranceData.expireDate;

        tempHealthInsuranceData.quickName = tempHealthInsuranceData.nickName ??
            '';
        delete tempHealthInsuranceData.nickName;

        if (tempHealthInsuranceData.remainderFrequency) {
          const frequencyData = tempHealthInsuranceData.remainderFrequency;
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
          tempHealthInsuranceData.healthInsuranceReminderIndex = tempRemainderFrequency;
        }
        delete tempHealthInsuranceData.remainderFrequency;

        dispatch({
          type: 'update_critical_illness_insurance_data',
          payload: tempHealthInsuranceData,
        });
        navigation.navigate('AddCriticalIllnessInsurance');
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
            {backgroundColor: 'rgb(222, 240, 254)'}]}>
            {/* <View style={{marginTop: 0}}> */}
            <View style={styles.spdHeader}>
              {
                productType === 'Health' &&
                <Image source={clarity_first_aid_kit_line}
                       style={{width: 75, height: 75}} resizeMode="contain"/>
              }
              {
                productType === 'CriticalIllness' &&
                <Image source={criticalIllnessImg}
                       style={{width: 75, height: 75}} resizeMode="contain"/>
              }
              <View style={styles.spdHeaderContent}>
                <Text
                    style={styles.spdHeaderContentPreText}>{getInsuranceDisplayName(
                    productType)} Insurance</Text>
                <Text style={styles.spdHeaderContentText}>Life plan</Text>
                <Text
                    style={styles.spdHeaderContentSubText}>{nickName} £{premiumAmount} policy</Text>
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
                    <Text style={styles.spdTabsListLabel}>Insurance
                      for:</Text>
                  </View>
                  <View style={styles.spdTabsListContentInnerRight}>
                    <Text
                        style={styles.spdTabsListContentText}>{personName}</Text>
                  </View>
                </View>
                <View style={styles.spdTabsListLine}/>
                <View style={styles.spdTabsListContentInner}>
                  <View style={styles.spdTabsListContentInnerLeft}>
                    <Text style={styles.spdTabsListLabel}>Policy number</Text>
                  </View>
                  <View style={styles.spdTabsListContentInnerRight}>
                    <Text
                        style={styles.spdTabsListContentText}>{policyNumber}</Text>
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
                {
                  productType !== 'CriticalIllness' && (
                      <>
                        <View style={styles.spdTabsListLine}/>
                        <View style={styles.spdTabsListContentInner}>
                          <View style={styles.spdTabsListContentInnerLeft}>
                            <Text style={styles.spdTabsListLabel}>Type of
                              insurance
                              cover</Text>
                          </View>
                          <View style={styles.spdTabsListContentInnerRight}>
                            <Text
                                style={styles.spdTabsListContentText}>{type}</Text>
                          </View>
                        </View>
                      </>
                  )
                }

                <View style={styles.spdTabsListLine}/>
                <View style={styles.spdTabsListContentInner}>
                  <View style={styles.spdTabsListContentInnerLeft}>
                    <Text style={styles.spdTabsListLabel}>Insurance
                      premium</Text>
                  </View>
                  <View style={styles.spdTabsListContentInnerRight}>
                    <Text
                        style={styles.spdTabsListContentText}>£ {premiumAmount}</Text>
                  </View>
                </View>
                <View style={styles.spdTabsListLine}/>
                <View style={styles.spdTabsListContentInner}>
                  <View style={styles.spdTabsListContentInnerLeft}>
                    <Text style={styles.spdTabsListLabel}>Insurance payment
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

export default HealthPolicyDetailedLayout;
