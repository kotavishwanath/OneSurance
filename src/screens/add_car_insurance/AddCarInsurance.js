import React, {useEffect, useState} from 'react';
import {BackHandler, StatusBar} from 'react-native';
import {SplitProgressBar} from '../../components';
import {KeyboardAwareScrollView} from '@codler/react-native-keyboard-aware-scroll-view';
import {
  CarRemainders,
  FinalCarInsuranceBits,
  ReviewCarInsuranceDetails,
  SelectVehicleType,
  StepOne,
  StepThree,
  StepTwo,
} from '../../components/add_car_insurance_components';
import {RESET_CAR_INSURANCE_DATA} from '../../redux/actions/types';
import {globalStyles} from '../../helpers/globalStyles';
import {useDispatch} from 'react-redux';

const AddCarInsurance = ({route, navigation}) => {
  const [stepIndex, setStepIndex] = useState(1);
  const dispatch = useDispatch();
  const from = route?.params?.from ?? '';
  const addPolicy = route?.params?.addPolicy ?? '';

  useEffect(() => {
    if (from) {
      goToNextScreen();
    }
    if (addPolicy) {
      dispatch({
        type: RESET_CAR_INSURANCE_DATA,
      });
    }
  }, []);

  useEffect(() => {
    const backAction = () => {
      if (from && stepIndex === 2) {
        dispatch({
          type: RESET_CAR_INSURANCE_DATA,
        });
        navigation.goBack();
      } else if (stepIndex > 1) {
        if (stepIndex === 7) {
          dispatch({
            type: RESET_CAR_INSURANCE_DATA,
          });
          // setStepIndex(1)
          navigation.goBack();
        } else setStepIndex(prevState => prevState - 1);
      } else navigation.goBack();
      return true;
    };

    const hardwareBackHandler = BackHandler.addEventListener(
        'hardwareBackPress', backAction);

    return () => hardwareBackHandler.remove();
  }, [stepIndex]);

  useEffect(() => {
    return navigation.addListener('beforeRemove', e => {
      console.log('StepIndex: ' + stepIndex);
      if (from && stepIndex === 2) {
        dispatch({
          type: RESET_CAR_INSURANCE_DATA,
        });
        return null;
      } else if (stepIndex > 1) {
        if (stepIndex === 7) {
          dispatch({
            type: RESET_CAR_INSURANCE_DATA,
          });
          // setStepIndex(1)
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
      case 2:
      case 3:
        return 1;
      case 4:
        return 2;
      case 5:
        return 3;
      case 6:
        return 4;
      case 7:
        return 5;
      default:
        return 0;
    }
  };

  const buildStepComponent = () => {
    switch (stepIndex) {
      case 1:
        return <SelectVehicleType onNext={goToNextScreen}/>;
      case 2:
        return <StepOne onNext={goToNextScreen} goToStep={goToStep}/>;
      case 3:
        return <StepTwo onNext={goToNextScreen} goToStep={goToStep}/>;
      case 4:
        return <StepThree onNext={goToNextScreen}/>;
      case 5:
        return <CarRemainders onNext={goToNextScreen}/>;
      case 6:
        return <ReviewCarInsuranceDetails
            onNext={goToNextScreen}
            goToStep={goToStep}
        />;
      case 7:
        return <FinalCarInsuranceBits
            onNext={goToNextScreen}
            goToStep={goToStep}
        />;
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

        <StatusBar
            translucent={true}
            barStyle="light-content"
            backgroundColor="transparent"
        />
        {
          getCurrentStep() <= 4 && (
              <SplitProgressBar
                  stepCount={getCurrentStep()}
                  totalSteps={4}
                  barcolor={'rgb(135, 99, 180)'}
              />
          )
        }
        {buildStepComponent()}
      </KeyboardAwareScrollView>
  );
};

export {AddCarInsurance};

