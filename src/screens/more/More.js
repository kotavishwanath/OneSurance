import React from 'react';
import {
  Alert,
  Image,
  ImageBackground,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  Linking
} from 'react-native';
import {useSelector} from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Feather from 'react-native-vector-icons/Feather';
import RNRestart from 'react-native-restart';
import Toast from 'react-native-simple-toast';
import axiosInstance from '../../helpers/axiosInstance';
import {GLOBAL_FONT_FAMILY} from '../../helpers/utils';
import {globalStyles} from '../../helpers/globalStyles';
import CategoryHeaderSquareBottom
  from '../../../asserts/Images/CategoryHeaderSquareBottom.png';

const More = ({navigation}) => {
  const {customerId} = useSelector(state => state.userData);

  const profileButtonClicked = () => {
    navigation.navigate('ProfileOptions');
  };
  const appSettingsClicked = () => {
    navigation.navigate('ApplicationSettings');
  };
  const digitalMonitorButtonCLicked = () => {
    navigation.navigate('DigitalMonitor');
  };
  const digitaWalletClicked = () => {
    navigation.navigate('YourWallet');
  }

  const contactUsClicked = () => {
    Linking.openURL('https://onesurance.co.uk/contact-us')
  };

  const privacyPolicyClicked = () => {
    Linking.openURL('https://onesurance.co.uk/privacy-policy');
  };

  const termsAndConditionsClicked = () => {
    Linking.openURL('https://onesurance.co.uk/terms-and-conditions');
  };

  const createTwoButtonAlert = () =>
      Alert.alert(
          'Warning',
          'You are about to logout, please confirm',
          [
            {
              text: 'Cancel',
              onPress: () => console.log('Ignore'),
              style: 'cancel',
            },
            {text: 'Ok', onPress: () => logoutButtonClicked()},
          ],
          {cancelable: false},
      );

  const logoutButtonClicked = () => {
    axiosInstance.put(
        `https://api.onesurance.co.uk/customer/update/devicetoken/${customerId}/000000/?id=${customerId}`).
        then(response => {
          if (response.status === 200) {
            AsyncStorage.getAllKeys().
                then(keys => AsyncStorage.multiRemove(keys)).
                then(() => RNRestart.Restart());
          } else Toast.showWithGravity(
              'Something went wrong. Please try again.', Toast.LONG,
              Toast.BOTTOM);
        }).
        catch(errors => {
          console.log(errors.response);
          Toast.showWithGravity(error.response.data.message,
              Toast.LONG, Toast.BOTTOM);
        });
  };
  return (
      <ScrollView style={globalStyles.containerColor}>
        {/* <ImageBackground
            source={MoreOptionsBG}
            style={{resizeMode: 'contain', aspectRatio: 1.5}}
        /> */}
        <ImageBackground
            source={CategoryHeaderSquareBottom}
            style={{aspectRatio: 2}}
            imageStyle={{
              height: 200,
              // borderBottomLeftRadius: 40,
              // borderBottomRightRadius: 40,
            }}
        />
        <View style={styles.container}>
          <Text style={styles.titleText}>More Stuff</Text>
          {/* <Text style={styles.subtitleText}>Rest you can do on your app, list of
            links for the areas you can do on the app.</Text> */}
          <View style={styles.topOptionsContainerView}>
            <Pressable style={styles.optionView} onPress={profileButtonClicked}>
              <Image
                  source={require('../../../asserts/Images/Profile_small.png')}
                  style={[styles.optionLeftIcon, {width: 20, height: 20}]}
                  resizeMode="contain"
              />
              <View style={globalStyles.fl1}>
                <Text style={styles.optionText}>Your profile</Text>
              </View>
              <Feather name="chevron-right" size={25}
                       style={styles.optionRightIcon}/>
            </Pressable>
            <View style={styles.borderView}/>
            <Pressable style={styles.optionView}
                       onPress={digitalMonitorButtonCLicked}>
              {/* <EvilIcons name='user' size={30} style={styles.optionLeftIcon}/> */}
              <Image
                  source={require(
                      '../../../asserts/Images/DigitalMonitor_small.png')}
                  style={[styles.optionLeftIcon, {width: 20, height: 20}]}
                  resizeMode="contain"
              />
              <View style={globalStyles.fl1}>
                <Text style={styles.optionText}>Digital monitor</Text>
              </View>
              <Feather name="chevron-right" size={25}
                       style={styles.optionRightIcon}/>
            </Pressable>
            <View style={styles.borderView}/>
            <Pressable style={styles.optionView} onPress={appSettingsClicked}>
              <Image
                  source={require('../../../asserts/Images/settings.png')}
                  style={[styles.optionLeftIcon, {width: 20, height: 20}]}
                  resizeMode="contain"
              />
              <View style={globalStyles.fl1}>
                <Text style={styles.optionText}>Your App settings</Text>
              </View>
              <Feather name="chevron-right" size={25}
                       style={styles.optionRightIcon}/>
            </Pressable>
            <View style={styles.borderView}/>
            <Pressable style={styles.optionView} onPress={digitaWalletClicked}>
              <Image
                  source={require('../../../asserts/Images/Wallet_small.png')}
                  style={[styles.optionLeftIcon, {width: 20, height: 20}]}
                  resizeMode="contain"
              />
              <View style={globalStyles.fl1}>
                <Text style={styles.optionText}>Wallet</Text>
              </View>
              <Feather name="chevron-right" size={25}
                       style={styles.optionRightIcon}/>
            </Pressable>
            <View style={styles.borderView}/>
            <Pressable style={styles.optionView} onPress={createTwoButtonAlert}>
              <Image
                  source={require('../../../asserts/Images/Logout.png')}
                  style={[styles.optionLeftIcon, {width: 20, height: 20}]}
                  resizeMode="contain"
              />
              <View style={globalStyles.fl1}>
                <Text style={styles.optionText}>Log out</Text>
              </View>
              <Feather name="chevron-right" size={25}
                       style={styles.optionRightIcon}/>
            </Pressable>
          </View>
          <Text style={styles.onsuranceText}>Onesurance</Text>
          <View style={styles.bottomOptionsContainerView}>
            <Pressable style={styles.optionView} onPress={privacyPolicyClicked}>
              <View style={globalStyles.fl1}>
                <Text style={styles.optionText}>Privacy policy</Text>
              </View>
              <Feather name="chevron-right" size={25}
                       style={styles.optionRightIcon}/>
            </Pressable>
            <View style={styles.borderView}/>
            <Pressable style={styles.optionView} onPress={contactUsClicked}>
              <View style={globalStyles.fl1}>
                <Text style={styles.optionText}>Contact Us</Text>
              </View>
              <Feather name="chevron-right" size={25}
                       style={styles.optionRightIcon}/>
            </Pressable>
            <View style={styles.borderView}/>
            <Pressable style={styles.optionView} onPress={termsAndConditionsClicked}>
              <View style={globalStyles.fl1}>
                <Text style={styles.optionText}>Terms & Conditions</Text>
              </View>
              <Feather name="chevron-right" size={25}
                       style={styles.optionRightIcon}/>
            </Pressable>
          </View>
        </View>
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
    marginTop: 16,
    color: '#ffffff',
  },
  subtitleText: {
    fontFamily: GLOBAL_FONT_FAMILY.Medium,
    fontSize: 16,
    lineHeight: 20,
    marginTop: 6,
    color: '#ffffff',
  },
  topOptionsContainerView: {
    backgroundColor: '#ffffff',
    borderRadius: 6,
    marginTop: 30,
  },
  optionView: {
    flexDirection: 'row',
    height: 60,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  optionText: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 18,
    letterSpacing: 0.03,
    color: 'rgba(51, 51, 51, 1)',
    marginLeft: 18,
  },
  optionLeftIcon: {
    marginLeft: 18,
  },
  optionRightIcon: {
    color: 'rgb(102, 102, 102)',
    marginRight: 20,
  },
  borderView: {
    height: 1,
    backgroundColor: 'rgb(239, 239, 239)',
  },
  onsuranceText: {
    fontSize: 18,
    fontFamily: GLOBAL_FONT_FAMILY.SemiBold,
    letterSpacing: 0.3,
    marginTop: 35,
    marginBottom: 10,
    color: 'rgb(0, 0, 0)',
    lineHeight: 18,
  },
  bottomOptionsContainerView: {
    borderRadius: 6,
    backgroundColor: '#ffffff',
  },
});

export {More};
