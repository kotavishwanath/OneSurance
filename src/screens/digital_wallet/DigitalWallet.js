import React, {useRef} from 'react';
import {
  Image,
  ImageBackground,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {GLOBAL_FONT_FAMILY} from '../../helpers/utils';
import {globalStyles} from '../../helpers/globalStyles';
import CategoryHeaderSquareBottom
  from '../../../asserts/Images/CategoryHeaderSquareBottom.png';
import Passport from '../../../asserts/Images/passport.png';
import DrivingLicense from '../../../asserts/Images/DrivingLicense.png';
import ChevronRight from '../../../asserts/Images/ChevronRight.png';
import {BottomPopup} from '../../components/bottom_popup/BottomPopup';

const DigitalWallet = ({navigation}) => {
  const popupRef = useRef(null);

  const onClosePopUp = () => {
    popupRef.current.closePopUp();
  };

  const passportClicked = () => {
    popupRef.current.showPopUp('passport');
  };

  const drivingLicenceClicked = () => {
    popupRef.current.showPopUp('driving-licence');
  };

  return (
      <ScrollView style={globalStyles.containerColor}>
        <ImageBackground
            source={CategoryHeaderSquareBottom}
            style={{aspectRatio: 2}}
            imageStyle={{
              height: 200,
            }}
        />
        <View style={styles.container}>
          <Text style={styles.titleText}>Wallet</Text>
          <Text style={styles.subtitleText}>Lorem ipsum dolor sit amet,
            consectetur adipiscing elit sed in.</Text>
          <View style={styles.subCategoryContainer}>
            <Pressable style={styles.subCategoryView} onPress={passportClicked}>
              <Image source={Passport} style={styles.categoryImg}/>
              <Text style={styles.subCategoryTitle}>Add Passport</Text>
              <Image
                  source={ChevronRight}
                  style={styles.rightIcon}
              />
            </Pressable>
            <View style={styles.borderView}/>
            <Pressable style={styles.subCategoryView}
                       onPress={drivingLicenceClicked}>
              <Image
                  source={DrivingLicense}
                  style={styles.categoryImg}
              />
              <Text style={styles.subCategoryTitle}>Add Driving License</Text>
              <Image
                  source={ChevronRight}
                  style={styles.rightIcon}
              />
            </Pressable>
          </View>
        </View>
        <BottomPopup
            ref={popupRef}
            navigation={navigation}
            onTouchOutside={onClosePopUp}
        />
      </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: -200,
    marginHorizontal: 18,
  },
  titleText: {
    fontFamily: GLOBAL_FONT_FAMILY.HEADING.Bold,
    fontSize: 26,
    lineHeight: 30,
    letterSpacing: -0.39,
    color: '#ffffff',
    marginTop: 30,
  },
  subtitleText: {
    fontFamily: GLOBAL_FONT_FAMILY.Medium,
    fontSize: 16,
    lineHeight: 20,
    letterSpacing: -0.24,
    color: '#ffffff',
    marginTop: 5,
  },
  subCategoryContainer: {
    backgroundColor: 'rgb(255, 255, 255)',//'rgb(237, 247, 255)',
    borderRadius: 6,
    marginTop: 40,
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
    fontFamily: GLOBAL_FONT_FAMILY.Medium,
    fontSize: 16,
    lineHeight: 24,
    color: 'rgb(51, 51, 51)',
    paddingLeft: 21,
  },
  rightIcon: {
    height: 18,
    width: 18,
  },
  categoryImg: {
    width: 25,
    height: 25,
    resizeMode: 'contain',
  },
});

export {DigitalWallet};
