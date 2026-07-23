import React, {useEffect, useState} from 'react';
import {BackHandler, SafeAreaView} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {KeyboardAwareScrollView} from '@codler/react-native-keyboard-aware-scroll-view';
import {ProgressBarWithTitle} from '../../components/progress_bar_with_title/ProgressBarWithTitle';
import {CustomBackHeader} from '../../components';
import {
  OtpAlert,
  StepFive,
  StepFour,
  StepOne,
  StepSix,
  StepThree,
  StepTwo,
} from '../../components/register_screen_components';
import {globalStyles} from '../../helpers/globalStyles';

const getProgressbarDataByIndex = index => {
  let data = {
    label: '',
    percentage: 0,
    stepCount: 1,
  };
  switch (index) {
    case 1:
    case 2:
      data = {
        label: 'Little about you!',
        percentage: 0,
        stepCount: 1,
      };
      break;
    case 3:
      data = {
        label: 'Making sure to keep you safe!',
        percentage: 25,
        stepCount: 2,
      };
      break;
    case 4:
    case 5:
      data = {
        label: 'Create your 5-digit passcode',
        percentage: 50,
        stepCount: 3,
      };
      break;
    case 6:
    case 7:
      data = {
        label: 'Great job, almost there!',
        percentage: 75,
        stepCount: 4,
      };
      break;
    default:
      break;
  }
  return data;
};

const Register = () => {
  const [stepIndex, setStepIndex] = useState(1);
  const navigation = useNavigation();

  useEffect(() => {
    const backAction = () => {
      stepIndex > 0 ?
          setStepIndex(prevState => prevState - 1) :
          navigation.goBack();
      return true;
    };

    const backHandler = BackHandler.addEventListener('hardwareBackPress',
        backAction);

    return () => backHandler.remove();
  }, [stepIndex]);

  const goToNextScreen = () => {
    setStepIndex(index => index + 1);
  };

  const handleBack = () => {
    stepIndex > 1 ?
        setStepIndex(prevState => prevState - 1) :
        navigation.goBack();
  };

  const buildStepComponent = () => {
    switch (stepIndex) {
      case 1:
        return <StepOne onNext={goToNextScreen}/>;
      case 2:
        return <StepTwo onNext={goToNextScreen}/>;
      case 3:
        return <StepThree onNext={goToNextScreen}/>;
      case 4:
        return <StepFour onNext={goToNextScreen}/>;
      case 5:
        return <StepFive onNext={goToNextScreen}/>;
      case 6:
        return <StepSix/>;
    }
  };

  const {label, percentage, stepCount} = getProgressbarDataByIndex(stepIndex);

  return (
      <SafeAreaView style={[globalStyles.fl1, globalStyles.containerColor]}>
        {
          stepIndex === 3 || stepIndex === 4 ?
              <OtpAlert/> :
              <CustomBackHeader onBack={handleBack}/>
        }
        <KeyboardAwareScrollView
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={globalStyles.p16}
        >
          <ProgressBarWithTitle
              title={label}
              stepCount={stepCount}
              totalSteps={4}
              percentage={percentage}
              style={globalStyles.mb10}
          />
          {buildStepComponent()}
        </KeyboardAwareScrollView>
      </SafeAreaView>
  );
};

export {Register};
