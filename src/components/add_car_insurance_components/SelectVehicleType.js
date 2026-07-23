import React from 'react';
import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import PropTypes from 'prop-types';
import {GLOBAL_FONT_FAMILY} from '../../helpers/utils';
import {Button} from '..';
import {globalStyles} from '../../helpers/globalStyles';
import ion_car_sport_outline
  from '../../../asserts/Images/Insurances/MotorInsurances/CarInsurance.png';
import ri_motorbike_line
  from '../../../asserts/Images/Insurances/MotorInsurances/MotorcycleInsurance.png';
import ion_boat_outline
  from '../../../asserts/Images/Insurances/MotorInsurances/BoatInsurance.png';
import clarity_caravan_line
  from '../../../asserts/Images/Insurances/MotorInsurances/CaravanInsurance.png';
import ic_outline_electric_car
  from '../../../asserts/Images/Insurances/MotorInsurances/heavyVehicle.png';
import la_shuttle_van_solid
  from '../../../asserts/Images/Insurances/MotorInsurances/VanInsurance.png';
import {UPDATE_CAR_INSURANCE_PRODUCT_TYPE} from '../../redux/actions/types';

const SelectVehicleType = ({onNext}) => {
  const {productType} = useSelector(state => state.addCarInsurance);
  const dispatch = useDispatch();

  const handleProductTypeChange = productType => {
    dispatch({
      type: UPDATE_CAR_INSURANCE_PRODUCT_TYPE,
      payload: productType,
    });
  };

  const isButtonDisabled = productType === '';

  return (
      <View style={styles.mainContainer}>
        <Text style={styles.aistHeading}>Select your Vehicle type</Text>
        <View style={styles.subCategoryContainer}>
          <Pressable style={styles.subCategoryView}
                     onPress={() => handleProductTypeChange('Boat')}>
            <Image source={ion_boat_outline} style={styles.categoryImg}/>
            <Text style={styles.subCategoryTitle}>Boat insurance</Text>
            <View style={styles.radio}>
              {
                productType === 'Boat' && (
                    <View style={styles.radioFilled}/>
                )
              }
            </View>
          </Pressable>
          <View style={styles.borderView}/>
          <Pressable style={styles.subCategoryView}
                     onPress={() => handleProductTypeChange('Car')}>
            <Image source={ion_car_sport_outline} style={styles.categoryImg}/>
            <Text style={styles.subCategoryTitle}>Car insurance</Text>
            <View style={styles.radio}>
              {
                productType === 'Car' && (
                    <View style={styles.radioFilled}/>
                )
              }
            </View>
          </Pressable>
          <View style={styles.borderView}/>
          <Pressable style={styles.subCategoryView}
                     onPress={() => handleProductTypeChange('Caravan')}>
            <Image source={clarity_caravan_line} style={styles.categoryImg}/>
            <Text style={styles.subCategoryTitle}>Caravan insurance</Text>
            <View style={styles.radio}>
              {
                productType === 'Caravan' && (
                    <View style={styles.radioFilled}/>
                )
              }
            </View>
          </Pressable>
          <View style={styles.borderView}/>
          {/* <Pressable style={styles.subCategoryView}
                     onPress={() => handleProductTypeChange('ElectricCar')}>
            <Image source={ic_outline_electric_car} style={styles.categoryImg}/>
            <Text style={styles.subCategoryTitle}>Electric car insurance</Text>
            <View style={styles.radio}>
              {
                productType === 'ElectricCar' && (
                    <View style={styles.radioFilled}/>
                )
              }
            </View>
          </Pressable>
          <View style={styles.borderView}/> */}
          <Pressable style={styles.subCategoryView}
                     onPress={() => handleProductTypeChange('HeavyVehicle')}>
            <Image source={ic_outline_electric_car} style={styles.categoryImg}/>
            <Text style={styles.subCategoryTitle}>Heavy vehicle insurance</Text>
            <View style={styles.radio}>
              {
                productType === 'HeavyVehicle' && (
                    <View style={styles.radioFilled}/>
                )
              }
            </View>
          </Pressable>
          <View style={styles.borderView}/>
          <Pressable style={styles.subCategoryView}
                     onPress={() => handleProductTypeChange('Motorbike')}>
            <Image source={ri_motorbike_line} style={styles.categoryImg}/>
            <Text style={styles.subCategoryTitle}>Motor bike insurance</Text>
            <View style={styles.radio}>
              {
                productType === 'Motorbike' && (
                    <View style={styles.radioFilled}/>
                )
              }
            </View>
          </Pressable>
          <View style={styles.borderView}/>
          <Pressable style={styles.subCategoryView}
                     onPress={() => handleProductTypeChange('Van')}>
            <Image source={la_shuttle_van_solid} style={styles.categoryImg}/>
            <Text style={styles.subCategoryTitle}>Van insurance</Text>
            <View style={styles.radio}>
              {
                productType === 'Van' && (
                    <View style={styles.radioFilled}/>
                )
              }
            </View>
          </Pressable>
        </View>
        <Button
            text={'Continue'}
            buttonStyle={globalStyles.mt30}
            disabled={isButtonDisabled}
            onPress={onNext}
        />
      </View>

  );
};

const styles = StyleSheet.create({
  mainContainer: {
    marginTop: 40,
    backgroundColor: 'rgb(245, 246, 251)',
  },
  aistHeading: {
    fontFamily: GLOBAL_FONT_FAMILY.HEADING.Medium,
    fontSize: 18,
    lineHeight: 22,
    color: 'rgb(34,34,34)',
    marginBottom: 20,
  },
  radioEmpty: {
    borderBottomWidth: 0.5,
    borderBottomColor: '#cccccc',
  },
  radio: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 20,
    height: 20,
    borderWidth: 1.5,
    borderColor: '#019ae8',
    borderRadius: 10,
    marginRight: 15,
    // padding: 4,
    marginLeft: 28,
  },
  radioFilled: {
    width: 12,
    height: 12,
    backgroundColor: '#019ae8',
    borderRadius: 6,
  },
  manualEntry: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 15,
    lineHeight: 15,
    marginTop: 16,
    color: 'rgb(1,154,232)',
  },
  selectVechile: {
    flexDirection: 'row',
  },
  subCategoryContainer: {
    backgroundColor: 'rgb(255, 255, 255)',//'rgb(248, 242, 255)',
    borderRadius: 6,
    // marginTop: 40,
    // marginHorizontal: 18,
  },
  subCategoryView: {
    flexDirection: 'row',
    marginHorizontal: 22,
    marginVertical: 18,
    alignItems: 'center',
  },
  borderView: {
    height: 1,
    backgroundColor: 'rgb(245, 246, 251)',
  },
  subCategoryTitle: {
    flex: 1,
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 16,
    lineHeight: 24,
    color: 'rgb(51, 51, 51)',
    paddingLeft: 21,
  },
  categoryImg: {
    width: 25,
    height: 25,
    resizeMode: 'contain',
  },
});

SelectVehicleType.propTypes = {
  onNext: PropTypes.func,
};

export {SelectVehicleType};
