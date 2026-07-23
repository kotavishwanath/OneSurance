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
import HealthHeader_Square_Bottom
  from '../../../asserts/Images/Insurances/HealthInsurances/Health-Header.png';
import mdi_bed_outline
  from '../../../asserts/Images//Insurances/HealthInsurances/CriticalIllness.png';
import clarity_first_aid_kit_line
  from '../../../asserts/Images/Insurances/HealthInsurances/HealthInsurance.png';

const HealthInsuranceDashboard = ({navigation}) => {
  const healthInsuranceClicked = () => {
    navigation.navigate('AddHealthInsurance', {
      addPolicy: 'addingNewPolicy',
    });
  };

  const criticalInsuranceClicked = () => {
    navigation.navigate('AddCriticalIllnessInsurance', {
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
            source={HealthHeader_Square_Bottom}
            style={{aspectRatio: 2}}
            imageStyle={{
              height: 200,
              // borderBottomLeftRadius: 40,
              // borderBottomRightRadius: 40,
              marginTop: -1,
            }}
        />
        <Text style={styles.titleText}>Health insurances</Text>
        <Text style={styles.subTitleText}>Please select a Health insurance type
          you would like to add</Text>
        <View style={styles.subCategoryContainer}>
          <Pressable style={styles.subCategoryView}
                     onPress={criticalInsuranceClicked}>
            <Image source={mdi_bed_outline} style={styles.categoryImg}/>
            <Text style={styles.subCategoryTitle}>Critical illness</Text>
            <FontAwesome name="angle-right" size={20}
                         style={styles.arrowRight}/>
          </Pressable>
          <View style={styles.borderView}/>
          <Pressable style={styles.subCategoryView}
                     onPress={healthInsuranceClicked}>
            <Image source={clarity_first_aid_kit_line}
                   style={styles.categoryImg}/>
            <Text style={styles.subCategoryTitle}>Health insurance</Text>
            <FontAwesome name="angle-right" size={20}
                         style={styles.arrowRight}/>
          </Pressable>
          <View style={styles.borderView}/>
          {/* <Pressable style={styles.subCategoryView}>
            <Image source={fa_gbp} style={styles.categoryImg}/>
            <Text style={styles.subCategoryTitle}>Income protection</Text>
            <FontAwesome name='angle-right' size={20}
                         style={styles.arrowRight}/>
          </Pressable>
          <View style={styles.borderView}/>
          <Pressable style={styles.subCategoryView}>
            <Image source={feather_life_buoy} style={styles.categoryImg}/>
            <Text style={styles.subCategoryTitle}>Life Insurance</Text>
            <FontAwesome name='angle-right' size={20}
                         style={styles.arrowRight}/>
          </Pressable>
          <View style={styles.borderView}/>
          <Pressable style={styles.subCategoryView}>
            <Image source={ic_outline_home_work} style={styles.categoryImg}/>
            <Text style={styles.subCategoryTitle}>Mortgage protection</Text>
            <FontAwesome name='angle-right' size={20}
                         style={styles.arrowRight}/>
          </Pressable>
          <View style={styles.borderView}/>
          <Pressable style={styles.subCategoryView}>
            <Image source={emojione_monotone_old_man}
                   style={styles.categoryImg}/>
            <Text style={styles.subCategoryTitle}>Over 50s</Text>
            <FontAwesome name='angle-right' size={20}
                         style={styles.arrowRight}/>
          </Pressable>
          <View style={styles.borderView}/>
          <Pressable style={styles.subCategoryView}>
            <Image source={ri_secure_payment_line} style={styles.categoryImg}/>
            <Text style={styles.subCategoryTitle}>Payment protection</Text>
            <FontAwesome name='angle-right' size={20}
                         style={styles.arrowRight}/>
          </Pressable>
          <View style={styles.borderView}/>
          <Pressable style={styles.subCategoryView}>
            <Image source={clarity_savings_line} style={styles.categoryImg}/>
            <Text style={styles.subCategoryTitle}>Pensions</Text>
            <FontAwesome name='angle-right' size={20}
                         style={styles.arrowRight}/>
          </Pressable>
          <View style={styles.borderView}/>
          <Pressable style={styles.subCategoryView}>
            <Image source={ic_outline_sick} style={styles.categoryImg}/>
            <Text style={styles.subCategoryTitle}>Sick Pay </Text>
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
    backgroundColor: 'rgb(232, 244, 253)',//'rgb(237, 247, 255)',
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
    color: 'rgb(97, 165, 215)',
  },
  categoryImg: {
    width: 25,
    height: 25,
    resizeMode: 'contain',
  },
});
export {HealthInsuranceDashboard};
