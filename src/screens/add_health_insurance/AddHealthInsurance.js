import React, {useEffect, useState} from 'react';
import {KeyboardAwareScrollView} from '@codler/react-native-keyboard-aware-scroll-view';
import {globalStyles} from '../../helpers/globalStyles';
import {BackHandler} from 'react-native';
import {SplitProgressBar} from '../../components';
import {
  HealthInsuranceFinalBits,
  HealthInsuranceReviewDetails,
  HealthInsuranceStepOne,
  HealthInsuranceStepThree,
  HealthInsuranceStepTwo,
  HealthInsuranceSuccessPage,
} from '../../components/add_health_insurance_components';
import {useDispatch} from 'react-redux';

const AddHealthInsurance = ({route, navigation}) => {
  const [stepIndex, setStepIndex] = useState(1);
  const dispatch = useDispatch();
  const addPolicy = route?.params?.addPolicy ?? '';

  useEffect(() => {
    if (addPolicy) {
      dispatch({
        type: 'reset_health_insurance_data',
      });
    }
  }, []);

  useEffect(() => {
    const backAction = () => {
      if (stepIndex > 1) {
        if (stepIndex === 6) {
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
        return <HealthInsuranceStepOne
            onNext={goToNextScreen}
        />;
      case 2:
        return <HealthInsuranceStepTwo
            onNext={goToNextScreen}
            goToStep={goToStep}
        />;
      case 3:
        return <HealthInsuranceStepThree
            onNext={goToNextScreen}
            goToStep={goToStep}
        />;
      case 4:
        return <HealthInsuranceFinalBits
            onNext={goToNextScreen}
            goToStep={goToStep}
        />;
      case 5:
        return <HealthInsuranceReviewDetails
            onNext={goToNextScreen}
            goToStep={goToStep}
        />;
      case 6:
        return <HealthInsuranceSuccessPage
            onNext={goToNextScreen}
            goToStep={goToStep}
        />;
      case 7:
        return '';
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
          stepIndex !== 6 && (
              <SplitProgressBar
                  stepCount={getCurrentStep()}
                  totalSteps={5}
                  barcolor={'rgb(78, 142, 197)'}
              />
          )
        }
        {buildStepComponent()}
      </KeyboardAwareScrollView>
  );
};

export {AddHealthInsurance};
