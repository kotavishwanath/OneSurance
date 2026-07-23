import React, {useEffect, useState} from 'react';
import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
import {Button} from '../index';
import {
  checkExpiryInAWeek,
  GLOBAL_FONT_FAMILY,
  parseDate,
} from '../../helpers/utils';
import {globalStyles} from '../../helpers/globalStyles';
import correct
  from '../../../asserts/Images/icons/Correct/iOS-Tick-Icon_Big.png';
import {useDispatch, useSelector} from 'react-redux';
import {CommonActions, useNavigation} from '@react-navigation/native';
import moment from 'moment';

const CriticalInsuranceSuccessPage = ({goToStep}) => {
  const [expireString, setExpireString] = useState('');
  const {title, firstName, lastName, emailId, dob} = useSelector(
      state => state.userData);
  const {
    objectId,
    isCustomPolicyOwnerNameIndex,
    policyOwnerName,
    policyNumber,
    insuranceProvider,
    // insuranceCoverTypeIndex,
    insuranceRenewalTypeIndex,
    insurancePrice,
    gpAddress,
    quickName,
    policyExpireDate,
    healthInsuranceReminderIndex,
  } = useSelector(state => state.addCriticalIllnessInsurance);
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const {
    insuranceProviderId = '',
    insuranceProviderName = '',
    imageUrl = '',
  } = insuranceProvider || {};

  useEffect(() => {
    checkPolicyExpireDate();
  }, []);

  const goToDashboard = () => {
    dispatch({
      type: 'reset_critical_illness_data',
    });
    // navigation.goBack();
    // navigation.navigate('Wallet');
    navigation.dispatch(
        CommonActions.reset({
          index: 0,
          routes: [
            {name: 'Dashboard'},
          ],
        }),
    );
  };

  const getUserName = () => {
    if (firstName === '' && lastName === '') {
      return 'Onesurance';
    } else return `${firstName} ${lastName}`;
  };

  const seeYourDeals = () => {
    dispatch({
      type: 'reset_critical_illness_data',
    });
    navigation.dispatch(
        CommonActions.reset({
          index: 0,
          routes: [
            {name: 'Deals'},
          ],
        }),
    );
  };

  const addAnotherCar = () => {
    dispatch({
      type: 'reset_critical_illness_data',
    });
    objectId ? navigation.navigate('SavedPolicies') : navigation.dispatch(
        CommonActions.reset({
          index: 0,
          routes: [
            {name: 'Wallet'},
          ],
        }),
    );
  };

  const checkPolicyExpireDate = () => {
    const isToday = moment(policyExpireDate).isSame(moment(), 'day');

    if (isToday) {
      setExpireString('Critical Illness expires today');
      return null;
    }
  };

  const weekExpiry = checkExpiryInAWeek(policyExpireDate, objectId);

  return (
      <View style={styles.acs}>
        <Image source={correct} style={styles.acsIcon}/>
        <Text style={styles.heading}>{
          objectId ?
              'Your insurance has been now successfully updated' :
              'Your insurance has been now successfully added'
        }
        </Text>
        {
          expireString !== '' && (
              <View style={styles.expireView}>
                <Text style={styles.expireStringText}>{expireString}</Text>
              </View>
          )
        }
        <View style={[
          styles.insuranceTile,
          expireString !== '' ? {borderColor: '#DB4747', borderWidth: 2} : {},
        ]}>
          <View style={styles.viewOne}>
            <View style={styles.insuranceLogoView}>
              {
                insuranceProvider && insuranceProvider.imageUrl !== '' && (
                    <Image
                        style={styles.tinyLogo1}
                        source={{uri: insuranceProvider.imageUrl}}
                        resizeMode="stretch"
                    />
                )
              }
            </View>
            <View style={globalStyles.fl1}>
              <Text style={styles.insurerInfoText}>Policy
                number: {policyNumber}</Text>
              <Text
                  style={styles.insurerInfoText}>Expires: {policyExpireDate ===
              null ? '' : parseDate(policyExpireDate)}</Text>
            </View>
          </View>
          <View style={styles.dividerView}/>
          <View style={styles.viewOne}>
            <View style={styles.carDetailsView}>
              {/* <Icon
                  name={Platform.OS === 'ios' ?
                      'ios-car-sport-outline' :
                      'md-car-sport'}
                  size={65}
                  color="#666666"
              /> */}
              <Image
                  style={{width: 65, height: 60}}
                  resizeMode="contain"
                  source={require(
                      '../../../asserts/Images/Insurances/HealthInsurances/CriticalIllness.png')}
              />
            </View>
            <View style={globalStyles.fl1}>
              <Text
                  style={styles.carModelText}>{isCustomPolicyOwnerNameIndex ===
              0 ? getUserName() : policyOwnerName}</Text>
              <Text style={styles.carDetailsText}>{insuranceProviderName}</Text>
              {/* <Text style={styles.carMOTText}>Insurance Cover</Text> */}
            </View>
          </View>
        </View>
        {
          weekExpiry && (
              <View style={[globalStyles.mt25, {width: '100%'}]}>
                <Button
                    text={'See our Health Insurance Deals'}
                    // buttonStyle={[globalStyles.mt25, globalStyles.w90]}
                    disabled={false}
                    onPress={seeYourDeals}
                />
              </View>
          )
        }
        <View style={[globalStyles.mt15, {width: '100%'}]}>
          <Button
              text={'Continue to Dashboard'}
              // buttonStyle={[globalStyles.mt15, globalStyles.w90]}
              disabled={false}
              outline={true}
              onPress={goToDashboard}
          />
        </View>
        <Pressable
            style={globalStyles.mt30}
            onPress={addAnotherCar}
        >
          <Text style={styles.anotherCarText}>
            {objectId ?
                'Go back to view your saved polices' :
                'Add a new policy'}
          </Text>
        </Pressable>
      </View>
  );
};

const styles = StyleSheet.create({
  // acs - Account success screen
  acs: {
    flex: 1,
    alignItems: 'center',
  },
  acsIcon: {
    marginTop: 14,
    width: 72,
    height: 72,
  },
  heading: {
    fontFamily: GLOBAL_FONT_FAMILY.HEADING.Medium,
    fontSize: 18,
    lineHeight: 26,
    color: '#222222',
    textAlign: 'center',
    marginTop: 20,
    marginBottom: 31,
    marginHorizontal: 32,
  },
  insuranceTile: {
    width: '100%',
    paddingHorizontal: 20,
    paddingVertical: 10,
    // marginTop: 25,
    borderRadius: 8,
    backgroundColor: '#ffffff',
    // paddingBottom: 10,
    // borderColor: 'red',
    // borderWidth: 2
  },
  expireStringText: {
    fontSize: 14,
    fontFamily: GLOBAL_FONT_FAMILY.Medium,
    lineHeight: 18,
    textAlign: 'center',
    color: 'white',
  },
  expireView: {
    backgroundColor: 'rgb(256, 51, 51)',
    width: '90%',
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    // marginTop: 31,
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
  },
  viewOne: {
    flexDirection: 'row',
    paddingVertical: 15,
  },
  insuranceDetails: {
    flexDirection: 'row',
    marginTop: 25,
    justifyContent: 'center',
  },
  tinyLogo1: {
    width: 85,
    height: 29,
  },
  tinyLogo2: {
    width: 64,
    height: 40,
  },
  insuranceLogoView: {
    width: 130,
    alignItems: 'center',
    marginBottom: 19,
  },
  insurerInfoText: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 14,
    lineHeight: 20,
    color: 'rgb(0,0,0)',
  },
  dividerView: {
    height: 1,
    width: '100%',
    alignSelf: 'center',
    backgroundColor: '#cccccc',
  },
  carDetailsView: {
    width: 130,
    alignItems: 'center',
    marginBottom: 19,
  },
  carModelText: {
    fontFamily: GLOBAL_FONT_FAMILY.Medium,
    fontSize: 15,
    lineHeight: 20,
    color: 'rgb(0,0,0)',
  },
  carDetailsText: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 15,
    lineHeight: 20,
    color: 'rgb(0,0,0)',
    marginTop: 1,
  },
  carMOTText: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 13,
    lineHeight: 20,
    color: 'rgb(0,0,0)',
    marginTop: 10,
  },
  carTaxText: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 13,
    lineHeight: 20,
    color: 'rgb(0,0,0)',
  },
  anotherCarText: {
    fontFamily: GLOBAL_FONT_FAMILY.SemiBold,
    fontSize: 15,
    lineHeight: 24,
    textAlign: 'center',
    color: 'rgb(9, 51, 82)',
  },
});

export {CriticalInsuranceSuccessPage};
