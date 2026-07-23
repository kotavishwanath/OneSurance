import React, {useState} from 'react';
import {Image, Keyboard, StyleSheet, Text, TextInput, View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import axios from 'axios';
import PropTypes from 'prop-types';
import {Button} from '../index';
import {GLOBAL_FONT_FAMILY} from '../../helpers/utils';
import {getBikeRegistrationNumberReSelector} from '../../redux/selectors';
import {
  UPDATE_BIKE_MODEL_DETAILS,
  UPDATE_BIKE_REGISTRATION_NUMBER,
} from '../../redux/actions/types';
import Icon from 'react-native-vector-icons/Ionicons';

const BikeRegistration = ({onNext}) => {
  const dispatch = useDispatch();
  const bikeRegistrationNumber = useSelector(
      state => getBikeRegistrationNumberReSelector(state));
  const [errorMsg, setErrorMsg] = useState('');

  const handleRegistrationNumberChange = text => {
    dispatch({
      type: UPDATE_BIKE_REGISTRATION_NUMBER,
      payload: text,
    });
  };
  const test = () => {
    onNext();
  };

  const getBikeDetails = () => {
    Keyboard.dismiss();
    const data = {
      'registrationNumber': bikeRegistrationNumber,
    };
    axios.post(
        `https://driver-vehicle-licensing.api.gov.uk/vehicle-enquiry/v1/vehicles`,
        JSON.stringify(data),
        {
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
            'x-api-key': 'sgpOermpTl6HEQSjwIxaD2eSLLkve7yG8begylHH',
          },
        }).
        then(response => {
          const {status, data} = response;
          console.log(response);
          if (status === 200) {
            dispatch({
              type: UPDATE_BIKE_MODEL_DETAILS,
              payload: data,
            });
            onNext();
          } else {
            console.log(response);
          }
        }).
        catch(error => {
          console.log(error.response);
          setErrorMsg(error.response.data.errors[0].detail);
          setTimeout(() => {
            setErrorMsg('');
          }, 6000);
          //   console.log(error.response);
          //   if(error.response.status === 400) {
          //     Toast.showWithGravity(error.response.data.errors[0].detail, Toast.LONG, Toast.BOTTOM);
          //   }
          //   if(error.response.status === 404) {
          //     Toast.showWithGravity(error.response.data.errors[0].title, Toast.LONG, Toast.BOTTOM);
          //   }
        });
  };
  const isButtonDisabled = bikeRegistrationNumber === '';
  return (
      <View style={styles.aiso}>
        <Text style={styles.aisoHeading}>Your Bike Details</Text>
        <Text style={styles.aisoSubHeading}>Enter your bike registration
          number:</Text>
        {
          errorMsg !== '' && (
              <View style={[
                globalStyles.fdr,
                globalStyles.aic,
                {marginLeft: 60, marginBottom: 5}]}>
                <Icon name="warning-outline" size={20} color={'#DB4747'}/>
                <Text style={styles.errorText}>Couldnt find your bike
                  details</Text>
              </View>
          )}
        <View style={styles.aisoTextInputWrapper}>
          <View style={styles.aisoTextInputWrapperLeft}>
            {/* <Text style={styles.aisoTextInputWrapperLeftText}>GB</Text> */}
            <Image source={require('../../../asserts/Images/GB.png')}
                   resizeMode="contain" style={{width: '60%', height: '90%'}}/>
          </View>
          <View style={styles.aisoTextInputWrapperRight}>
            <TextInput
                style={styles.aisoTextInputWrapperRightInput}
                placeholder={'YOUR BIKE REG'}
                placeholderTextColor={'rgb(0,0,0)'}
                autoFocus={true}
                underlineColorAndroid={'transparent'}
                value={bikeRegistrationNumber.replace(/ /g, '')}
                autoCapitalize="characters"
                onChangeText={handleRegistrationNumberChange}
            />
          </View>
        </View>
        <Button
            buttonStyle={styles.aisoTextInputWrapperRightButton}
            text={'Find Your Bike'}
            disabled={isButtonDisabled}
            onPress={getBikeDetails}
        />
      </View>
  );
};

BikeRegistration.propTypes = {
  onNext: PropTypes.func,
};

const styles = StyleSheet.create({
  // aiso - Add Insurance Step One
  aiso: {
    marginTop: 40,
  },
  aisoHeading: {
    fontFamily: GLOBAL_FONT_FAMILY.Medium,
    fontSize: 20,
    lineHeight: 24,
    color: '#222222',
  },
  aisoSubHeading: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 16,
    lineHeight: 20,
    color: '#333333',
    marginTop: 9,
    marginBottom: 15,
  },
  aisoTextInputWrapper: {
    flexDirection: 'row',
    width: '100%',
    height: 60,
    borderRadius: 8,
    // marginTop: 17,
    marginBottom: 30,
    overflow: 'hidden',
  },
  aisoTextInputWrapperLeft: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    width: 60,
    height: '100%',
    backgroundColor: '#3046be',
  },
  aisoTextInputWrapperLeftText: {
    fontFamily: GLOBAL_FONT_FAMILY.Bold,
    fontSize: 16,
    color: '#ffffff',
  },
  aisoTextInputWrapperRight: {
    flex: 1,
    backgroundColor: '#fad26c',
  },
  aisoTextInputWrapperRightInput: {
    flex: 1,
    fontFamily: GLOBAL_FONT_FAMILY.Bold,
    fontSize: 24,
    color: '#000000',
    paddingHorizontal: 15,
  },
  aisoTextInputWrapperRightButton: {
    width: '100%',
    alignSelf: 'center',
  },
});

export {BikeRegistration};
