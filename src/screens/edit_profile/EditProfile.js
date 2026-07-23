import React, {useState} from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {Button, FloatingLabelTextInput} from '../../components';
import {Picker} from '@react-native-picker/picker';
import {globalStyles} from '../../helpers/globalStyles';
import {getPlatformBasedColor, GLOBAL_FONT_FAMILY} from '../../helpers/utils';
import welcomeBg from '../../../asserts/Images/welcomeBg.png';
import FontAwesomeIcon from 'react-native-vector-icons/FontAwesome';

const EditProfile = () => {
  const [title, setTitle] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [address1, setAddress1] = useState('');
  const [address2, setAddress2] = useState('');
  const [town, setTown] = useState('');
  const [county, setCounty] = useState('');
  const [postcode, setPostCode] = useState('');
  const [country, setCountry] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');

  const [showView, setShowView] = useState(false);

  const backgroundView = () => {
    return <Image
        source={welcomeBg}
        style={styles.iosWelcomebg}
    />;
  };

  const handleTitle = (data) => {
    setTitle(data);
  };

  const handleFirstName = (data) => {
    setFirstName(data);
  };

  const handleLastName = (data) => {
    setLastName(data);
  };

  const handleEmail = (data) => {
    setEmail(data);
  };

  const handlePhoneNumber = (data) => {
    setPhoneNumber(data);
  };

  const handleAddress1 = (data) => {
    setAddress1(data);
  };

  const handleAddress2 = (data) => {
    setAddress2(data);
  };

  const handleTown = (data) => {
    setTown(data);
  };

  const handleCounty = (data) => {
    setCounty(data);
  };

  const handlePostCode = (data) => {
    setPostCode(data);
  };

  const handleCountry = (data) => {
    setCountry(data);
  };

  const handleDateOfBirth = (data) => {
    setDateOfBirth(data);
  };

  const onNext = () => {

  };

  const showHide = () => {
    if (showView) {
      return <Picker
          selectedValue={title}
          style={{
            height: 200,
            width: '100%',
            backgroundColor: 'lightgray',
            position: 'absolute',
            bottom: 0,
          }}
          onValueChange={(itemValue, itemIndex) => setTitle(itemValue)}
          doneText="Done"
      >
        <Picker.Item label="Mr" value="Mr"/>
        <Picker.Item label="Mrs" value="Mrs"/>
        <Picker.Item label="Miss" value="Miss"/>
      </Picker>;
    } else {
      return null;
    }
  };

  return (
      <View style={globalStyles.containerColor}>
        <ScrollView>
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
          <View style={styles.formContainer}>
            <Text style={styles.titleText}>Joe Gibbins</Text>
            {/* <View style={styles.userTitle}>
                    <FloatingLabelTextInput
                        attrName="title"
                        title="Title"
                        keyboardType={'default'}
                        value={title}
                        updateMasterState={handleTitle}
                    />
                </View> */}
            <Pressable
                style={[globalStyles.fdr, globalStyles.aic, {marginTop: 30}]}
                onPress={() => setShowView(previousState => !previousState)}>
              <Text style={styles.userTitle}>{title}</Text>
              <FontAwesomeIcon name="angle-down" size={30}
                               style={{marginLeft: -40}}/>
            </Pressable>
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
                  attrName="email"
                  title="Email address"
                  keyboardType={'email-address'}
                  value={email}
                  updateMasterState={handleEmail}
              />
            </View>
            <View style={styles.userDetails}>
              <FloatingLabelTextInput
                  attrName="phoneNumber"
                  title="Phone Number"
                  keyboardType={'numeric'}
                  value={phoneNumber}
                  disablePaste={true}
                  updateMasterState={handlePhoneNumber}
              />
            </View>
            <View style={styles.userDetails}>
              <FloatingLabelTextInput
                  attrName="address1"
                  title="Address line 1"
                  keyboardType={'default'}
                  value={address1}
                  updateMasterState={handleAddress1}
              />
            </View>
            <View style={styles.userDetails}>
              <FloatingLabelTextInput
                  attrName="address2"
                  title="Address line 2"
                  keyboardType={'default'}
                  value={address2}
                  updateMasterState={handleAddress2}
              />
            </View>
            <View style={styles.userDetails}>
              <FloatingLabelTextInput
                  attrName="town"
                  title="Town/City"
                  keyboardType={'default'}
                  value={town}
                  updateMasterState={handleTown}
              />
            </View>
            <View style={styles.userDetails}>
              <FloatingLabelTextInput
                  attrName="county"
                  title="County"
                  keyboardType={'default'}
                  value={county}
                  updateMasterState={handleCounty}
              />
            </View>
            <View style={styles.userDetails}>
              <FloatingLabelTextInput
                  attrName="postcode"
                  title="Postcode"
                  keyboardType={'default'}
                  value={postcode}
                  updateMasterState={handlePostCode}
              />
            </View>
            <View style={styles.userDetails}>
              <FloatingLabelTextInput
                  attrName="country"
                  title="Country"
                  keyboardType={'default'}
                  value={country}
                  updateMasterState={handleCountry}
              />
            </View>
            <View style={styles.userDetails}>
              <FloatingLabelTextInput
                  attrName="dateOfBirth"
                  title="Date of birth: DD MMM YYYY"
                  keyboardType={'default'}
                  value={dateOfBirth}
                  updateMasterState={handleDateOfBirth}
              />
            </View>
            <Button
                text={'Update Changes'}
                buttonStyle={styles.aistButton}
                onPress={onNext}
            />
          </View>
          <View style={{height: 40}}/>
        </ScrollView>
        {showHide()}
      </View>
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
  formContainer: {
    marginHorizontal: 30,
  },
  titleText: {
    fontFamily: GLOBAL_FONT_FAMILY.HEADING.SemiBold,
    fontSize: 32,
    // lineHeight: 24,
    color: 'rgb(51, 51, 51)',
    marginTop: 18,
    textAlign: 'center',
    // marginLeft: 18,
  },
  userTitle: {
    width: '60%',
    height: 60,
    borderColor: 'rgb(201, 201, 201)',
    borderRadius: 6,
    borderWidth: 1,
    backgroundColor: 'white',
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    textAlign: 'left',
    fontSize: 15,
    paddingLeft: 15,
    paddingTop: 20,
  },
  userDetails: {
    marginTop: 15,
  },
  aistButton: {
    width: 250,
    alignSelf: 'center',
    marginTop: 30,
  },
});

export {EditProfile};
