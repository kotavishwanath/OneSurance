import React, {useEffect, useState} from 'react';
import {BackHandler} from 'react-native';
import {SplitProgressBar} from '../../components';
import {KeyboardAwareScrollView} from '@codler/react-native-keyboard-aware-scroll-view';
import {globalStyles} from '../../helpers/globalStyles';
import {
  GasElectricityDetails,
  GasElectricityFinalBits,
  GasElectricityPostcode,
  GasElectricityReviewDetails,
  GasElectricitySuccess,
} from '../../components/add_gas_electricity_bills';
import {RESET_GAS_ELECTRICITY_DATA} from '../../redux/actions/types';
import {useDispatch} from 'react-redux';

const AddGasElectricityBills = ({route, navigation}) => {
  const [stepIndex, setStepIndex] = useState(1);
  const dispatch = useDispatch();
  const addPolicy = route?.params?.addPolicy ?? '';

  useEffect(() => {
    if (addPolicy) {
      dispatch({
        type: RESET_GAS_ELECTRICITY_DATA,
      });
    }
  }, []);

  useEffect(() => {
    const backAction = () => {
      if (stepIndex > 1) {
        if (stepIndex === 5) {
          dispatch({
            type: RESET_GAS_ELECTRICITY_DATA,
          });
          navigation.goBack();
        } else setStepIndex(prevState => prevState - 1);
      } else navigation.goBack();
      return true;
    };
    const backHandler = BackHandler.addEventListener('hardwareBackPress',
        backAction);
    return () => backHandler.remove();
  }, [stepIndex]);

  useEffect(() => {
    return navigation.addListener('beforeRemove', e => {
      if (stepIndex > 1) {
        if (stepIndex === 5) {
          dispatch({
            type: RESET_GAS_ELECTRICITY_DATA,
          });
          return null;
        } else {
          e.preventDefault();
          setStepIndex(prevState => prevState - 1);
        }
      }
    });
  }, [stepIndex]);

  const goToNextScreen = () => {
    setStepIndex(index => index + 1);
  };

  const goToStep = index => {
    setStepIndex(index);
  };

  const getCurrentStep = () => {
    switch (stepIndex) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 3:
        return 3;
      case 4:
        return 4;
      case 5:
        return 5;
      default:
        return 0;
    }
  };

  const buildStepComponent = () => {
    switch (stepIndex) {
      case 1:
        return (
            <GasElectricityPostcode
                onNext={goToNextScreen}
                goToStep={goToStep}
            />
        );
      case 2:
        return (
            <GasElectricityDetails
                onNext={goToNextScreen}
            />
        );
      case 3:
        return (
            <GasElectricityFinalBits
                onNext={goToNextScreen}
                goToStep={goToStep}
            />
        );
      case 4:
        return (
            <GasElectricityReviewDetails
                onNext={goToNextScreen}
                goToStep={goToStep}
            />
        );
      case 5:
        return (
            <GasElectricitySuccess
                onNext={goToNextScreen}
                goToStep={goToStep}
            />
        );
    }
  };

  return (

      <KeyboardAwareScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={[
            globalStyles.flgr1,
            globalStyles.p18,
            globalStyles.containerColor]}
      >
        {
          getCurrentStep() <= 4 && (
              <SplitProgressBar
                  stepCount={getCurrentStep()}
                  totalSteps={4}
                  barcolor={'rgb(151, 98, 15)'}
              />
          )
        }
        {buildStepComponent()}
      </KeyboardAwareScrollView>

  );
};

export {AddGasElectricityBills};
