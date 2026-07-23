import React, {useEffect, useState} from 'react';
import {Linking, Pressable, StyleSheet, Switch, Text, View} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import {GLOBAL_FONT_FAMILY} from '../../helpers/utils';
import {ScrollView} from 'react-native-gesture-handler';
import AsyncStorage from '@react-native-async-storage/async-storage';
import messaging from '@react-native-firebase/messaging';

const ApplicationSettings = ({navigation}) => {
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  const [emailNotificationsEnabled, setEmailNotificationsEnabled] = useState(
      false);
  const [cameraEnabled, setCameraEnabled] = useState(false);
  const [photosEnabled, setPhotosEnabled] = useState(false);
  const [textMessageEnabled, setTextMessageEnabled] = useState(false);
  const [faceIDIsEnabled, setFaceIDIsEnabled] = useState(false);

  const requestUserPermission = async () => {
    const authStatus = await messaging().requestPermission();
    return authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
        authStatus === messaging.AuthorizationStatus.PROVISIONAL;
  };

  useEffect(() => {
    AsyncStorage.getItem('faceId').then(value => {
      setFaceIDIsEnabled(!!value);
    });
    requestUserPermission().then(enabled => {
      setEmailNotificationsEnabled(enabled);
    });
  }, []);

  const toggleFaceIdSwitch = () => {
    setFaceIDIsEnabled(previousState => !previousState);
    AsyncStorage.setItem('faceId', '' + faceIDIsEnabled);
    // if (!faceIDIsEnabled) {
    Linking.openSettings();
    // }
  };

  const toggleNotificationsSwitch = () => {
    setNotificationsEnabled(previousState => !previousState);
    // if (!notificationsEnabled) {
    Linking.openSettings();
    // }
  };

  const toggleEmailNotificationsEnabledSwitch = () => setEmailNotificationsEnabled(
      previousState => !previousState);
  const toggleCameraEnabledSwitch = () => setCameraEnabled(
      previousState => !previousState);
  const togglePhotosSwitch = () => setPhotosEnabled(
      previousState => !previousState);
  const toggleTextMessageSwitch = () => setTextMessageEnabled(
      previousState => !previousState);

  const changePasscodeClicked = () => {
    navigation.navigate('UpdatePasscodeNavigator');
  };

  const chnagePhoneNumberClicked = () => {
    navigation.navigate('UpdatePhoneNumberNavigator');
  };

  // https://stackoverflow.com/questions/61370418/enable-disable-firebase-push-notifications-in-react-native-app

  return (
      <ScrollView style={{backgroundColor: 'rgb(245, 246, 251)'}}>
        <View style={styles.containerView}>
          <Text style={styles.titleText}>Security</Text>
          <Text style={styles.subTitleText}>Sign in using the Face ID will
            provide an additional layer of security by verifying you are
            accessing the app and helps you to keep the personal information
            safe.</Text>
          <View style={styles.optionsContainerView}>
            <View style={styles.optionsView}>
              <Text style={styles.optionTitle}>Use Face ID</Text>
              <Switch
                  style={{marginRight: 7}}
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
            <View style={styles.borderView}/>
            <Pressable style={styles.optionsView}
                       onPress={changePasscodeClicked}>
              <Text style={styles.optionTitle}>Change sign-in passcode</Text>
              <Icon name="angle-right" size={20} style={{marginRight: 24}}/>
            </Pressable>
            <View style={styles.borderView}/>
            <Pressable style={styles.optionsView}
                       onPress={chnagePhoneNumberClicked}>
              <Text style={styles.optionTitle}>Change mobile number</Text>
              <Icon name="angle-right" size={20} style={{marginRight: 24}}/>
            </Pressable>
          </View>
          <Text style={[
            styles.titleText,
            {marginTop: 18, marginLeft: 5}]}>Notifications</Text>
          <Text style={[styles.subTitleText, {marginLeft: 5}]}>Get alerts and
            receive email updates of important due dates and best deals to save
            money by switching.</Text>
          <View style={styles.optionsContainerView}>
            <View style={styles.optionsView}>
              <Text style={styles.optionTitle}>Mobile push notifications</Text>
              <Switch
                  style={{marginRight: 7}}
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
                  onValueChange={toggleNotificationsSwitch}
                  value={notificationsEnabled}
              />
            </View>
            <View style={styles.borderView}/>
            {/* <View style={styles.optionsView}>
              <Text style={styles.optionTitle}>Email notifications</Text>
              <Switch
                  style={{marginRight: 7}}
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
                  onValueChange={toggleEmailNotificationsEnabledSwitch}
                  value={emailNotificationsEnabled}
              />
            </View>
          </View>
          <Text style={[
            styles.titleText,
            {marginTop: 18, marginLeft: 5}]}>Device</Text>
          <Text style={[styles.subTitleText, {marginLeft: 5}]}>Enabling camera
            helps to scan and store documents. Enabling photos helps to attach
            the photos.</Text>
          <View style={styles.optionsContainerView}>
            <View style={styles.optionsView}>
              <Text style={styles.optionTitle}>Camera</Text>
              <Switch
                  style={{marginRight: 7}}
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
                  onValueChange={toggleCameraEnabledSwitch}
                  value={cameraEnabled}
              />
            </View>
            <View style={styles.borderView}/>
            <View style={styles.optionsView}>
              <Text style={styles.optionTitle}>Photos</Text>
              <Switch
                  style={{marginRight: 7}}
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
                  onValueChange={togglePhotosSwitch}
                  value={photosEnabled}
              />
            </View>
          </View>
          <Text style={[styles.titleText, {marginTop: 18, marginLeft: 5}]}>Account
            Support</Text>
          <Text style={[styles.subTitleText, {marginLeft: 5}]}>We’ll send a
            verification code to confirm your identity. For your security, you
            cannot disable text message notifications. We’ll send you emails
            about your account security and privacy matters, and customer
            support requests.</Text>
          <View style={styles.optionsContainerView}>
            <View style={styles.optionsView}>
              <Text style={styles.optionTitle}>Text messages</Text>
              <Switch
                  style={{marginRight: 7}}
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
                  onValueChange={toggleTextMessageSwitch}
                  value={textMessageEnabled}
              />
            </View> */}
          </View>
        </View>
      </ScrollView>
  );
};

const styles = StyleSheet.create({
  containerView: {
    marginVertical: 20,
    marginHorizontal: 18,
  },
  titleText: {
    fontFamily: GLOBAL_FONT_FAMILY.HEADING.SemiBold,
    fontSize: 18,
    color: 'rgb(51, 51, 51)',
  },
  subTitleText: {
    marginTop: 4,
    color: 'rgb(102, 102, 102)',
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 13,
  },
  optionsContainerView: {
    backgroundColor: '#ffffff',
    borderRadius: 6,
    marginTop: 14,
  },
  optionsView: {
    flexDirection: 'row',
    marginTop: 13,
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  optionTitle: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 15,
    color: 'rgb(51, 51, 51)',
    marginLeft: 15,
  },
  borderView: {
    height: 1,
    backgroundColor: 'rgb(239, 239, 239)',
  },
});
export {ApplicationSettings};
