import React, {useEffect, useState} from 'react';
import {BackHandler} from 'react-native';
import {SplitProgressBar} from '../../components';
import {KeyboardAwareScrollView} from '@codler/react-native-keyboard-aware-scroll-view';
import {globalStyles} from '../../helpers/globalStyles';
import {useDispatch} from 'react-redux';
import {
  RecoveryInsuranceFinalBits,
  RecoveryInsurancePolicyDetails,
  RecoveryInsuranceReviewDetails,
  RecoveryInsuranceSuccessfull,
  RecoveryVehicleDetails,
  RecoveryVehicleRegistration,
} from '../../components/add_recovery_policy_components';
import {RESET_RECOVERY_INSURANCE_DATA} from '../../redux/actions/types';

const AddRecoveryPolicy = ({route, navigation}) => {
  const [stepIndex, setStepIndex] = useState(1);
  const dispatch = useDispatch();
  const addPolicy = route?.params?.addPolicy ?? '';

  useEffect(() => {
    if (addPolicy) {
      dispatch({
        type: RESET_RECOVERY_INSURANCE_DATA,
      });
    }
  }, []);

  useEffect(() => {
    const backAction = () => {
      if (stepIndex > 1) {
        if (stepIndex === 6) {
          dispatch({
            type: RESET_RECOVERY_INSURANCE_DATA,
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
        if (stepIndex === 6) {
          dispatch({
            type: RESET_RECOVERY_INSURANCE_DATA,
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
      case 2:
        return 1;
      case 3:
        return 2;
      case 4:
        return 3;
      case 5:
        return 4;
      case 6:
        return 5;
      default:
        return 0;
    }
  };

  const buildStepComponent = () => {
    switch (stepIndex) {
      case 1:
        return <RecoveryVehicleRegistration onNext={goToNextScreen}/>;
      case 2:
        return <RecoveryVehicleDetails onNext={goToNextScreen}
                                       goToStep={goToStep}/>;
      case 3:
        return <RecoveryInsurancePolicyDetails onNext={goToNextScreen}/>;
      case 4:
        return <RecoveryInsuranceFinalBits onNext={goToNextScreen}/>;
      case 5:
        return <RecoveryInsuranceReviewDetails
            onNext={goToNextScreen}
            goToStep={goToStep}
        />;
      case 6:
        return <RecoveryInsuranceSuccessfull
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

export {AddRecoveryPolicy};
