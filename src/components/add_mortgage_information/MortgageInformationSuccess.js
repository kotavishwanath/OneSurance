import React, {useEffect, useState} from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {Button} from '../../components';
import {
  checkExpiryInAWeek,
  GLOBAL_FONT_FAMILY,
  parseDate,
} from '../../helpers/utils';
import {globalStyles} from '../../helpers/globalStyles';
import correct
  from '../../../asserts/Images/icons/Correct/iOS-Tick-Icon_Big.png';
import MortgageInformation
  from '../../../asserts/Images/Insurances/PropertyInsurances/MortgageInformation.png';
import {useDispatch, useSelector} from 'react-redux';
import moment from 'moment';
import {CommonActions, useNavigation} from '@react-navigation/native';
import {RESET_MORTGAGE_INSURANCE_DATA} from '../../redux/actions/types';

const MortgageInformationSuccess = ({goToStep}) => {
  const [expireString, setExpireString] = useState('');
  const {
    objectId,
    address,
    policyNumber,
    expireDate,
    insuranceProvider,
  } = useSelector(state => state.addMortgageInformation);
  const dispatch = useDispatch();
  const navigation = useNavigation();

  useEffect(() => {
    checkPolicyExpireDate();
  }, []);

  const goToDashboard = () => {
    dispatch({
      type: RESET_MORTGAGE_INSURANCE_DATA,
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

  const seeYourDeals = () => {
    dispatch({
      type: RESET_MORTGAGE_INSURANCE_DATA,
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

  const addAnotherMortgageInsurance = () => {
    dispatch({
      type: RESET_MORTGAGE_INSURANCE_DATA,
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
    const isToday = moment(expireDate).isSame(moment(), 'day');

    if (isToday) {
      setExpireString('Mortgage information expires today');
      return null;
    }
  };

  const weekExpiry = checkExpiryInAWeek(expireDate, objectId);

  return (
      <ScrollView contentContainerStyle={styles.acs}>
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
          expireString !== '' ? {borderColor: 'red', borderWidth: 2} : {},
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
                number:{policyNumber}</Text>
              <Text
                  style={styles.insurerInfoText}>Expires: {expireDate ===
              null ? '' : parseDate(expireDate)}</Text>
            </View>
          </View>
          <View style={styles.dividerView}/>
          <View style={styles.viewOne}>
            <View style={styles.carDetailsView}>
              <Image
                  source={MortgageInformation}
                  style={{height: 65, width: 65}}
                  resizeMode="contain"
              />
            </View>
            <View style={globalStyles.fl1}>
              <Text style={styles.carModelText}>{address}</Text>
              <Text style={styles.carDetailsText}>Mortgage information</Text>
            </View>
          </View>
        </View>
        {
          weekExpiry && (
              <View style={[globalStyles.mt25, {width: '100%'}]}>
                <Button
                    text={'See our Mortgage Information Deals'}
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
            onPress={addAnotherMortgageInsurance}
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
    fontFamily: GLOBAL_FONT_FAMILY.HEADING.Medium,
    fontSize: 18,
    lineHeight: 26,
    color: '#222222',
    textAlign: 'center',
    marginVertical: 20,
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

export {MortgageInformationSuccess};
