import React from 'react';
import {
  Image,
  ImageBackground,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import {GLOBAL_FONT_FAMILY} from '../../helpers/utils';
import {globalStyles} from '../../helpers/globalStyles';
import MotoringBG
  from '../../../asserts/Images/Insurances/MotorInsurances/Motor-Header.png';
import ion_car_sport_outline
  from '../../../asserts/Images/Insurances/MotorInsurances/CarInsurance.png';
import ph_medal_light
  from '../../../asserts/Images/Insurances/MotorInsurances/ExtendedWarranty.png';
import ri_thumb_up_line
  from '../../../asserts/Images/Insurances/MotorInsurances/GapInsurance.png';
import la_tools_solid
  from '../../../asserts/Images/Insurances/MotorInsurances/EmergencyAssistance.png';

const MotorInsuranceDashboard = ({navigation}) => {
  const addCarInsuranceClicked = () => {
    navigation.navigate('AddCarInsurance', {
      addPolicy: 'addingNewPolicy',
    });
  };

  const addBikeInsuranceClicked = () => {
    navigation.navigate('AddBikeInsurance');
  };

  const addRecoveryPolicyClicked = () => {
    navigation.navigate('AddRecoveryPolicy', {
      addPolicy: 'addingNewPolicy',
    });
  };

  const addGapInsuranceclicked = () => {
    navigation.navigate('AddGapInsurance', {
      addPolicy: 'addingNewPolicy',
    });
  };

  const addWarrantyInsuranceClicked = () => {
    navigation.navigate('AddWarrantyInsurance', {
      addPolicy: 'addingNewPolicy',
    });
  };

  return (
      <ScrollView style={globalStyles.containerColor}>
        <StatusBar
            barStyle="light-content"
            backgroundColor="transparent"
            translucent={true}
        />
        <ImageBackground
            source={MotoringBG}
            style={{aspectRatio: 2}}
            imageStyle={{
              height: 200,
              // borderBottomLeftRadius: 40,
              // borderBottomRightRadius: 40,
            }}
        />
        <Text style={styles.titleText}>Motor insurances</Text>
        <Text style={styles.subTitleText}>Please select a Motor insurance type
          you would like to add</Text>
        <View style={styles.subCategoryContainer}>
          {/* <Pressable style={styles.subCategoryView}>
            <Image source={ion_boat_outline} style={styles.categoryImg}/>
            <Text style={styles.subCategoryTitle}>Boat insurance</Text>
            <FontAwesome name='angle-right' size={20}
                         style={{color: 'rgb(153, 122, 193)'}}/>
          </Pressable>
          <View style={styles.borderView}/> */}
          {/* <Pressable style={styles.subCategoryView}
                     onPress={addCarInsuranceClicked}>
            <Image source={ion_car_sport_outline} style={styles.categoryImg}/>
            <Text style={styles.subCategoryTitle}>Vehicle Insurance</Text>
            <FontAwesome name='angle-right' size={20}
                         style={{color: 'rgb(153, 122, 193)'}}/>
          </Pressable>
          <View style={styles.borderView}/> */}
          {/* <Pressable style={styles.subCategoryView}>
            <Image source={clarity_caravan_line} style={styles.categoryImg}/>
            <Text style={styles.subCategoryTitle}>Caravan insurance</Text>
            <FontAwesome name='angle-right' size={20}
                         style={{color: 'rgb(153, 122, 193)'}}/>
          </Pressable>
          <View style={styles.borderView}/>
          <Pressable style={styles.subCategoryView}>
            <Image source={ic_outline_electric_car} style={styles.categoryImg}/>
            <Text style={styles.subCategoryTitle}>Electric car insurance</Text>
            <FontAwesome name='angle-right' size={20}
                         style={{color: 'rgb(153, 122, 193)'}}/>
          </Pressable>
          <View style={styles.borderView}/> */}
          <Pressable style={styles.subCategoryView}
                     onPress={addWarrantyInsuranceClicked}>
            <Image source={ph_medal_light} style={styles.categoryImg}/>
            <Text style={styles.subCategoryTitle}>Add Extended Warranty</Text>
            <FontAwesome name="angle-right" size={20}
                         style={{color: 'rgb(153, 122, 193)'}}/>
          </Pressable>
          <View style={styles.borderView}/>
          <Pressable style={styles.subCategoryView}
                     onPress={addGapInsuranceclicked}>
            <Image source={ri_thumb_up_line} style={styles.categoryImg}/>
            <Text style={styles.subCategoryTitle}>Gap insurance</Text>
            <FontAwesome name="angle-right" size={20}
                         style={{color: 'rgb(153, 122, 193)'}}/>
          </Pressable>
          <View style={styles.borderView}/>
          {/* <Pressable style={styles.subCategoryView}
                     onPress={addBikeInsuranceClicked}>
            <Image source={ri_motorbike_line} style={styles.categoryImg}/>
            <Text style={styles.subCategoryTitle}>Motor bike insurance</Text>
            <FontAwesome name='angle-right' size={20}
                         style={{color: 'rgb(153, 122, 193)'}}/>
          </Pressable>
          <View style={styles.borderView}/> */}
          {/* <Pressable style={styles.subCategoryView}>
            <Image source={ion_car_sport_outline} style={styles.categoryImg}/>
            <Text style={styles.subCategoryTitle}>Multi Vehicle Insurance</Text>
            <FontAwesome name='angle-right' size={20}
                         style={{color: 'rgb(153, 122, 193)'}}/>
          </Pressable>
          <View style={styles.borderView}/> */}
          <Pressable style={styles.subCategoryView}
                     onPress={addRecoveryPolicyClicked}>
            <Image source={la_tools_solid} style={styles.categoryImg}/>
            <Text style={styles.subCategoryTitle}>Roadside recovery</Text>
            <FontAwesome name="angle-right" size={20}
                         style={{color: 'rgb(153, 122, 193)'}}/>
          </Pressable>
          <View style={styles.borderView}/>
          {/* <Pressable style={styles.subCategoryView}>
            <Image source={ic_round_card_travel} style={styles.categoryImg}/>
            <Text style={styles.subCategoryTitle}>Travel insurance</Text>
            <FontAwesome name='angle-right' size={20}
                         style={{color: 'rgb(153, 122, 193)'}}/>
          </Pressable>
          <View style={styles.borderView}/> */}
          {/* <Pressable style={styles.subCategoryView}>
            <Image source={la_shuttle_van_solid} style={styles.categoryImg}/>
            <Text style={styles.subCategoryTitle}>Van insurance</Text>
            <FontAwesome name='angle-right' size={20}
                         style={{color: 'rgb(153, 122, 193)'}}/>
          </Pressable> */}
          <Pressable style={styles.subCategoryView}
                     onPress={addCarInsuranceClicked}>
            <Image source={ion_car_sport_outline} style={styles.categoryImg}/>
            <Text style={styles.subCategoryTitle}>Vehicle insurance</Text>
            <FontAwesome name="angle-right" size={20}
                         style={{color: 'rgb(153, 122, 193)'}}/>
          </Pressable>
          <View style={styles.borderView}/>
        </View>
      </ScrollView>
  );
};

const styles = StyleSheet.create({
  titleText: {
    fontFamily: GLOBAL_FONT_FAMILY.HEADING.Bold,
    fontSize: 26,
    marginTop: -170,
    color: '#ffffff',
    marginLeft: 18,
  },
  subTitleText: {
    marginTop: 12,
    marginLeft: 18,
    fontFamily: GLOBAL_FONT_FAMILY.Medium,
    fontSize: 16,
    marginRight: 90,
    color: '#ffffff',
  },
  subCategoryContainer: {
    backgroundColor: 'rgb(242, 235, 250)',//'rgb(248, 242, 255)',
    borderRadius: 6,
    marginTop: 40,
    marginHorizontal: 18,
  },
  subCategoryView: {
    flexDirection: 'row',
    marginHorizontal: 22,
    marginVertical: 18,
    alignItems: 'center',
  },
  borderView: {
    height: 1,
    backgroundColor: '#ffffff',
  },
  subCategoryTitle: {
    flex: 1,
    fontFamily: GLOBAL_FONT_FAMILY.Medium,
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

export {MotorInsuranceDashboard};
