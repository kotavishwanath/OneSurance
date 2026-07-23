import React, {useEffect, useState} from 'react';
import {BackHandler} from 'react-native';
import {SplitProgressBar} from '../../components';
import {KeyboardAwareScrollView} from '@codler/react-native-keyboard-aware-scroll-view';
import {globalStyles} from '../../helpers/globalStyles';
import {
  MortgageFinalBits,
  MortgageInformationSuccess,
  MortgagePolicyDetails,
  MortgagePostCode,
  MortgageReviewDetails,
} from '../../components/add_mortgage_information';
import {RESET_MORTGAGE_INSURANCE_DATA} from '../../redux/actions/types';
import {useDispatch} from 'react-redux';

const AddMortgageInformation = ({route, navigation}) => {
  const [stepIndex, setStepIndex] = useState(1);
  const dispatch = useDispatch();
  const addPolicy = route?.params?.addPolicy ?? '';

  useEffect(() => {
    if (addPolicy) {
      dispatch({
        type: RESET_MORTGAGE_INSURANCE_DATA,
      });
    }
  }, []);

  useEffect(() => {
    const backAction = () => {
      if (stepIndex > 1) {
        if (stepIndex === 5) {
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
        return <MortgagePostCode
            onNext={goToNextScreen}
            goToStep={goToStep}
        />;
      case 2:
        return <MortgagePolicyDetails
            onNext={goToNextScreen}
        />;
      case 3:
        return <MortgageFinalBits
            onNext={goToNextScreen}
            goToStep={goToStep}
        />;
      case 4:
        return <MortgageReviewDetails
            onNext={goToNextScreen}
            goToStep={goToStep}
        />;
      case 5:
        return <MortgageInformationSuccess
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
                  barcolor={'rgb(139, 109, 119)'}
              />
          )
        }
        {buildStepComponent()}
      </KeyboardAwareScrollView>
  );
};

export {AddMortgageInformation};
