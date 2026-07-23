import React, {useState} from 'react';
import {StyleSheet, Text, TextInput, View} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import {Button} from '../..';
import {globalStyles} from '../../../helpers/globalStyles';
import {useDispatch, useSelector} from 'react-redux';
import {UPDATE_PASSCODE} from '../../../redux/actions/types';
import {getRegisterPasscodeReselector} from '../../../redux/selectors';

const styles = StyleSheet.create({
  passcodeMainText: {
    fontSize: 15,
    lineHeight: 18,
    letterSpacing: -0.24,
  },
  passcodeMainSubText: {
    fontSize: 13,
    lineHeight: 18,
    letterSpacing: -0.08,
    color: '#000000',
    marginTop: 21,
    paddingVertical: 20,
  },
  passcodeView: {
    flexDirection: 'row',
    width: 230,
    height: 50,
    borderWidth: 1,
    borderColor: 'gray',
    borderRadius: 5,
    padding: 3,
  },
  passcodeViewLeft: {
    flex: 1,
  },
  passcodeViewRight: {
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
    borderColor: 'gray',
    marginHorizontal: 5,
  },
  codeEntered: {
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 13,
    borderWidth: 1,
    borderColor: 'gray',
    backgroundColor: 'gray',
    marginHorizontal: 5,
  },
  codeText: {
    fontSize: 10,
    color: '#000000',
  },
  codeTextEntered: {
    fontSize: 10,
    color: 'gray',
  },
  inputText: {
    width: '100%',
    height: '100%',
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
    opacity: 0.5,
  },
});

const StepFour = ({onNext}) => {
  const [hideDots, setHideDots] = useState(false);
  const passcode = useSelector(state => getRegisterPasscodeReselector(state));
  const dispatch = useDispatch();
  const passcodeLength = passcode.length;

  const updateText = value => {
    dispatch({
      type: UPDATE_PASSCODE,
      payload: value,
    });
  };

  const buildPinDots = () => {
    return [1, 2, 3, 4, 5].map((data, index) => {
      return (
          <View
              key={index}
              style={
                passcodeLength > index ?
                    hideDots ?
                        styles.code :
                        styles.codeEntered :
                    styles.code
              }
          >
            <Text
                style={
                  hideDots ?
                      styles.codeText :
                      styles.codeTextEntered
                }
            >{passcode[index]}</Text>
          </View>
      );
    });
  };

  const handlePasswordVisibility = () => {
    setHideDots(prevState => !prevState);
  };

  const isBtnDisabled = passcodeLength === 5;

  return (
      <>
        <Text style={styles.passcodeMainText}>Create your 5-digit passcode to
          sign in to
          app. Later you can choose to sign in with Face or Touch ID from the
          settings.</Text>
        <View style={[globalStyles.p20, globalStyles.aic, globalStyles.jcc]}>
          <Text style={styles.passcodeMainSubText}>Please enter the 5-digit
            passcode</Text>
          <View style={styles.passcodeView}>
            <View style={styles.passcodeViewLeft}>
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
            <View style={styles.passcodeViewRight}>
              <Icon
                  name={hideDots ? 'eye-off' : 'eye'}
                  style={styles.inputIcon}
                  onPress={handlePasswordVisibility}
              />
            </View>
          </View>
        </View>
        <Button
            text="Next"
            icon={<Icon
                name="arrow-right"
                size={20.6}
                color={!isBtnDisabled ? '#000000' : '#ffffff'}
            />}
            buttonStyle={globalStyles.mt30}
            onPress={onNext}
            disabled={!isBtnDisabled}
        />
      </>
  );
};

export {StepFour};
