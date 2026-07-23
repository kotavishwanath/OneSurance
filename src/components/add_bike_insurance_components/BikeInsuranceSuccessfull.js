import React, {useEffect, useState} from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {B, Button} from '../index';
import {
  checkExpiryInAWeek,
  GLOBAL_FONT_FAMILY,
  parseDate,
} from '../../helpers/utils';
import {globalStyles} from '../../helpers/globalStyles';
import {CommonActions, useNavigation} from '@react-navigation/native';
import correct
  from '../../../asserts/Images/icons/Correct/iOS-Tick-Icon_Big.png';
import {useDispatch, useSelector} from 'react-redux';
import {getBikeInsuranceFullDetailsReselector} from '../../redux/selectors';
import {RESET_BIKE_INSURANCE_DATA} from '../../redux/actions/types';
import moment from 'moment';
import ri_motorbike_line
  from '../../../asserts/Images/Insurances/MotorInsurances/MotorcycleInsurance.png';

const BikeInsuranceSuccessfull = ({goToStep}) => {
  const navigation = useNavigation();
  const [expireString, setExpireString] = useState('');
  const dispatch = useDispatch();
  const {
    objectId,
    registrationNumber,
    vehicleDetails,
    policyNumber,
    policyExpiryDate,
    insuranceProvider,
  } = useSelector(state => getBikeInsuranceFullDetailsReselector(state));

  useEffect(() => {
    checkPolicyExpireDate();
  }, []);

  const goToDashboard = () => {
    console.log('Go to dashboard screen');
    dispatch({
      type: RESET_BIKE_INSURANCE_DATA,
    });

    navigation.dispatch(
        CommonActions.reset({
          index: 0,
          routes: [
            {name: 'Dashboard'},
          ],
        }),
    );
  };

  const seeYourDeals = () => {
    dispatch({
      type: RESET_BIKE_INSURANCE_DATA,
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
      type: RESET_BIKE_INSURANCE_DATA,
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
    const isToday = moment(policyExpiryDate).isSame(moment(), 'day');

    if (isToday) {
      console.log('Policy is expiring today');
      setExpireString('Mortgage information expires today');
      return null;
    } else {

    }
  };

  const weekExpiry = checkExpiryInAWeek(policyExpiryDate, objectId);

  return (
      <ScrollView contentContainerStyle={styles.acs}>
        <Image source={correct} style={styles.acsIcon}/>
        <Text style={styles.heading}>{
          objectId ?
              'Your insurance has been now successfully updated' :
              'Your insurance has been now successfully added'}</Text>
        {
          expireString !== '' && (
              <View style={styles.expireView}>
                <Text style={styles.expireStringText}>{expireString}</Text>
              </View>
          )
        }
        <View style={[
          styles.insuranceTile,
          expireString !== '' ? {borderColor: 'red', borderWidth: 2} : {},
        ]}>
          <View style={styles.viewOne}>
            <View style={styles.insuranceLogoView}>
              {
                insuranceProvider && insuranceProvider.imageUrl !== '' && (
                    <Image
                        style={styles.tinyLogo1}
                        resizeMode="stretch"
                        source={{uri: insuranceProvider.imageUrl}}
                    />
                )
              }
            </View>
            <View style={globalStyles.fl1}>
              <Text style={styles.insurerInfoText}>Policy
                number: {policyNumber}</Text>
              <Text
                  style={styles.insurerInfoText}>Expires: {policyExpiryDate ===
              null ? '' : parseDate(policyExpiryDate)}</Text>
            </View>
          </View>
          <View style={styles.dividerView}/>
          <View style={styles.viewOne}>
            <View style={styles.carDetailsView}>
              {/* <Icon
                  name='motorbike'
                  size={65}
                  color="#666666"
              /> */}
              <Image source={ri_motorbike_line}
                     style={[globalStyles.mr10, {width: 75, height: 75}]}
                     resizeMode="contain"/>
            </View>
            <View style={globalStyles.fl1}>
              <Text
                  style={styles.carModelText}>{vehicleDetails.make} ({registrationNumber})</Text>
              <Text
                  style={styles.carDetailsText}>{vehicleDetails.yearOfManufacture} {vehicleDetails.fuelType} 1.6L {vehicleDetails.Transmission} {vehicleDetails.DoorPlanLiteral}</Text>
              <Text style={styles.carMOTText}><B fontSize={13}>MOT:</B> Expires
                on {vehicleDetails.motExpiryDate}</Text>
              <Text style={styles.carTaxText}><B fontSize={13}>Tax:</B> Expires
                on
                {vehicleDetails.taxDueDate}</Text>
            </View>
          </View>
        </View>
        {
          weekExpiry && (
              <View style={[globalStyles.mt25, {width: '100%'}]}>
                <Button
                    text={'See our Bike Insurance Deals'}
                    // buttonStyle={[globalStyles.mt25, globalStyles.w90]}
                    disabled={false}
                    onPress={seeYourDeals}
                />
              </View>
          )
        }
        <View style={[globalStyles.mt25, {width: '100%'}]}>
          <Button
              text={'Continue to Dashboard'}
              // buttonStyle={[globalStyles.mt15, globalStyles.w90]}
              disabled={false}
              outline={true}
              onPress={goToDashboard}
          />
        </View>
        <Pressable
            style={globalStyles.mt20}
            onPress={addAnotherCar}
        >
          <Text style={styles.anotherCarText}>
            {objectId ?
                'Go back to view your saved polices' :
                'Add a new policy'}
          </Text>
        </Pressable>
      </ScrollView>
  );
};

const styles = StyleSheet.create({
  // acs - Account success screen
  acs: {
    flexGrow: 1,
    alignItems: 'center',
    padding: 0,
  },
  acsIcon: {
    marginTop: 14,
    width: 72,
    height: 72,
  },
  heading: {
    fontFamily: GLOBAL_FONT_FAMILY.Medium,
    fontSize: 18,
    lineHeight: 26,
    color: '#222222',
    textAlign: 'center',
    marginTop: 20,
    marginHorizontal: 32,
  },
  insuranceTile: {
    width: '100%',
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginTop: 25,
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
    marginTop: 31,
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

export {BikeInsuranceSuccessfull};
