import React, {useState} from 'react';
import {
  Platform,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {Button} from '../../components';
import {getPlatformBasedColor, GLOBAL_FONT_FAMILY} from '../../helpers/utils';
import {KeyboardAwareScrollView} from '@codler/react-native-keyboard-aware-scroll-view';
import {globalStyles} from '../../helpers/globalStyles';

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
    fontWeight: '500',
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

const CreatePasscode = ({navigation, route}) => {
  const [hideDots, setHideDots] = useState(false);
  const [passcode, setPasscode] = useState('');
  const from = route.params ? route.params.from : '';

  const passcodeLength = passcode.length;

  const updateText = code => {
    setPasscode(code);
  };

  const buildPinDots = () => {
    return [0, 1, 2, 3, 4].map((data) => {
      const hideDot = passcode[data] !== undefined;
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
                <Text style={styles.codeText}>{passcode[data]}</Text>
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

  const navigateToConfirmPasscode = () => {
    navigation.navigate('ConfirmCreatePasscode', {
      passcode,
      from,
    });
  };

  const isBtnDisabled = passcodeLength > 4;

  return (
      <KeyboardAwareScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={[styles.cps, globalStyles.containerColor]}
      >
        <StatusBar
            barStyle="light-content"
            backgroundColor="transparent"
            translucent={true}
        />
        <Text style={styles.cpsHeading}>Now, set up your 5 digit passcode</Text>
        <Text style={styles.cpsSubHeading}>You need this passcode when you want
          to login to this app next time.</Text>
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
            text={'Continue'}
            disabled={!isBtnDisabled}
            onPress={navigateToConfirmPasscode}
        />
      </KeyboardAwareScrollView>
  );
};

export {CreatePasscode};
