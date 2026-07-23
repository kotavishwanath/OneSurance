import React, {useState} from 'react';
import {Image, ImageBackground, StyleSheet, Text, View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {KeyboardAwareScrollView} from '@codler/react-native-keyboard-aware-scroll-view';
import Toast from 'react-native-simple-toast';
import axiosInstance from '../../helpers/axiosInstance';
import {Button, FloatingLabelTextInput} from '../../components';
import UserTitlePicker
  from '../../components/user_title_picker/UserTitlePicker';
import {
  UPDATE_USER_DATA_WITHOUT_DOB,
  UPDATE_USER_PASSCODE_STATUS,
} from '../../redux/actions/types';
import {getPlatformBasedColor, GLOBAL_FONT_FAMILY} from '../../helpers/utils';
import {globalStyles} from '../../helpers/globalStyles';
import welcomeBg from '../../../asserts/Images/DashboardBackgroundSmall.png';
import ball from '../../../asserts/Images/Ball.png';

const WelcomeToYourAccount = () => {
  const [title, setTitle] = useState('Mr');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [emailId, setEmail] = useState('');

  const {customerId} = useSelector(state => state.userData);
  const dispatch = useDispatch();

  const backgroundView = () => {
    // if (Platform.OS === 'ios') {
    //   return <ImageBackground
    //   source={welcomeBg}
    //   style={{resizeMode: 'contain', height: 200}}
    // />
    // }
    // if (Platform.OS === 'android') {
    //   return <View style={styles.androidWelcomeBg}/>;
    // }
    return <ImageBackground
        source={welcomeBg}
        style={{resizeMode: 'contain', height: 200}}
    />;
  };

  const handleTitle = (itemValue, itemIndex) => setTitle(itemValue);

  const handleFirstName = (attrName, data) => {
    setFirstName(data);
  };

  const handleLastName = (attrName, data) => {
    setLastName(data);
  };

  const handleEmail = (attrName, data) => {
    setEmail(data);
  };

  const handleSubmit = () => {
    const data = {
      title,
      firstName,
      lastName,
      emailId,
    };

    axiosInstance.put(
        `https://api.onesurance.co.uk/customer/${customerId}/profile/action/update?id=${customerId}`,
        JSON.stringify(data)).
        then(response => {
          const {status} = response.data;
          if (status === 'success') {
            dispatch({
              type: UPDATE_USER_DATA_WITHOUT_DOB,
              payload: data,
            });
            dispatch({
              type: UPDATE_USER_PASSCODE_STATUS,
              payload: true,
            });
          } else Toast.showWithGravity(
              'Something went wrong. Please try again.', Toast.LONG,
              Toast.BOTTOM);
        }).
        catch(error => {
          console.log(error.response);
          Toast.showWithGravity(error.response.data.message,
              Toast.LONG, Toast.BOTTOM);
        });
  };

  return (
      <KeyboardAwareScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={[
            globalStyles.flgr1,
            globalStyles.containerColor]}
      >
        {backgroundView()}
        <View style={styles.profileView}>
          <View
              style={{
                justifyContent: 'center',
                alignItems: 'center',
              }}
          >
            <Image
                source={ball}
                // size={100}
                style={styles.userProfile}
            />
            <Text style={[styles.welcomeText]}>Welcome to Onsurance</Text>
          </View>
        </View>
        <View style={styles.formContainer}>
          <View style={styles.subTitleView}>
            <Text style={styles.titleText}>Your details</Text>
            <Text style={styles.subTitleText}>Please leave your details to can
              make this App more personalised to you.</Text>
          </View>
          <UserTitlePicker value={title} onChange={handleTitle}/>
          <View style={styles.userDetails}>
            <FloatingLabelTextInput
                attrName="firstName"
                title="First Name"
                keyboardType={'default'}
                value={firstName}
                updateMasterState={handleFirstName}
            />
          </View>
          <View style={styles.userDetails}>
            <FloatingLabelTextInput
                attrName="lastName"
                title="Last Name"
                keyboardType={'default'}
                value={lastName}
                updateMasterState={handleLastName}
            />
          </View>
          <View style={styles.userDetails}>
            <FloatingLabelTextInput
                attrName="emailId"
                title="Email address"
                keyboardType={'email-address'}
                value={emailId}
                updateMasterState={handleEmail}
            />
          </View>
          <Button
              text={'Save and continue'}
              buttonStyle={styles.aistButton}
              onPress={handleSubmit}
          />
        </View>
      </KeyboardAwareScrollView>
  );
};

const styles = StyleSheet.create({
  iosWelcomeBg: {
    height: 180,
    width: '80%',
  },
  androidWelcomeBg: {
    height: 100,
    backgroundColor: getPlatformBasedColor(),
  },
  profileView: {
    marginTop: 27,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: 0,
  },
  userProfile: {
    // ...Platform.select({
    //   ios: {
    //     color: 'rgb(1,154,232)',
    //   },
    //   android: {
    //     color: '#8660a5',
    //   },
    // }),
    height: 84,
    width: 84,
  },
  titleText: {
    fontFamily: GLOBAL_FONT_FAMILY.SemiBold,
    fontSize: 18,
    lineHeight: 22,
    color: 'rgb(34, 34, 34)',
    marginTop: 34,
    letterSpacing: -0.27,
  },
  welcomeText: {
    fontFamily: GLOBAL_FONT_FAMILY.Bold,
    color: '#ffffff',
    lineHeight: 45,
    fontSize: 20,
    letterSpacing: 0.03,
    marginTop: 0,
  },
  subTitleView: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 30,
  },
  subTitleText: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 15,
    lineHeight: 19,
    color: 'rgb(51, 51, 51)',
    marginTop: 11,
    marginHorizontal: 34,
    textAlign: 'center',
  },
  formContainer: {
    marginHorizontal: 18,
    // marginTop: Platform.OS === 'ios' ? 0 : 50,
    marginTop: 0,
  },
  userTitle: {
    width: 120,
    marginTop: 30,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: 'rgb(204, 204, 204)',
    borderRadius: 6,
    overflow: 'hidden',
  },
  userDetails: {
    marginTop: 15,
  },
  aistButton: {
    width: 250,
    alignSelf: 'center',
    marginTop: 30,
  },
  aistAnchorText: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 15,
    lineHeight: 24,
    color: '#019ae8',
    textAlign: 'center',
    marginTop: 30,
    marginBottom: 15,
  },
});

export {WelcomeToYourAccount};
