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
import UtilitiesHeader_Square_Bottom
  from '../../../asserts/Images/Insurances/Utilities/Utilities-Header.png';
import Broadband
  from '../../../asserts/Images/Insurances/Utilities/Broadband.png';
import GasElec
  from '../../../asserts/Images/Insurances/Utilities/GasElecNew.png';

const UtilityDashboard = ({navigation}) => {

  const GasAndElectricityBillsClicked = () => {
    navigation.navigate('AddGasElectricityBills', {
      addPolicy: 'addingNewPolicy',
    });
  };

  const BroadbandBillsClicked = () => {
    navigation.navigate('AddBroadbandBills', {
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
            source={UtilitiesHeader_Square_Bottom}
            style={{aspectRatio: 2}}
            imageStyle={{
              height: 200,
              // borderBottomLeftRadius: 40,
              // borderBottomRightRadius: 40,
              marginTop: -1,
            }}
        />
        <Text style={styles.titleText}>Utility Bills</Text>
        <Text style={styles.subTitleText}>Please select a Utility type you would
          like to add</Text>
        <View style={styles.subCategoryContainer}>
          <Pressable style={styles.subCategoryView}
                     onPress={GasAndElectricityBillsClicked}>
            <Image source={GasElec} style={styles.categoryImg}/>
            <Text style={styles.subCategoryTitle}>Gas & Electricity</Text>
            <FontAwesome name="angle-right" size={20}
                         style={styles.arrowRight}/>
          </Pressable>
          <View style={styles.borderView}/>
          <Pressable style={styles.subCategoryView}
                     onPress={BroadbandBillsClicked}>
            <Image source={Broadband} style={styles.categoryImg}/>
            <Text style={styles.subCategoryTitle}>TIP Bill</Text>
            <FontAwesome name="angle-right" size={20}
                         style={styles.arrowRight}/>
          </Pressable>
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
    backgroundColor: 'rgb(251, 240, 222)',//'rgb(255, 235, 231)',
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
    color: 'rgb(233, 118, 91)',
  },
  categoryImg: {
    width: 25,
    height: 25,
    resizeMode: 'contain',
  },
});
export {UtilityDashboard};
