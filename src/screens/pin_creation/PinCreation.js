import React, {useState} from 'react';
import {SafeAreaView, StyleSheet, Text, TextInput, View} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import {globalStyles} from '../../helpers/globalStyles';
import {ProgressBarWithTitle} from '../../components/progress_bar_with_title/ProgressBarWithTitle';
import {GLOBAL_FONT_FAMILY} from '../../helpers/utils';

const PinCreation = props => {
  const [text, setText] = useState('');
  const updateText = value => {
    setText(value);
    if (text.length > 5) {
      console.log('Naviagte to Re');
    }
  };

  const buildPinDots = () => {
    const pinLength = text.length;
    console.log('gjfsdgjfds' + pinLength);
    return [1, 2, 3, 4, 5].map((data, index) => {
      // console.log("Data: "+data+" index: "+index+" PinLength: "+pinLength);
      return <View
          style={pinLength > index ? styles.codeEntered : styles.code}/>;
    });
  };
  const handlePasswordVisibility = () => {
    console.log('Test');
  };
  return (
      <SafeAreaView style={[globalStyles.fl1, globalStyles.containerColor]}>
        <View style={globalStyles.p15}>
          <ProgressBarWithTitle
              title="Create your 5-digit passcode"
              stepCount={1}
              totalSteps={2}
              percentage={50}
              style={[globalStyles.mb10, styles.progressBarComponent]}
          />
          <Text style={globalStyles.h2}>Reset your 5-digit passcode to sign in
            to app. Later you can choose to sign in with Face or Touch ID from
            the settings.</Text>
          <View style={[globalStyles.p20, globalStyles.aic, globalStyles.jcc]}>
            <Text style={[globalStyles.p20]}>
              Please enter the 5-digit passcode
            </Text>
            <TextInput
                keyboardType="number-pad"
                autoFocus={true}
                onChangeText={updateText}
                selectionColor="transparent"
                style={styles.inputText}
            />
            <View style={styles.dotsContainer}>
              <View style={styles.pinDotsView}>
                {buildPinDots()}
              </View>
              <Icon
                  name={'eye-off'}
                  style={styles.inputIcon}
                  onPress={handlePasswordVisibility}
              />
            </View>

          </View>
        </View>
      </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  progressBarComponent: {
    marginTop: 50,
  },
  code: {
    width: 13,
    height: 13,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: 'gray',
  },
  inputIcon: {
    position: 'absolute',
    top: 12,
    right: 0,
    fontSize: 20,
    opacity: 0.5,
    zIndex: 5,
    marginRight: 4,
  },
  codeEntered: {
    width: 13,
    height: 13,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: 'gray',
    backgroundColor: 'gray',
  },
  inputText: {
    height: 50,
    width: '50%',
    borderColor: 'black',
    borderWidth: 2,
    borderRadius: 5,
    fontFamily: GLOBAL_FONT_FAMILY.Medium,
    fontSize: 24,
    textAlign: 'center',
    color: 'transparent',
  },
  dotsContainer: {
    marginTop: -49,
    height: 48,
    width: '49%',
    borderColor: '#ffffff',
    borderWidth: 2,
    borderRadius: 5,
    flexDirection: 'row',
  },
  pinDotsView: {
    marginLeft: 15,
    flexDirection: 'row',
    width: '65%',
    height: 45,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});

export {PinCreation};
