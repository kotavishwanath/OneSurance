import React from 'react';
import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
import {useSelector} from 'react-redux';
import PropTypes from 'prop-types';
import {B, Button, P} from '../..';
import {
  getInsuranceDisplayName,
  GLOBAL_FONT_FAMILY,
  POLICIES_COLOR_SCHEMA,
} from '../../../helpers/utils';
import {globalStyles} from '../../../helpers/globalStyles';
import {useNavigation} from '@react-navigation/native';

const styles = StyleSheet.create({
  aist: {
    marginTop: 25,
  },
  aistHeading: {
    fontFamily: GLOBAL_FONT_FAMILY.HEADING.Medium,
    fontSize: 18,
    lineHeight: 22,
    color: 'rgb(34, 34, 34)',
  },
  aistCarDetails: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    padding: 25,
    marginTop: 15,
    marginBottom: 25,
    borderRadius: 8,
    overflow: 'hidden',
  },
  aistCarDetailsLeft: {
    width: 115,
    alignItems: 'center',
  },
  aistCarDetailsRight: {
    flex: 1,
    flexDirection: 'column',
  },
  aistCarName: {
    fontFamily: GLOBAL_FONT_FAMILY.Medium,
    fontSize: 15,
    lineHeight: 24,
    color: '#000000',
  },
  aistCarType: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 15,
    lineHeight: 19,
    color: '#000000',
  },
  aistCarMotTax: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 13,
    lineHeight: 20,
    color: '#000000',
  },
  aistWrongCar: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 15,
    lineHeight: 24,
    // color: '#019ae8',
    marginTop: 25,
  },
  aistButton: {
    width: '100%',
    alignSelf: 'center',
    // marginTop: 30,
  },
  aistAnchorText: {
    fontFamily: GLOBAL_FONT_FAMILY.SemiBold,
    fontSize: 15,
    lineHeight: 24,
    // color: Platform.OS === 'ios' ? '#019ae8' : '#8660a5',
    color: 'rgb(9, 51, 82)',
    textAlign: 'left',
    marginTop: 22,
    marginBottom: 0,
  },
});

const StepTwo = ({onNext, goToStep}) => {
  const navigation = useNavigation();
  const {productType, vehicleDetails, registrationNumber} = useSelector(
      state => state.addCarInsurance);

  const {
    make,
    yearOfManufacture,
    fuelType,
    Transmission,
    DoorPlanLiteral,
    colour,
    NextMotDueDate,
    taxDueDate,
    motExpiryDate,
  } = vehicleDetails;

  const handleBack = () => {
    // goToStep(1);
    navigation.goBack();
  };

  const imgPath = POLICIES_COLOR_SCHEMA[0].subCategory[productType].imagePath;

  return (
      <View style={styles.aist}>
        <Text style={styles.aistHeading}>Your {getInsuranceDisplayName(
            productType)} Details</Text>
        <View style={styles.aistCarDetails}>
          <View style={styles.aistCarDetailsLeft}>
            {/* <Icon
                name='ios-car-sport-outline'
                size={75}
                style={globalStyles.mr10}
                color="#666666"
            /> */}
            <Image source={imgPath}
                   style={[globalStyles.mr10, {width: 75, height: 75}]}
                   resizeMode="contain"/>
          </View>
          <View style={styles.aistCarDetailsRight}>
            <Text style={styles.aistCarName}>{make} <P fontSize={12}
                                                       color={'gray'}>({registrationNumber})</P></Text>
            <Text
                style={styles.aistCarType}>{yearOfManufacture} {fuelType} {Transmission} {DoorPlanLiteral}</Text>
            <Text
                style={[
                  styles.aistCarMotTax,
                  globalStyles.mt15,
                ]}
            ><B fontSize={13}>MOT:</B> Expires on {NextMotDueDate}</Text>
            <Text style={styles.aistCarMotTax}><B fontSize={13}>Tax:</B> Expires
              on {taxDueDate}</Text>
            <Pressable onPress={handleBack}>
              <Text style={styles.aistAnchorText}>Not the
                right {getInsuranceDisplayName(productType)}?</Text>
            </Pressable>
          </View>
        </View>
        <Button
            text="Continue to Policy Details"
            onPress={onNext}
            buttonStyle={styles.aistButton}
        />
      </View>
  );
};

StepTwo.propTypes = {
  onNext: PropTypes.func,
  goToStep: PropTypes.func,
};

export {StepTwo};
