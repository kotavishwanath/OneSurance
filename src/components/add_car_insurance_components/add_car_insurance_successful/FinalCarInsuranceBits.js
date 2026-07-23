import React, {useEffect, useState} from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {CommonActions, useNavigation} from '@react-navigation/native';
import moment from 'moment';
import PropTypes from 'prop-types';
import {B, Button} from '../../index';
import {
  checkExpiryInAWeek,
  GLOBAL_FONT_FAMILY,
  parseDate,
  POLICIES_COLOR_SCHEMA,
} from '../../../helpers/utils';
import {globalStyles} from '../../../helpers/globalStyles';
import correct
  from '../../../../asserts/Images/icons/Correct/iOS-Tick-Icon_Big.png';
import {useDispatch, useSelector} from 'react-redux';
import {getAddCarInsuranceDateReselector} from '../../../redux/selectors';
import {RESET_CAR_INSURANCE_DATA} from '../../../redux/actions/types';

const styles = StyleSheet.create({
  // acs - Account success screen
  acs: {
    flexGrow: 1,
    alignItems: 'center',
    padding: 0,
  },
  acsIcon: {
    marginTop: 30,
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
    marginBottom: 20,
    marginHorizontal: 32,
  },
  insuranceTile: {
    width: '100%',
    paddingHorizontal: 20,
    paddingVertical: 10,
    // marginTop: 20,
    borderRadius: 8,
    backgroundColor: '#ffffff',
    padding: 25,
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
    lineHeight: 15,
    textAlign: 'center',
    color: 'rgb(9, 51, 82)',
  },
});

const FinalCarInsuranceBits = ({goToStep}) => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const [expireString, setExpireString] = useState('');
  const {
    objectId,
    productType,
    registrationNumber,
    vehicleDetails,
    policyNumber,
    policyExpiryDate,
    insuranceProvider, //= {},
  } = useSelector(state => getAddCarInsuranceDateReselector(state));
  console.log('Object id <>');
  console.log(objectId);
  // const {imageUrl = ''} = insuranceProvider;

  useEffect(() => {
    checkPolicyExpireDate();
  }, []);

  const goToDashboard = () => {
    dispatch({
      type: RESET_CAR_INSURANCE_DATA,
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

  const addAnotherCar = () => {
    dispatch({
      type: RESET_CAR_INSURANCE_DATA,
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

  const seeYourDeals = () => {
    dispatch({
      type: RESET_CAR_INSURANCE_DATA,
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

  const checkPolicyExpireDate = () => {
    const isToday = moment(policyExpiryDate).isSame(moment(), 'day');

    if (isToday) {
      setExpireString('Vehicle insurance expires today');
      return null;
    }
  };

  const imgPath = POLICIES_COLOR_SCHEMA[0]?.subCategory[productType]?.imagePath ??
      '';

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
        <View
            style={[
              styles.insuranceTile,
              expireString !== '' ?
                  {borderColor: '#DB4747', borderWidth: 2} :
                  {},
            ]}
        >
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
              {
                imgPath != '' && <Image source={imgPath} style={[
                  globalStyles.mr10,
                  {width: 75, height: 75}]} resizeMode="contain"/>
              }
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
                    text={'See our Car Insurance Deals'}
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
              buttonStyle={[globalStyles.mt15, globalStyles.w90]}
              disabled={false}
              outline={true}
              onPress={goToDashboard}
          />
        </View>
        <Pressable
            style={[globalStyles.mt20, globalStyles.mb50]}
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

FinalCarInsuranceBits.propTypes = {
  goToStep: PropTypes.func,
};

export {FinalCarInsuranceBits};

