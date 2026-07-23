import React, {useEffect, useState} from 'react';
import {StyleSheet, View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {KeyboardAwareScrollView} from '@codler/react-native-keyboard-aware-scroll-view';
import FontAwesomeIcon from 'react-native-vector-icons/FontAwesome';
import Toast from 'react-native-simple-toast';
import axiosInstance from '../../helpers/axiosInstance';
import {
  Button,
  CustomDatePicker,
  FloatingLabelTextInput,
} from '../../components';
import UserTitlePicker
  from '../../components/user_title_picker/UserTitlePicker';
import {UPDATE_USER_DATA} from '../../redux/actions/types';
import {getPlatformBasedColor, GLOBAL_FONT_FAMILY} from '../../helpers/utils';
import {globalStyles} from '../../helpers/globalStyles';

const YourPersonalDetails = ({navigation: {goBack}}) => {
  const [title, setTitle] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [emailId, setEmail] = useState('');
  const [dob, setDob] = useState(null);

  const {
    customerId,
    title: rdTitle,
    firstName: rdFirstName,
    lastName: rdLastName,
    emailId: rdEmailId,
    dob: rdDob,
    msisdn,
    lastLoggedIn,
  } = useSelector(state => state.userData);
  const dispatch = useDispatch();

  useEffect(() => {
    setTitle(rdTitle);
    setFirstName(rdFirstName);
    setLastName(rdLastName);
    setEmail(rdEmailId);
    setDob(rdDob ? new Date(rdDob) : null);
  }, []);

  const handleTitle = (data) => {
    setTitle(data);
  };

  const handleFirstName = (attrName, data) => {
    setFirstName(data);
  };

  const handleLastName = (attrName, data) => {
    setLastName(data);
  };

  const handleEmail = (attrName, data) => {
    setEmail(data);
  };

  const handleDateOfBirth = (date) => {
    setDob(date);
  };

  const getDMYFromDateString = dateString => {
    if (dateString) {
      const splitDateString = ('' + dateString).split(' ');
      return `${splitDateString[1]} ${splitDateString[2]} ${splitDateString[3]}`;
    } else return '';
  };

  const handleSubmit = () => {
    const data = {
      title,
      firstName,
      lastName,
      emailId,
      dob: getDMYFromDateString(dob),
    };

    axiosInstance.put(
        `https://api.onesurance.co.uk/customer/${customerId}/profile/action/update?id=${customerId}`,
        JSON.stringify(data)).
        then(response => {
          console.log(response);
          const {status} = response.data;
          if (status === 'success') {
            dispatch({
              type: UPDATE_USER_DATA,
              payload: {customerId, ...data, msisdn, lastLoggedIn},
            });
            goBack();
          } else Toast.showWithGravity(
              'Something went wrong. Please try again.', Toast.LONG,
              Toast.BOTTOM);
        }).
        catch(error => {
          console.log(error.response);
        });
  };

  return (
      <KeyboardAwareScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={[
            globalStyles.flgr1,
            globalStyles.containerColor]}
      >
        <View style={styles.profileView}>
          <View
              style={{
                width: 131,
                height: 131,
                borderRadius: 55,
                backgroundColor: '#ffffff',
                justifyContent: 'center',
                alignItems: 'center',
              }}
          >
            <FontAwesomeIcon
                name="user-circle"
                size={131}
                style={styles.userProfile}
            />
          </View>
        </View>
        <View style={styles.formContainer}>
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
          <CustomDatePicker
              label="Date of birth: DD MMM YYYY"
              date={dob}
              onChange={handleDateOfBirth}
          />
          <Button
              text={'Update changes'}
              buttonStyle={globalStyles.mt25}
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
    marginTop: 44,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    //   position: 'absolute',
    //   top: 0,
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
    // marginLeft: 18,
  },
  subTitleText: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 15,
    lineHeight: 20,
    color: 'rgb(51, 51, 51)',
    marginTop: 9,
    marginRight: 18,
  },
  formContainer: {
    marginHorizontal: 18,
    marginTop: 29,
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
export {YourPersonalDetails};
