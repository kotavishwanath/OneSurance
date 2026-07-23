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
import BusinessHeader_Square_Bottom
  from '../../../asserts/Images/BusinessHeader_Square_Bottom.png';
import clarity_first_aid_kit_line
  from '../../../asserts/Images/icons/BusinessInsurances/Public/clarity_first_aid_kit_line.png';

const BusinessInsurancesDashboard = () => {
  return (
      <ScrollView style={globalStyles.containerColor}>
        <StatusBar
            barStyle="light-content"
            backgroundColor="transparent"
            translucent={true}
        />
        <ImageBackground
            source={BusinessHeader_Square_Bottom}
            style={{aspectRatio: 2}}
            imageStyle={{
              height: 200,
              // borderBottomLeftRadius: 40,
              // borderBottomRightRadius: 40,
              marginTop: -1,
            }}
        />
        <Text style={styles.titleText}>Business insurances</Text>
        <Text style={styles.subTitleText}>List of Business insurances you can
          add on this app</Text>
        <View style={styles.subCategoryContainer}>
          <Pressable style={styles.subCategoryView}>
            <Image source={clarity_first_aid_kit_line}/>
            <Text style={styles.subCategoryTitle}>Employee liability</Text>
            <FontAwesome name="angle-right" size={20}
                         style={styles.arrowRight}/>
          </Pressable>
          <View style={styles.borderView}/>
          <Pressable style={styles.subCategoryView}>
            <Image source={clarity_first_aid_kit_line}/>
            <Text style={styles.subCategoryTitle}>Indemnity</Text>
            <FontAwesome name="angle-right" size={20}
                         style={styles.arrowRight}/>
          </Pressable>
          <View style={styles.borderView}/>
          <Pressable style={styles.subCategoryView}>
            <Image source={clarity_first_aid_kit_line}/>
            <Text style={styles.subCategoryTitle}>Public liability</Text>
            <FontAwesome name="angle-right" size={20}
                         style={styles.arrowRight}/>
          </Pressable>
          <View style={styles.borderView}/>
          {/* <Pressable style={styles.subCategoryView}>
            <Image source={clarity_first_aid_kit_line}/>
            <Text style={styles.subCategoryTitle}>Gas & Electricity</Text>
            <FontAwesome name='angle-right' size={20}
                         style={styles.arrowRight}/>
          </Pressable>
          <View style={styles.borderView}/> */}
          <Pressable style={styles.subCategoryView}>
            <Image source={clarity_first_aid_kit_line}/>
            <Text style={styles.subCategoryTitle}>Tenancy </Text>
            <FontAwesome name="angle-right" size={20}
                         style={styles.arrowRight}/>
          </Pressable>
          {/* <View style={styles.borderView}/>
          <Pressable style={styles.subCategoryView}>
            <Image source={clarity_first_aid_kit_line}/>
            <Text style={styles.subCategoryTitle}>Broadband</Text>
            <FontAwesome name='angle-right' size={20}
                         style={styles.arrowRight}/>
          </Pressable> */}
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
    marginRight: 40,
    color: '#ffffff',
  },
  subCategoryContainer: {
    backgroundColor: 'rgb(226, 242, 244)',//'rgb(235, 247, 247)',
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
    color: 'rgb(53, 187, 202)',
  },
});
export {BusinessInsurancesDashboard};
