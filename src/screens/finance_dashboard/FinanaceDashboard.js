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
import FinanceHeader_Square_Bottom
  from '../../../asserts/Images/Insurances/Finances/Finance-Header.png';
import fixedBondsNew
  from '../../../asserts/Images/Insurances/Finances/fixedBondsNew.png';
import ISA from '../../../asserts/Images/Insurances/Finances/ISA24New.png';
import IncomeProtectionNew
  from '../../../asserts/Images/Insurances/Finances/IncomeProtectionNew.png';
import PaymentProtectionNew
  from '../../../asserts/Images/Insurances/Finances/PaymentProtectionNew.png';
import PensionsNew
  from '../../../asserts/Images/Insurances/Finances/PensionsNew.png';
import SickPayNew
  from '../../../asserts/Images/Insurances/Finances/SickPayNew.png';

const FinanaceDashboard = () => {
  return (
      <ScrollView style={globalStyles.containerColor}>
        <StatusBar
            barStyle="light-content"
            backgroundColor="transparent"
            translucent={true}
        />
        <ImageBackground
            source={FinanceHeader_Square_Bottom}
            style={{aspectRatio: 2}}
            imageStyle={{
              height: 200,
              // borderBottomLeftRadius: 40,
              // borderBottomRightRadius: 40,
              marginTop: -1,
            }}
        />
        <Text style={styles.titleText}>Financial documents</Text>
        <Text style={styles.subTitleText}>List of Financial documents you can
          add on this app</Text>
        <View style={styles.subCategoryContainer}>
          <Pressable style={styles.subCategoryView}>
            <Image source={fixedBondsNew} style={styles.categoryImg}/>
            <Text style={styles.subCategoryTitle}>Fixed bonds</Text>
            <FontAwesome name="angle-right" size={20}
                         style={styles.arrowRight}/>
          </Pressable>
          <View style={styles.borderView}/>
          <Pressable style={styles.subCategoryView}>
            <Image source={ISA} style={styles.categoryImg}/>
            <Text style={styles.subCategoryTitle}>ISA</Text>
            <FontAwesome name="angle-right" size={20}
                         style={styles.arrowRight}/>
          </Pressable>
          <View style={styles.borderView}/>
          <Pressable style={styles.subCategoryView}>
            <Image source={IncomeProtectionNew} style={styles.categoryImg}/>
            <Text style={styles.subCategoryTitle}>Income Protection</Text>
            <FontAwesome name="angle-right" size={20}
                         style={styles.arrowRight}/>
          </Pressable>
          <View style={styles.borderView}/>
          <Pressable style={styles.subCategoryView}>
            <Image source={PaymentProtectionNew} style={styles.categoryImg}/>
            <Text style={styles.subCategoryTitle}>Payment Protection</Text>
            <FontAwesome name="angle-right" size={20}
                         style={styles.arrowRight}/>
          </Pressable>
          <View style={styles.borderView}/>
          <Pressable style={styles.subCategoryView}>
            <Image source={PensionsNew} style={styles.categoryImg}/>
            <Text style={styles.subCategoryTitle}>Pensions</Text>
            <FontAwesome name="angle-right" size={20}
                         style={styles.arrowRight}/>
          </Pressable>
          <View style={styles.borderView}/>
          <Pressable style={styles.subCategoryView}>
            <Image source={SickPayNew} style={styles.categoryImg}/>
            <Text style={styles.subCategoryTitle}>Sick Pay</Text>
            <FontAwesome name="angle-right" size={20}
                         style={styles.arrowRight}/>
          </Pressable>
        </View>
      </ScrollView>
  );
};

const styles = StyleSheet.create({
  titleText: {
    fontFamily: GLOBAL_FONT_FAMILY.Bold,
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
    backgroundColor: 'rgb(232, 248, 221)',//'rgb(241, 245, 247)',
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
    color: 'rgb(117, 151, 168)',
  },
  categoryImg: {
    width: 25,
    height: 25,
    resizeMode: 'contain',
  },
});
export {FinanaceDashboard};
