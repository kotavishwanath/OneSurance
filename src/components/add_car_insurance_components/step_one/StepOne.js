import React, {useState} from 'react';
import {Image, Keyboard, Text, TextInput, View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import axios from 'axios';
import axiosInstance from '../../../helpers/axiosInstance';
import Toast from 'react-native-simple-toast';
import PropTypes from 'prop-types';
import {Button} from '../../index';
import Icon from 'react-native-vector-icons/Ionicons';
import {
  UPDATE_CAR_DETAILS,
  UPDATE_CAR_REGISTRATION_NUMBER,
} from '../../../redux/actions/types';
import styles from './StepOneStyles';
import {globalStyles} from '../../../helpers/globalStyles';
import {getInsuranceDisplayName} from '../../../helpers/utils';

const StepOne = ({onNext, goToStep}) => {
  const dispatch = useDispatch();
  const {productType, registrationNumber, objectId} = useSelector(
      state => state.addCarInsurance);
  const [errorMsg, setErrorMsg] = useState('');
  const {customerId} = useSelector(state => state.userData);

  const handleRegistrationNumberChange = text => {
    dispatch({
      type: UPDATE_CAR_REGISTRATION_NUMBER,
      payload: text,
    });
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
              type: UPDATE_CAR_DETAILS,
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
              type: UPDATE_CAR_DETAILS,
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
/*
  //Old version of DVLA API
  const getCarDetails = () => {
    Keyboard.dismiss();
    const data = {
      'registrationNumber': registrationNumber.replace(/ /g, ''),
    };

    axios.post(
        `https://driver-vehicle-licensing.api.gov.uk/vehicle-enquiry/v1/vehicles`,
        JSON.stringify(data),
        {
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
            'x-api-key': 'hnhuAWyOkv4bE5JoGg2d416hMggzCJLi4y6Qu3m3',//OldKey: sgpOermpTl6HEQSjwIxaD2eSLLkve7yG8begylHH
          },
        }).
        then(response => {
          const {status, data} = response;
          if (status === 200) {
            dispatch({
              type: UPDATE_CAR_DETAILS,
              payload: data,
            });
            onNext();
          } else {
            Toast.showWithGravity(
                error.response.data.errors[0].detail, Toast.LONG,
                Toast.BOTTOM);
          }
        }).
        catch(error => {
          console.log(error.response);
          setErrorMsg(error.response.data.errors[0].detail);
          setTimeout(() => {
            setErrorMsg('');
          }, 6000);

          // if(error.response.status === 400) {
          //   Toast.showWithGravity(error.response.data.errors[0].detail, Toast.LONG, Toast.BOTTOM);
          // }
          // if(error.response.status === 404) {
          //   Toast.showWithGravity(error.response.data.errors[0].title, Toast.LONG, Toast.BOTTOM);
          // }
        });
  };
*/
  const goToNextStep = () => {
    onNext();
  };

  const isButtonDisabled = registrationNumber === '';

  return (
      <View style={styles.aiso}>
        <Text style={styles.aisoHeading}>Your {getInsuranceDisplayName(
            productType)} Details</Text>
        <Text style={styles.aisoSubHeading}>Enter your {getInsuranceDisplayName(
            productType)} registration
          number:</Text>
        {
          errorMsg !== '' && (
              <View style={[
                globalStyles.fdr,
                globalStyles.aic,
                {marginLeft: 60, marginBottom: 5}]}>
                <Icon name="warning-outline" size={20} color={'#DB4747'}/>
                <Text style={styles.errorText}>Couldn't find your {productType}
                  details</Text>
              </View>
          )}
        <View style={styles.aisoTextInputWrapper}>
          <View style={styles.aisoTextInputWrapperLeft}>
            {/* <Text style={styles.aisoTextInputWrapperLeftText}>GB</Text> */}
            <Image source={require('../../../../asserts/Images/GB.png')}
                   resizeMode="contain" style={{width: '60%', height: '80%'}}/>
          </View>
          <View style={styles.aisoTextInputWrapperRight}>
            <TextInput
                style={styles.aisoTextInputWrapperRightInput}
                autoFocus={true}
                placeholder={`YOUR VEHICLE REG`}
                placeholderTextColor={'rgb(0,0,0)'}
                underlineColorAndroid={'transparent'}
                maxLength={8}
                value={registrationNumber.replace(/ /g, '')}
                autoCapitalize="characters"
                onChangeText={handleRegistrationNumberChange}
            />
          </View>
        </View>
        <Button
            buttonStyle={styles.aisoTextInputWrapperRightButton}
            text={`Find Your Vehicle`}
            disabled={isButtonDisabled}
            onPress={getBikeDetails}
        />
      </View>
  );
};

StepOne.propTypes = {
  onNext: PropTypes.func,
};

export {StepOne};
