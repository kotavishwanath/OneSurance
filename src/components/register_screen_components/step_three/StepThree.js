import React, {useEffect, useState} from 'react';
import {
  NativeEventEmitter,
  NativeModules,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import PropTypes from 'prop-types';
import {Button} from '../..';
import {globalStyles} from '../../../helpers/globalStyles';
import {useDispatch, useSelector} from 'react-redux';
import {getRegisterMobileNumberDataReselector} from '../../../redux/selectors';
import {UPDATE_ALERT_DATA} from '../../../redux/actions/types';

const RESEND_OTP_TIME_LIMIT = 30; // 30 secs

let resendOtpTimerInterval;

const styles = StyleSheet.create({
  textInput: {
    height: 48,
    width: 177,
    backgroundColor: '#ffffff',
    borderColor: '#000000',
    paddingHorizontal: 20,
    marginTop: 8,
    marginBottom: 40,
    borderWidth: 1,
    borderRadius: 4,
    fontSize: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  textMessage: {
    fontSize: 15,
    lineHeight: 18,
    letterSpacing: -0.24,
    textAlign: 'center',
  },
  number: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0729a4',
    lineHeight: 25,
    letterSpacing: 0.38,
    textAlign: 'center',
    marginTop: 8,
  },
  sendAgainView: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 21,
  },
  sendVerificationButton: {
    marginRight: 4,
  },
  orText: {
    fontSize: 15,
    lineHeight: 18,
    letterSpacing: -0.24,
    color: '#000000',
  },
  buttonText: {
    fontSize: 13,
    lineHeight: 15.6,
    letterSpacing: -0.35,
    color: '#0a3bec',
  },
  bottomView: {
    marginTop: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sixDigitText: {
    fontSize: 13,
    lineHeight: 18,
    letterSpacing: -0.08,
    color: '#000000',
    marginTop: 21,
  },
});

const StepThree = ({onNext}) => {
  const [code, setCode] = useState('');
  const [resendButtonDisabledTime, setResendButtonDisabledTime] = useState(
      RESEND_OTP_TIME_LIMIT);
  const {mobileNumber, countryData: {dial_code: dialCode}} = useSelector(
      state => getRegisterMobileNumberDataReselector(state));
  const dispatch = useDispatch();

  useEffect(() => {
    startResendOtpTimer();

    return () => {
      if (resendOtpTimerInterval) {
        clearInterval(resendOtpTimerInterval);
      }
    };
  }, [resendButtonDisabledTime]);

  const startResendOtpTimer = () => {
    if (resendOtpTimerInterval) {
      clearInterval(resendOtpTimerInterval);
    }
    resendOtpTimerInterval = setInterval(() => {
      if (resendButtonDisabledTime <= 0) {
        clearInterval(resendOtpTimerInterval);
      } else {
        setResendButtonDisabledTime(resendButtonDisabledTime - 1);
      }
    }, 1000);
  };

  const bridger = NativeModules.ReactBridger;
  const bridgerEmitter = new NativeEventEmitter(bridger);
  let bridgerData = null;

  const updateText = (value) => {
    setCode(value);
  };

  const didNotReceive = () => {
    // props.navigation.navigate('PinCreation')
    // Need to initiate same API call to get the OTP
  };

  const doAnAPICall = () => {
    /*
      axios.request( {
            method: "post",
            url: "/aaa",
            data: myData,
            onUploadProgress: (p) => {
              console.log(p);
              //this.setState({
                //fileprogress: p.loaded / p.total
              //})
            }


          }).then (data => {
            //this.setState({
              //fileprogress: 1.0,
            //})
          })
      */

    /*
    <CircularProgressBar
                  activeColor="darkviolet"
                  passiveColor="darkgrey"
                  baseColor="white"
                  width={15}
                  percent={35}
                  radius={50}
                  duration={1200}
                >
                <Text>Verifying ..</Text>
              </CircularProgressBar>
    */

  };

  const changeMobileNumber = () => {
    bridger.ChangeMobileNumber({'number': '+44 07404983528'});
    fetchedInfo();
  };

  const fetchedInfo = () => {
    bridgerData = bridgerEmitter.addListener('UpdatedMobileNumber', (data) => {
      let fullInfo = data['number'];
    });
  };

  const handleResendOtp = () => {
    if (resendButtonDisabledTime === 0) {
      resendOTP();
      dispatch({
        type: UPDATE_ALERT_DATA,
        payload: {
          type: 'success',
          text: 'We\'ve sent the verification code again to your mobile number.',
        },
      });
      setResendButtonDisabledTime(RESEND_OTP_TIME_LIMIT);
    } else {
      dispatch({
        type: UPDATE_ALERT_DATA,
        payload: {
          type: 'error',
          text: 'Please wait for few minutes to resend otp',
        },
      });
    }
  };

  const resendOTP = () => {
    // Send API for otp
  };

  const isDisabled = code.length === 6;

  return (
      <View style={globalStyles.aic}>
        <Text style={styles.textMessage}>Please enter the 6-digit code we sent
          to</Text>
        <Text style={styles.number}>{dialCode} {mobileNumber}</Text>
        <View style={styles.sendAgainView}>
          <TouchableOpacity
              style={styles.sendVerificationButton}
              onPress={handleResendOtp}
          >
            <Text style={styles.buttonText}>Send verification code again</Text>
          </TouchableOpacity>
          <Text style={styles.orText}>or</Text>
          <TouchableOpacity
              style={{marginLeft: 4}}
              onPress={changeMobileNumber}
          >
            <Text style={styles.buttonText}>Change mobile number</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.sixDigitText}>Please enter the 6-digit code</Text>
        <TextInput
            keyboardType="number-pad"
            placeholder="Verification Code"
            autoFocus={true}
            maxLength={6}
            textContentType={'oneTimeCode'}
            selectionColor="#000000"
            clearButtonMode="while-editing"
            value={code}
            onChangeText={updateText}
            style={styles.textInput}
        />
        <Button
            text="Verify"
            icon={<Icon name="arrow-right" size={20.6}
                        color={!isDisabled ? '#000000' : '#ffffff'}/>}
            buttonStyle={globalStyles.fluidWidth}
            onPress={onNext}
            disabled={!isDisabled}
        />
      </View>
  );
};

StepThree.propTypes = {
  number: PropTypes.string,
};

export {StepThree};
