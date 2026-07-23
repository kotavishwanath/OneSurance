import React, {useEffect, useState} from 'react';
import {KeyboardAwareScrollView} from '@codler/react-native-keyboard-aware-scroll-view';
import {globalStyles} from '../../helpers/globalStyles';
import {BackHandler} from 'react-native';
import {SplitProgressBar} from '../../components';
import {
  CriticalInsuranceFinalBits,
  CriticalInsuranceReviewDetails,
  CriticalInsuranceStepOne,
  CriticalInsuranceStepThree,
  CriticalInsuranceStepTwo,
  CriticalInsuranceSuccessPage,
} from '../../components/add_critical_illness_insurance_components';
import {useDispatch} from 'react-redux';

const AddCriticalIllnessInsurance = ({route, navigation}) => {
  const [stepIndex, setStepIndex] = useState(1);
  const dispatch = useDispatch();
  const addPolicy = route?.params?.addPolicy ?? '';

  useEffect(() => {
    if (addPolicy) {
      dispatch({
        type: 'reset_critical_illness_data',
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
        return <CriticalInsuranceStepOne
            onNext={goToNextScreen}
        />;
      case 2:
        return <CriticalInsuranceStepTwo
            onNext={goToNextScreen}
            goToStep={goToStep}
        />;
      case 3:
        return <CriticalInsuranceStepThree
            onNext={goToNextScreen}
            goToStep={goToStep}
        />;
      case 4:
        return <CriticalInsuranceFinalBits
            onNext={goToNextScreen}
            goToStep={goToStep}
        />;
      case 5:
        return <CriticalInsuranceReviewDetails
            onNext={goToNextScreen}
            goToStep={goToStep}
        />;
      case 6:
        return <CriticalInsuranceSuccessPage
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

export {AddCriticalIllnessInsurance};
