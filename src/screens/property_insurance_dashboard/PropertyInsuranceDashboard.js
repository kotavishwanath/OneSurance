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
import PropertyHeader_Square_Bottom
  from '../../../asserts/Images/Insurances/PropertyInsurances/Properties-Header.png';
import bx_bx_home_smile
  from '../../../asserts/Images/Insurances/PropertyInsurances/HomeInsurance.png';
import la_house_damage_solid
  from '../../../asserts/Images/Insurances/PropertyInsurances/MortgageInsurance.png';
import ic_outline_home_work
  from '../../../asserts/Images/Insurances/PropertyInsurances/MortgageInformation.png';

const PropertyInsuranceDashboard = ({navigation}) => {
  const homeInsuranceClicked = () => {
    navigation.navigate('AddHomeInsurance', {
      addPolicy: 'addingNewPolicy',
    });
  };

  const mortgageInformationClicked = () => {
    navigation.navigate('AddMortgageInformation', {
      addPolicy: 'addingNewPolicy',
    });
  };

  const HomeEmergencyClicked = () => {
    navigation.navigate('AddHomeEmergency', {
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
            source={PropertyHeader_Square_Bottom}
            style={{aspectRatio: 2}}
            imageStyle={{
              height: 200,
              marginTop: -1,
              // borderBottomLeftRadius: 40,
              // borderBottomRightRadius: 40,
              // marginTop: -1,
            }}
        />
        <Text style={styles.titleText}>Property insurances</Text>
        <Text style={styles.subTitleText}>Please select a Property insurance
          type you would like to add</Text>
        <View style={styles.subCategoryContainer}>
          <Pressable style={styles.subCategoryView}
                     onPress={HomeEmergencyClicked}>
            <Image source={la_house_damage_solid} style={styles.categoryImg}/>
            <Text style={styles.subCategoryTitle}>Home emergency
              insurance</Text>
            <FontAwesome name="angle-right" size={20}
                         style={styles.arrowRight}/>
          </Pressable>
          <View style={styles.borderView}/>
          <Pressable style={styles.subCategoryView}
                     onPress={homeInsuranceClicked}>
            <Image source={bx_bx_home_smile} style={styles.categoryImg}/>
            <Text style={styles.subCategoryTitle}>Home insurance</Text>
            <FontAwesome name="angle-right" size={20}
                         style={styles.arrowRight}/>
          </Pressable>
          <View style={styles.borderView}/>
          <Pressable style={styles.subCategoryView}
                     onPress={mortgageInformationClicked}>
            <Image source={ic_outline_home_work} style={styles.categoryImg}/>
            <Text style={styles.subCategoryTitle}>Mortage information</Text>
            <FontAwesome name="angle-right" size={20}
                         style={styles.arrowRight}/>
          </Pressable>
          <View style={styles.borderView}/>
          {/* <Pressable style={styles.subCategoryView}>
            <Image source={uil_house_user} style={styles.categoryImg}/>
            <Text style={styles.subCategoryTitle}>Landlord insurance</Text>
            <FontAwesome name='angle-right' size={20}
                         style={styles.arrowRight}/>
          </Pressable>
          <View style={styles.borderView}/>
          <Pressable style={styles.subCategoryView}>
            <Image source={cil_animal} style={styles.categoryImg}/>
            <Text style={styles.subCategoryTitle}>Pet Insurance </Text>
            <FontAwesome name='angle-right' size={20}
                         style={styles.arrowRight}/>
          </Pressable> */}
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
    backgroundColor: 'rgb(243, 228, 229)',//'rgb(250, 243, 246)',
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
  arrowRight: {
    color: 'rgb(130, 103, 111)',
  },
  categoryImg: {
    width: 25,
    height: 25,
    resizeMode: 'contain',
  },
});
export {PropertyInsuranceDashboard};
