import React, {useState} from 'react';
import {Image, Pressable, StyleSheet, Switch, Text, View} from 'react-native';
import {Button} from '../../components';
import {globalStyles} from '../../helpers/globalStyles';
import {getPlatformBasedColor, GLOBAL_FONT_FAMILY} from '../../helpers/utils';
import upperBackground from '../../../asserts/Images/welcomeBg.png';
import FontAwesomeIcon from 'react-native-vector-icons/FontAwesome';
import {ScrollView} from 'react-native-gesture-handler';

const ManageYourSettings = () => {
  const [faceIDIsEnabled, setFaceIDIsEnabled] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  const [cameraEnabled, setCameraEnabled] = useState(false);
  const [photosEnabled, setPhotosEnabled] = useState(false);

  const toggleFaceIdSwitch = () => setFaceIDIsEnabled(
      previousState => !previousState);
  const toggleNotificationSwitch = () => setNotificationsEnabled(
      previousState => !previousState);
  const toggleCameraSwitch = () => setCameraEnabled(
      previousState => !previousState);
  const togglePhotosSwitch = () => setPhotosEnabled(
      previousState => !previousState);

  const goToDashboard = () => {

  };

  const skipNow = () => {

  };

  const backgroundView = () => {
    return <Image
        source={upperBackground}
        style={styles.iosWelcomebg}
    />;
  };

  return (
      <ScrollView style={globalStyles.containerColor}>

        {/* <Image
              source={upperBackground}
              style={styles.settingsbg}
            /> */}
        {backgroundView()}
        {/* <View style={styles.userProfileTopView}>
                <View style={styles.userProfileContainer}>
                    <FontAwesomeIcon name='user-circle' size={60} style={styles.userProfile} />
                </View>
            </View> */}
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

        <Text style={styles.titleText}>Your app settings</Text>
        <Text style={styles.subTitleText}>Turning on few setting will help you
          to get more from 1surance.</Text>
        <View style={styles.toggleSettingOptionsView}>
          <View style={styles.toggleView}>
            <View style={globalStyles.fl1}>
              <Text style={styles.settingTitle}>Use Face ID</Text>
              <Text style={styles.settingSubTitle}>Using Face ID will provide an
                additional layer of security to unlock 1 surance, and we don’t
                store your Face ID information.</Text>
            </View>
            <View>
              <Switch
                  style={{marginHorizontal: 15}}
                  trackColor={{
                    false: '#c4c4c4',
                    true: '#34c759',
                  }}
                  thumbColor={
                    faceIDIsEnabled ?
                        '#ffffff' :
                        '#f4f3f4'
                  }
                  ios_backgroundColor="white"
                  onValueChange={toggleFaceIdSwitch}
                  value={faceIDIsEnabled}
              />
            </View>
          </View>
          <View style={styles.borderView}/>
          <View style={styles.toggleView}>
            <View style={globalStyles.fl1}>
              <Text style={styles.settingTitle}>Notifications</Text>
              <Text style={styles.settingSubTitle}>We recommned to switch this
                on to get remainded on due dates, better deals, personal
                remainders and more.</Text>
            </View>
            <View>
              <Switch
                  style={{marginHorizontal: 15}}
                  trackColor={{
                    false: '#c4c4c4',
                    true: '#34c759',
                  }}
                  thumbColor={
                    notificationsEnabled ?
                        '#ffffff' :
                        '#f4f3f4'
                  }
                  ios_backgroundColor="white"
                  onValueChange={toggleNotificationSwitch}
                  value={notificationsEnabled}
              />
            </View>
          </View>
          <View style={styles.borderView}/>
          <View style={styles.toggleView}>
            <View style={globalStyles.fl1}>
              <Text style={styles.settingTitle}>Camera</Text>
              <Text style={styles.settingSubTitle}>Helps to scan and store
                documents.</Text>
            </View>
            <View>
              <Switch
                  style={{marginHorizontal: 15}}
                  trackColor={{
                    false: '#c4c4c4',
                    true: '#34c759',
                  }}
                  thumbColor={
                    cameraEnabled ?
                        '#ffffff' :
                        '#f4f3f4'
                  }
                  ios_backgroundColor="white"
                  onValueChange={toggleCameraSwitch}
                  value={cameraEnabled}
              />
            </View>
          </View>
          <View style={styles.borderView}/>
          <View style={styles.toggleView}>
            <View style={globalStyles.fl1}>
              <Text style={styles.settingTitle}>Photo library</Text>
              <Text style={[styles.settingSubTitle, {marginBottom: 21}]}>Helps
                to attach photos and documents.</Text>
            </View>
            <View>
              <Switch
                  style={{marginHorizontal: 15}}
                  trackColor={{
                    false: '#c4c4c4',
                    true: '#34c759',
                  }}
                  thumbColor={
                    photosEnabled ?
                        '#ffffff' :
                        '#f4f3f4'
                  }
                  ios_backgroundColor="white"
                  onValueChange={togglePhotosSwitch}
                  value={photosEnabled}
              />
            </View>
          </View>
        </View>
        <View style={globalStyles.aic}>
          <View style={{marginTop: 30, width: '60%'}}>
            <Button
                text={'Save and continue'}
                disabled={false}
                onPress={goToDashboard}
            />
          </View>

          <View style={{marginTop: 37}}>
            <Pressable
                onPress={skipNow}
            >
              <Text style={styles.anotherCarText}>Skip now to add later</Text>
            </Pressable>
          </View>
          <Text styles={styles.bottomText}>Turning setting on will prompt
            notifications from your device.</Text>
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
  settingsbg: {
    width: '50%',
    height: 300,
    position: 'absolute',
    top: -205,
  },
  userProfileTopView: {
    width: '100%',
    height: 72,
    backgroundColor: 'transparent',
    marginTop: 21,
    marginLeft: -51,
    justifyContent: 'center',
    alignItems: 'center',
  },
  userProfileContainer: {
    backgroundColor: '#ffffff',
    width: 72,
    height: 72,
    borderRadius: 36,
    justifyContent: 'center',
    alignItems: 'center',
    //
  },
  userProfile: {
    color: 'rgb(1,154,232)',
  },
  titleText: {
    fontFamily: GLOBAL_FONT_FAMILY.Medium,
    fontSize: 22,
    lineHeight: 26,
    color: 'rgb(34, 34, 34)',
    marginTop: 20,
    marginLeft: 18,
  },
  subTitleText: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 15,
    lineHeight: 20,
    color: 'rgb(51, 51, 51)',
    marginTop: 9,
    marginHorizontal: 18,
  },
  toggleSettingOptionsView: {
    marginTop: 10,
    marginHorizontal: 18,
    borderRadius: 6,
    backgroundColor: '#ffffff',
  },
  toggleView: {
    flexDirection: 'row',
    marginTop: 17,
  },
  settingTitle: {
    fontFamily: GLOBAL_FONT_FAMILY.Medium,
    fontSize: 15,
    color: 'rgb(51,51,51)',
    marginLeft: 15,
  },
  settingSubTitle: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 14,
    lineHeight: 18,
    color: 'rgb(102, 102, 102)',
    marginBottom: 16,
    marginTop: 4,
    marginLeft: 15,
    marginRight: 27,
    textAlign: 'left',
  },
  borderView: {
    height: 1,
    backgroundColor: 'rgb(239, 239, 239)',
  },
  anotherCarText: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 15,
    lineHeight: 24,
    textAlign: 'center',
    color: getPlatformBasedColor(),
  },
  bottomText: {
    fontSize: 13,
    lineHeight: 17,
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    textAlign: 'center',
    marginTop: 30,
    color: 'rgb(102, 102, 102)',
  },
});

export {ManageYourSettings};
