import React from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {Button} from '../../components';
import {globalStyles} from '../../helpers/globalStyles';
import {getPlatformBasedColor, GLOBAL_FONT_FAMILY} from '../../helpers/utils';
import upperBackground from '../../../asserts/Images/welcomeBg.png';
import FontAwesomeIcon from 'react-native-vector-icons/FontAwesome';

const Profile = () => {
  const backgroundView = () => {
    return <Image
        source={upperBackground}
        style={styles.iosWelcomebg}
    />;
  };
  const editProfile = () => {

  };
  return (
      <ScrollView style={globalStyles.containerColor}>
        {backgroundView()}
        <View style={styles.profileView}>
          <View style={{
            width: 110,
            height: 110,
            borderRadius: 55,
            backgroundColor: '#ffffff',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
            <FontAwesomeIcon name="user-circle" size={100}
                             style={styles.userProfile}/>
          </View>
        </View>
        <View style={styles.profileContainer}>
          <Text style={styles.titleText}>Joe Gibbins</Text>
          <View style={{marginTop: 10}}>
            <Pressable
                onPress={editProfile}
            >
              <Text style={styles.anotherCarText}>Edit Profile</Text>
            </Pressable>
          </View>
          <View style={styles.topView}>
            <View style={styles.settingView}>
              <View style={styles.optionView}>
                <Text style={styles.optionTextView}>Personal information</Text>
              </View>
              <View style={{marginRight: 11, marginVertical: 9}}>
                <FontAwesomeIcon name="angle-right" size={30}/>
              </View>
            </View>
            <View style={styles.borderView}/>
            <View style={styles.settingView}>
              <View style={styles.optionView}>
                <Text style={styles.optionTextView}>Change passcode</Text>
              </View>
              <View style={{marginRight: 11, marginVertical: 9}}>
                <FontAwesomeIcon name="angle-right" size={30}/>
              </View>
            </View>
            <View style={styles.borderView}/>
            <View style={styles.settingView}>
              <View style={styles.optionView}>
                <Text style={styles.optionTextView}>App settings</Text>
              </View>
              <View style={{marginRight: 11, marginVertical: 9}}>
                <FontAwesomeIcon name="angle-right" size={30}/>
              </View>
            </View>
            <View style={styles.borderView}/>
            <View style={styles.settingView}>
              <View style={styles.optionView}>
                <Text style={styles.optionTextView}>Your data protection</Text>
              </View>
              <View style={{marginRight: 11, marginVertical: 9}}>
                <FontAwesomeIcon name="angle-right" size={30}/>
              </View>
            </View>
          </View>
          <Text style={styles.bottomTitleText}>1surance</Text>
          <View style={styles.bottomBorderView}/>
          <View style={styles.settingView}>
            <View style={styles.optionView}>
              <Text style={styles.optionTextView}>Help and support</Text>
            </View>
            <View style={{marginRight: 11, marginVertical: 9}}>
              <FontAwesomeIcon name="angle-right" size={30}/>
            </View>
          </View>
          <View style={styles.bottomBorderView}/>
          <View style={styles.settingView}>
            <View style={styles.optionView}>
              <Text style={styles.optionTextView}>Terms and Conditions</Text>
            </View>
            <View style={{marginRight: 11, marginVertical: 9}}>
              <FontAwesomeIcon name="angle-right" size={30}/>
            </View>
          </View>
          <View style={styles.bottomBorderView}/>
          <View style={styles.settingView}>
            <View style={styles.optionView}>
              <Text style={styles.optionTextView}>Our Privacy policy</Text>
            </View>
            <View style={{marginRight: 11, marginVertical: 9}}>
              <FontAwesomeIcon name="angle-right" size={30}/>
            </View>
          </View>
          <View style={styles.bottomBorderView}/>
          <View style={styles.settingView}>
            <View style={styles.optionView}>
              <Text style={styles.optionTextView}>About 1surance</Text>
            </View>
            <View style={{marginRight: 11, marginVertical: 9}}>
              <FontAwesomeIcon name="angle-right" size={30}/>
            </View>
          </View>
          <View style={styles.bottomBorderView}/>
          <Text style={styles.versionText}>App version 1.0 | Made in
            Britain</Text>
          <Button
              text="Sign Out"
              buttonStyle={globalStyles.mb38}
              outline={true}
              // onPress={handleEditDetails}
          />
        </View>
      </ScrollView>
  );
};

const styles = StyleSheet.create({
  iosWelcomebg: {
    height: 180,
    width: '80%',
  },
  androidWelcomeBg: {
    height: '100',
    backgroundColor: getPlatformBasedColor(),
  },
  profileView: {
    marginTop: 44,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: 0,
  },
  userProfile: {
    color: 'rgb(1,154,232)',
  },
  profileContainer: {
    marginHorizontal: 30,
  },
  titleText: {
    fontFamily: GLOBAL_FONT_FAMILY.SemiBold,
    fontSize: 32,
    color: 'rgb(51, 51, 51)',
    textAlign: 'center',
  },
  anotherCarText: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 15,
    lineHeight: 24,
    textAlign: 'center',
    color: getPlatformBasedColor(),
  },
  topView: {
    marginTop: 30,
    borderBottomLeftRadius: 6,
    borderBottomRightRadius: 6,
    backgroundColor: '#ffffff',
  },
  settingView: {
    flexDirection: 'row',
  },
  optionView: {
    flex: 1,
    justifyContent: 'center',
    marginLeft: 15,
  },
  optionTextView: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 15,
    lineHeight: 24,
    color: 'rgb(51, 51, 51)',
  },
  borderView: {
    height: 1,
    backgroundColor: 'rgb(239, 239, 239)',
  },
  bottomTitleText: {
    fontFamily: GLOBAL_FONT_FAMILY.SemiBold,
    fontSize: 20,
    lineHeight: 24,
    color: 'rgb(0, 0, 0)',
    textAlign: 'left',
    marginTop: 53,
    marginBottom: 11,
  },
  bottomBorderView: {
    height: 1,
    backgroundColor: 'rgb(204, 204, 204)',
  },
  versionText: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    textAlign: 'center',
    fontSize: 12,
    lineHeight: 12,
    color: 'rgb(102, 102, 102)',
    marginTop: 43,
    marginBottom: 15,
  },
});

export {Profile};
