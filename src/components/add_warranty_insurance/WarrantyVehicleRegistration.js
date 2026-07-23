import React, {useState} from 'react';
import {Image, Keyboard, StyleSheet, Text, TextInput, View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import axios from 'axios';
import axiosInstance from '../../helpers/axiosInstance';
import PropTypes from 'prop-types';
import {Button} from '../index';
import {GLOBAL_FONT_FAMILY} from '../../helpers/utils';
import {globalStyles} from '../../helpers/globalStyles';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {
  UPDATE_WARRANTY_VEHICLE_MODEL_DETAILS,
  UPDATE_WARRANTY_VEHICLE_REGISTRATION_NUMBER,
} from '../../redux/actions/types';

const WarrantyVehicleRegistration = ({onNext}) => {
  const dispatch = useDispatch();
  const {registrationNumber} = useSelector(state => state.addWarrantyInsurance);
  const [errorMsg, setErrorMsg] = useState('');
  const {customerId} = useSelector(state => state.userData);

  const handleRegistrationNumberChange = text => {
    dispatch({
      type: UPDATE_WARRANTY_VEHICLE_REGISTRATION_NUMBER,
      payload: text,
    });
  };
  const test = () => {
    onNext();
  };

  const getBikeDetails = () => { //28th November, 2024//
    console.log(registrationNumber, customerId);
    axiosInstance.get(
        `https://api.onesurance.co.uk/products/motor/insurance/find/vehicleBy/${registrationNumber.replace(/ /g, '')}?id=${customerId}`).
        then(response => {
          const {status, data} = response;
          console.log(data);
          if (status === 200) {
            dispatch({
              type: UPDATE_WARRANTY_VEHICLE_MODEL_DETAILS,
              payload: data,
            });
            onNext();
          } else {
            console.log(response);
          }
        }).
        catch(error => {
          console.log(error);
          setErrorMsg(error.response.message);
          setTimeout(() => {
            setErrorMsg('');
          }, 6000);
        });
  };

  /*
  //New version of DVLA API but replacing it with the our onsurance ⬆⬆⬆ API ⬆⬆⬆
  const getBikeDetails = () => {
    Keyboard.dismiss();
    const data = {
      'key_vrm': registrationNumber.replace(/ /g, ''),
      'v': '2',
      'api_nullitems': '1',
      'auth_apikey': '16e981be-3c5d-418f-b3f7-cb40036404aa'
    };
  
    axios.get(
        `https://uk1.ukvehicledata.co.uk/api/datapackage/VehicleAndMotHistory`,
        {
          params: data//JSON.stringify(data),
        },
        {
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json'//,
            //'auth_apikey': '16e981be-3c5d-418f-b3f7-cb40036404aa'
           // 'x-api-key': '16e981be-3c5d-418f-b3f7-cb40036404aa', // hnhuAWyOkv4bE5JoGg2d416hMggzCJLi4y6Qu3m3
          },
        }).
        then(response => {
          const {status, data} = response;
          console.log("Response ",response);
          if (status === 200) {
            dispatch({
              type: UPDATE_WARRANTY_VEHICLE_MODEL_DETAILS,
              payload: data,
            });
            console.log("Step 1: ", data);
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
  */

  const isButtonDisabled = registrationNumber === '';
  return (
      <View style={styles.aiso}>
        <Text style={styles.aisoHeading}>Your Vehicle Details</Text>
        <Text style={styles.aisoSubHeading}>Enter your vehicle rere registration
          number:</Text>
        {
          errorMsg !== '' && (
              <View style={[
                globalStyles.fdr,
                globalStyles.aic,
                {marginLeft: 60, marginBottom: 5}]}>
                <Ionicons name="warning-outline" size={20} color={'#DB4747'}/>
                <Text style={styles.errorText}>Couldn't find your vehicle
                  details</Text>
              </View>
          )}
        <View style={styles.aisoTextInputWrapper}>
          <View style={styles.aisoTextInputWrapperLeft}>
            {/* <Text style={styles.aisoTextInputWrapperLeftText}>GB</Text> */}
            <Image source={require('../../../asserts/Images/GB.png')}
                   resizeMode="contain" style={{width: '60%', height: '80%'}}/>
          </View>
          <View style={styles.aisoTextInputWrapperRight}>
            <TextInput
                style={styles.aisoTextInputWrapperRightInput}
                placeholder={'YOUR VEHICLE REG'}
                placeholderTextColor={'rgb(0,0,0)'}
                autoFocus={true}
                underlineColorAndroid={'transparent'}
                value={registrationNumber.replace(/ /g, '')}
                autoCapitalize="characters"
                onChangeText={handleRegistrationNumberChange}
            />
          </View>
        </View>
        <Button
            buttonStyle={styles.aisoTextInputWrapperRightButton}
            text={'Find Your Vehicle'}
            disabled={isButtonDisabled}
            onPress={getBikeDetails}
        />
      </View>
  );
};

WarrantyVehicleRegistration.propTypes = {
  onNext: PropTypes.func,
};

const styles = StyleSheet.create({
  // aiso - Add Insurance Step One
  aiso: {
    marginTop: 40,
  },
  aisoHeading: {
    fontFamily: GLOBAL_FONT_FAMILY.HEADING.Medium,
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
  errorText: {
    fontFamily: GLOBAL_FONT_FAMILY.SemiBold,
    color: '#DB4747',
    fontSize: 14,
    marginLeft: 5,
  },
});

export {WarrantyVehicleRegistration};
