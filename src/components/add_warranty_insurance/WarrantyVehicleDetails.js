import React from 'react';
import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
import {useSelector} from 'react-redux';
import {B, Button, P} from '..';
import {GLOBAL_FONT_FAMILY} from '../../helpers/utils';
import {globalStyles} from '../../helpers/globalStyles';
import ri_motorbike_line
  from '../../../asserts/Images/Insurances/MotorInsurances/ExtendedWarranty.png';

const WarrantyVehicleDetails = ({onNext, goToStep}) => {
  console.log("Step 2", useSelector(state => state.addWarrantyInsurance));
  const {vehicleDetails} = useSelector(state => state.addWarrantyInsurance);
// ClassificationDetails   vehicleDetails
  const {
    make, //VehicleRegistration - Make
    yearOfManufacture, //VehicleRegistration - YearOfManufacture 
    fuelType, //VehicleRegistration - FuelType
    Transmission, //SmmtDetails - Transmission
    DoorPlanLiteral, //VehicleRegistration - DoorPlanLiteral
    colour, //VehicleRegistration - Colour
    NextMotDueDate,
    taxDueDate, // Need to be removed as it is not available
    motExpiryDate, //motExpiryDate this is not available => NextMotDueDate
    engineCapacity,
  } = vehicleDetails;

  const handleBack = () => {
    goToStep(1);
  };
  // const {ve} = state => state.addBikeInsurance.modelDetails;
  return (
      <View style={styles.aist}>
        <Text style={styles.aistHeading}>Your Vehicle details</Text>
        <View style={styles.aistCarDetails}>
          <View style={styles.aistCarDetailsLeft}>
            {/* <Icon
                name= 'motorbike'
                size={75}
                style={globalStyles.mr10}
                color="#666666"
            /> */}
            <Image source={ri_motorbike_line}
                   style={[globalStyles.mr10, {width: 75, height: 75}]}
                   resizeMode="contain"/>
          </View>
          <View style={styles.aistCarDetailsRight}>
            <Text style={styles.aistCarName}>{make} <P fontSize={12}
                                                       color={'gray'}>({colour})</P></Text>
            <Text
                style={styles.aistCarType}>{yearOfManufacture} {fuelType} {engineCapacity}L {Transmission} {DoorPlanLiteral}</Text>
            <Text
                style={[
                  styles.aistCarMotTax,
                  globalStyles.mt15,
                ]}
            ><B fontSize={13}>MOT:</B> Expires on {NextMotDueDate}</Text>
            <Text style={styles.aistCarMotTax}><B fontSize={13}>Tax:</B> Expires
              on {taxDueDate}</Text>
            <Pressable onPress={handleBack}>
              <Text style={styles.aistWrongCar}>Not
                the right vehicle?</Text>
              {/* <LinearTextGradient
                  style={styles.aistWrongCar}
                  colors={[
                  'rgba(9, 51, 82, 1)',
                  'rgba(104, 58, 111, 1)'
                  ]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 0, y: 1 }}
                >
                  <Text>Not the right bike?</Text>
                </LinearTextGradient> */}
            </Pressable>
          </View>
        </View>
        <Button
            text="Contine to Policy Details"
            onPress={onNext}
            buttonStyle={styles.aistButton}
        />
      </View>
  );
};

const styles = StyleSheet.create({
  aist: {
    marginTop: 40,
  },
  aistHeading: {
    fontFamily: GLOBAL_FONT_FAMILY.HEADING.Medium,
    fontSize: 20,
    lineHeight: 24,
    color: '#222222',
  },
  aistCarDetails: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    padding: 16,
    marginTop: 20,
    marginBottom: 15,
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
    fontFamily: GLOBAL_FONT_FAMILY.Medium,
    fontSize: 15,
    lineHeight: 24,
    color: '#rgb(9, 51, 92)',
    marginTop: 25,
  },
  aistButton: {
    width: '100%',
    alignSelf: 'center',
    marginTop: 25,
  },
});

export {WarrantyVehicleDetails};
