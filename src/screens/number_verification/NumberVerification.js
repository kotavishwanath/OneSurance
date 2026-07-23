import React, {useState} from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {globalStyles} from '../../helpers/globalStyles';
import {ProgressBarWithTitle} from '../../components/progress_bar_with_title/ProgressBarWithTitle';
import PropTypes from 'prop-types';
import {GLOBAL_FONT_FAMILY} from '../../helpers/utils';

const NumberVerification = props => {
  const [text, setText] = useState('');
  const {number} = props;
  const updateText = () => {
    console.log('tetsing....,.,.//');
  };
  const didnotReceive = () => {
    props.navigation.navigate('PinCreation');
  };
  return (
      <SafeAreaView style={[globalStyles.fl1, globalStyles.containerColor]}>
        <View style={globalStyles.p15}>
          <ProgressBarWithTitle
              title="Make sure to keep you safe!"
              stepCount={1}
              totalSteps={2}
              percentage={4}
              style={[globalStyles.mb10, styles.progressBarComponent]}
          />
          <Text style={[globalStyles.h2, globalStyles.textCenter]}>
            Please enter 6-digit code we sent to
          </Text>
          <View style={[globalStyles.p20, globalStyles.aic, globalStyles.jcc]}>
            <Text style={[globalStyles.p20]}>
              Please enter the 6-digit code
            </Text>
            {/* <View style={{ height:50, width:150, borderColor: '#ffffff', borderWidth: 2,borderColor:'black', borderRadius: 5, flexDirection:'row'}}>
                        <View style={{flexDirection:'row', width: '80%', height:45, justifyContent: 'space-between', alignItems:'center'}}>
                            <View style={styles.code}></View>
                            <View style={styles.code}></View>
                            <View style={styles.code}></View>
                            <View style={styles.code}></View>
                            <View style={styles.code}></View>
                        </View>
                        <Icon
                            name={'eye-off'}
                            style={styles.inputIcon}
                        />
                    </View> */}
            <TextInput
                keyboardType="number-pad"
                placeholder="Verification Code"
                autoFocus={true}
                onChangeText={updateText}
                style={styles.textInput}
            />

            <TouchableOpacity style={styles.textMessage}
                              onPress={didnotReceive}>
              <Text style={{color: 'blue'}}>
                I did not receive a text message
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
  );
};

NumberVerification.PropTypes = {
  number: PropTypes.string,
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
  },
  textInput: {
    height: 50,
    width: '40%',
    borderColor: 'black',
    borderWidth: 1,
    borderRadius: 5,
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 16,
    textAlign: 'center',
    // color:'transparent'
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 12,
    },
    shadowOpacity: 0.58,
    shadowRadius: 16.00,
    elevation: 24,
  },
  textMessage: {
    marginTop: 30,
  },
});

export {NumberVerification};
