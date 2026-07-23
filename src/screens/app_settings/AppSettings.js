import React, {useState} from 'react';
import {ScrollView, StyleSheet, Switch, Text, View} from 'react-native';
import {GLOBAL_FONT_FAMILY} from '../../helpers/utils';
import FontAwesomeIcon from 'react-native-vector-icons/FontAwesome';
import {globalStyles} from '../../helpers/globalStyles';

const AppSettings = () => {
  const [faceIDIsEnabled, setFaceIDIsEnabled] = useState(false);
  const [pushNotification, setPushNotifications] = useState(false);
  const [emailNotification, setEmailNotifications] = useState(false);
  const [camera, setCamera] = useState(false);
  const [photos, setPhotos] = useState(false);
  const [textMessage, setTextMessage] = useState(false);

  const toggleFaceIdSwitch = () => setFaceIDIsEnabled(
      previousState => !previousState);
  const togglePushNotificationsSwitch = () => setPushNotifications(
      previousState => !previousState);
  const toggleEmailNotificationsSwitch = () => setEmailNotifications(
      previousState => !previousState);
  const toggleCameraSwitch = () => setCamera(previousState => !previousState);
  const togglePhotosSwitch = () => setPhotos(previousState => !previousState);
  const toggleTextMessageSwitch = () => setTextMessage(
      previousState => !previousState);

  return (
      <ScrollView style={globalStyles.containerColor}>
        <View styles={styles.asContainerView}>
          <Text style={styles.titleText}>Security</Text>
          <Text style={styles.subTitleText}>Signin using the Face ID will
            provide an additional layer of security by verifying you are
            accessing the app and helps you ot keep the personal information
            safe.</Text>
          <View style={styles.toggleSettingView}>
            <View style={styles.settingView}>
              <View style={styles.optionView}>
                <Text style={styles.optionTextView}>Use Face ID</Text>
              </View>
              <Switch
                  style={{margin: 9}}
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
            <View style={styles.settingView}>
              <View style={styles.optionView}>
                <Text style={styles.optionTextView}>Change sign-in
                  passcode</Text>
              </View>
              <View style={{marginRight: 29, marginVertical: 9}}>
                <FontAwesomeIcon name="angle-right" size={30}/>
              </View>
            </View>
            <View style={styles.borderView}/>
            <View style={styles.settingView}>
              <View style={styles.optionView}>
                <Text style={styles.optionTextView}>Change mobile number</Text>
              </View>
              <View style={{marginRight: 29, marginVertical: 9}}>
                <FontAwesomeIcon name="angle-right" size={30}/>
              </View>
            </View>
          </View>
          <Text style={[styles.titleText, {marginTop: 40}]}>Notifications</Text>
          <Text style={styles.subTitleText}>Get alerts and receive email updates
            of important due dates and best deals to save money by
            switching.</Text>
          <View style={styles.toggleSettingView}>
            <View style={styles.settingView}>
              <View style={styles.optionView}>
                <Text style={styles.optionTextView}>Mobile push
                  notifications</Text>
              </View>
              <Switch
                  style={{margin: 9}}
                  trackColor={{
                    false: '#c4c4c4',
                    true: '#34c759',
                  }}
                  thumbColor={
                    pushNotification ?
                        '#ffffff' :
                        '#f4f3f4'
                  }
                  ios_backgroundColor="white"
                  onValueChange={togglePushNotificationsSwitch}
                  value={pushNotification}
              />
            </View>
            <View style={styles.borderView}/>
            <View style={styles.settingView}>
              <View style={styles.optionView}>
                <Text style={styles.optionTextView}>Email notifications</Text>
              </View>
              <Switch
                  style={{margin: 9}}
                  trackColor={{
                    false: '#c4c4c4',
                    true: '#34c759',
                  }}
                  thumbColor={
                    emailNotification ?
                        '#ffffff' :
                        '#f4f3f4'
                  }
                  ios_backgroundColor="white"
                  onValueChange={toggleEmailNotificationsSwitch}
                  value={emailNotification}
              />
            </View>
          </View>
          <Text style={[styles.titleText, {marginTop: 40}]}>Device</Text>
          <Text style={styles.subTitleText}>Enabling camera helps to scan and
            store documents. Enabling photos helps to attach the photos.</Text>
          <View style={styles.toggleSettingView}>
            <View style={styles.settingView}>
              <View style={styles.optionView}>
                <Text style={styles.optionTextView}>Camera</Text>
              </View>
              <Switch
                  style={{margin: 9}}
                  trackColor={{
                    false: '#c4c4c4',
                    true: '#34c759',
                  }}
                  thumbColor={
                    camera ?
                        '#ffffff' :
                        '#f4f3f4'
                  }
                  ios_backgroundColor="white"
                  onValueChange={toggleCameraSwitch}
                  value={camera}
              />
            </View>
            <View style={styles.borderView}/>
            <View style={styles.settingView}>
              <View style={styles.optionView}>
                <Text style={styles.optionTextView}>Photos</Text>
              </View>
              <Switch
                  style={{margin: 9}}
                  trackColor={{
                    false: '#c4c4c4',
                    true: '#34c759',
                  }}
                  thumbColor={
                    photos ?
                        '#ffffff' :
                        '#f4f3f4'
                  }
                  ios_backgroundColor="white"
                  onValueChange={togglePhotosSwitch}
                  value={photos}
              />
            </View>
          </View>
          <Text style={[styles.titleText, {marginTop: 40}]}>Account
            Support</Text>
          <Text style={styles.subTitleText}>We’ll send a verification code to
            confirm your identity. For your security, you cannot disable text
            message notifications. We’ll send you emails about your account
            security and privacy matters, and customer support requests.</Text>
          <View style={[styles.toggleSettingView, {marginBottom: 40}]}>
            <View style={styles.settingView}>
              <View style={styles.optionView}>
                <Text style={styles.optionTextView}>Text messages</Text>
              </View>
              <Switch
                  style={{margin: 9}}
                  trackColor={{
                    false: '#c4c4c4',
                    true: '#34c759',
                  }}
                  thumbColor={
                    textMessage ?
                        '#ffffff' :
                        '#f4f3f4'
                  }
                  ios_backgroundColor="white"
                  onValueChange={toggleTextMessageSwitch}
                  value={textMessage}
              />
            </View>
            <View style={styles.borderView}/>
            <View style={styles.settingView}>
              <View style={styles.optionView}>
                <Text style={[
                  styles.optionTextView,
                  {color: 'rgb(226, 51, 51)'}]}>Delete your account</Text>
              </View>
              <View style={{marginRight: 29, marginVertical: 9}}>
                <FontAwesomeIcon name="angle-right" size={30}/>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
  );
};

const styles = StyleSheet.create({
  asContainerView: {
    marginHorizontal: 18,
  },
  titleText: {
    fontFamily: GLOBAL_FONT_FAMILY.SemiBold,
    fontSize: 18,
    lineHeight: 24,
    color: 'rgb(51, 51, 51)',
    marginTop: 20,
    marginLeft: 18,
  },
  subTitleText: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 13,
    lineHeight: 17,
    color: 'rgb(102, 102, 102)',
    marginTop: 4,
    marginHorizontal: 18,
  },
  toggleSettingView: {
    marginTop: 10,
    marginHorizontal: 18,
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
});

export {AppSettings};
