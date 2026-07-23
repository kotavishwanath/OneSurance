import React, {useState} from 'react';
import {globalStyles} from '../../../helpers/globalStyles';
import {StyleSheet, Switch, Text, View} from 'react-native';
import {Button} from '../..';
import Icon from 'react-native-vector-icons/Feather';

const StepFive = ({onNext}) => {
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
  return (
      <>
        <Text style={{fontSize: 15, textAlign: 'center', fontWeight: '500'}}>
          Turning on a few settings will help you to get more from 1surance
        </Text>
        <View style={[globalStyles.fdr, globalStyles.m10]}>
          <View style={styles.settingNameView}>
            <Text style={styles.titleText}>
              Use Face ID
            </Text>
            <Text style={styles.subtitleText}>
              Sign in using Face ID will provide an additional layer of security
            </Text>
          </View>
          <View style={styles.switchView}>
            <Switch
                trackColor={{false: 'white', true: 'rgb(7,41,164)'}}
                thumbColor={setFaceIDIsEnabled ? 'white' : '#f4f3f4'}
                ios_backgroundColor="white"
                onValueChange={toggleFaceIdSwitch}
                value={faceIDIsEnabled}
                // style={{marginTop: 15}}
            />
          </View>
        </View>
        <View style={[globalStyles.fdr, globalStyles.m10]}>
          <View style={styles.settingNameView}>
            <Text style={styles.titleText}>
              Notifications
            </Text>
            <Text style={styles.subtitleText}>
              Get alerts of important due dates
            </Text>
          </View>
          <View style={styles.switchView}>
            <Switch
                trackColor={{false: 'white', true: 'rgb(7,41,164)'}}
                thumbColor={setNotificationsEnabled ? 'white' : '#f4f3f4'}
                ios_backgroundColor="white"
                onValueChange={toggleNotificationSwitch}
                value={notificationsEnabled}
                // style={{marginTop: 15}}
            />
          </View>
        </View>
        <View style={[globalStyles.fdr, globalStyles.m10]}>
          <View style={styles.settingNameView}>
            <Text style={styles.titleText}>
              Camera
            </Text>
            <Text style={styles.subtitleText}>
              Helps to scan and store documents
            </Text>
          </View>
          <View style={styles.switchView}>
            <Switch
                trackColor={{false: 'white', true: 'rgb(7,41,164)'}}
                thumbColor={setCameraEnabled ? 'white' : '#f4f3f4'}
                ios_backgroundColor="white"
                onValueChange={toggleCameraSwitch}
                value={cameraEnabled}
                // style={{marginTop: 15}}
            />
          </View>
        </View>
        <View style={[globalStyles.fdr, globalStyles.m10]}>
          <View style={styles.settingNameView}>
            <Text style={styles.titleText}>
              Photos
            </Text>
            <Text style={styles.subtitleText}>
              Helps to attach photos and documents
            </Text>
          </View>
          <View style={styles.switchView}>
            <Switch
                trackColor={{false: 'white', true: 'rgb(7,41,164)'}}
                thumbColor={setPhotosEnabled ? 'white' : '#f4f3f4'}
                ios_backgroundColor="white"
                onValueChange={togglePhotosSwitch}
                value={photosEnabled}
                // style={{marginTop: 15}}
            />
          </View>
        </View>
        <View style={[globalStyles.jcc, globalStyles.aic]}>
          <Button
              text="Next"
              icon={<Icon name="arrow-right" size={20.6} color="#ffffff"/>}
              buttonStyle={[globalStyles.mt30, {width: '70%'}]}
              onPress={onNext}
          />
        </View>
        <Text style={{marginTop: 56, textAlign: 'center', fontSize: 13}}>
          Turning settings on will prompt notifications from your device
        </Text>
      </>
  );
};

const styles = StyleSheet.create({
  titleText: {
    fontSize: 17,
    fontWeight: 'bold',
  },
  subtitleText: {
    marginTop: 4,
    fontSize: 18,
  },
  settingNameView: {
    width: '80%',
    marginTop: 24,
  },
  switchView: {
    width: 100,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export {StepFive};
