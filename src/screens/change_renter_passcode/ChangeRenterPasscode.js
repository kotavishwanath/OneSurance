import React, {useState} from 'react';
import {Platform, StyleSheet, Text, TextInput, View} from 'react-native';
import {useSelector} from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {KeyboardAwareScrollView} from '@codler/react-native-keyboard-aware-scroll-view';
import Toast from 'react-native-simple-toast';
import Icon from 'react-native-vector-icons/Ionicons';
import axiosInstance from '../../helpers/axiosInstance';
import {Button} from '../../components';
import {getPlatformBasedColor, GLOBAL_FONT_FAMILY} from '../../helpers/utils';
import {globalStyles} from '../../helpers/globalStyles';

const ChangeRenterPasscode = ({route, navigation}) => {
  const [hideDots, setHideDots] = useState(false);
  const [confirmPasscode, setConfirmPasscode] = useState('');

  const {customerId} = useSelector(state => state.userData);

  const confirmPasscodeLength = confirmPasscode.length;

  const updateText = code => {
    setConfirmPasscode(code);
  };

  const buildPinDots = () => {
    return [0, 1, 2, 3, 4].map((data) => {
      const hideDot = confirmPasscode[data] !== undefined;
      if (!hideDots) {
        return (
            <View
                key={data}
                style={hideDot ? styles.codeEntered : styles.code}
            />
        );
      } else return (
          hideDot ? (
              <View key={data} style={styles.codeTransparent}>
                <Text style={styles.codeText}>{confirmPasscode[data]}</Text>
              </View>
          ) : (
              <View
                  key={data}
                  style={styles.code}
              />
          )
      );
    });
  };

  const handlePasswordVisibility = () => {
    setHideDots(prevState => !prevState);
  };

  const handleConfirm = () => {
    const {passcode} = route.params;
    if (passcode === confirmPasscode) {
      const data = {
        'passcode': confirmPasscode,
      };
      axiosInstance.post(
          `https://api.onesurance.co.uk/customer/${customerId}/passcode?id=${customerId}`,
          JSON.stringify(data)).
          then(response => {
            console.log(response);
            const {status} = response.data;
            if (status === 'success') {
              AsyncStorage.setItem('passcode', confirmPasscode);
              navigation.navigate('ChangePasscodeConfirmation');
            } else Toast.showWithGravity(
                'Something went wrong. Please try again.', Toast.LONG,
                Toast.BOTTOM);
          }).
          catch(errors => {
            console.log(errors.response);
            Toast.showWithGravity(error.response.data.message,
                Toast.LONG, Toast.BOTTOM);
          });
    } else Toast.showWithGravity('Passcode mismatch', Toast.LONG, Toast.BOTTOM);
  };

  const isBtnDisabled = confirmPasscodeLength > 4;

  return (
      <KeyboardAwareScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={[styles.cps, globalStyles.containerColor]}
      >
        <Text style={styles.cpsHeading}>Reconfirm your 5 digit passcode</Text>
        <Text style={styles.cpsSubHeading}>Please enter the same passcode you
          have entered in the previous step.</Text>
        <View style={globalStyles.aic}>
          <View style={styles.cpsPasscodeView}>
            <View style={styles.cpsPasscodeViewLeft}>
              <View style={styles.pinDotsView}>
                {buildPinDots()}
              </View>
              <TextInput
                  keyboardType="number-pad"
                  autoFocus={true}
                  onChangeText={updateText}
                  selectionColor="transparent"
                  selectTextOnFocus={false}
                  style={styles.inputText}
              />
            </View>
            <View style={styles.cpsPasscodeViewRight}>
              <Icon
                  name={
                    hideDots ?
                        Platform.OS === 'ios' ?
                            'ios-eye-off-outline' :
                            'md-eye-off' :
                        Platform.OS === 'ios' ?
                            'ios-eye-outline' :
                            'md-eye'
                  }
                  style={styles.inputIcon}
                  onPress={handlePasswordVisibility}
              />
            </View>
          </View>
        </View>
        <Button
            text={'Confirm'}
            disabled={!isBtnDisabled}
            // size="medium"
            onPress={handleConfirm}
        />
      </KeyboardAwareScrollView>
  );
};

const styles = StyleSheet.create({
  // cps - create passcode screen
  cps: {
    flexGrow: 1,
    // alignItems: 'center',
    padding: 18,
  },
  cpsHeading: {
    fontFamily: GLOBAL_FONT_FAMILY.Medium,
    fontSize: 22,
    lineHeight: 26,
    marginTop: 11,
    marginHorizontal: 50,
    textAlign: 'center',
    color: '#222222',
  },
  cpsSubHeading: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 15,
    lineHeight: 20,
    textAlign: 'center',
    color: '#333333',
    marginTop: 17,
    marginHorizontal: 50,
  },
  cpsPasscodeView: {
    flexDirection: 'row',
    width: 292,
    height: 56,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cccccc',
    borderRadius: 6,
    padding: 3,
    marginTop: 40,
    marginBottom: 30,
  },
  buttonView: {
    marginTop: 53,
    height: 50,
    width: '60%',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 6,
    backgroundColor: 'rgb(1,154,232)',
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  cpsPasscodeViewLeft: {
    flex: 1,
  },
  cpsPasscodeViewRight: {
    width: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  code: {
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 13,
    borderWidth: 1,
    borderColor: '#c4c4c4',
    marginHorizontal: 5,
  },
  codeTransparent: {
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 13,
    borderWidth: 1,
    borderColor: 'transparent',
    marginHorizontal: 5,
  },
  codeEntered: {
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 13,
    borderWidth: 1,
    borderColor: '#333333',
    backgroundColor: '#333333',
    marginHorizontal: 5,
  },
  codeText: {
    fontFamily: GLOBAL_FONT_FAMILY.SemiBold,
    fontSize: 18,
    color: '#333333',
  },
  inputText: {
    width: '100%',
    height: '100%',
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 24,
    textAlign: 'center',
    color: 'transparent',
    position: 'absolute',
    top: 0,
    left: 0,
    zIndex: 5,
  },
  dotsContainer: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#ffffff',
  },
  pinDotsView: {
    flexDirection: 'row',
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  inputIcon: {
    fontSize: 20,
    color: getPlatformBasedColor(),
  },
});

export {ChangeRenterPasscode};
