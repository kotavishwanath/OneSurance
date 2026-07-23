import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import Timeline from 'react-native-timeline-flatlist';
import Icon from 'react-native-vector-icons/Feather';
import {Button} from '../..';
import {globalStyles} from '../../../helpers/globalStyles';

const StepSix = () => {
  const data = [
    {
      title: 'We learned about you',
      icon: <Icon name="check" size={15} color="#ffffff"/>,
    },
    {
      title: 'We confirmed your identity',
      icon: <Icon name="check" size={15} color="#ffffff"/>,
    },
    {
      title: 'You’ve created 5-digit passcode',
      icon: <Icon name="check" size={15} color="#ffffff"/>,
    },
    {
      title: 'You’ve turned on settings',
      icon: <Icon name="check" size={15} color="#ffffff"/>,
    },
    // {time: '', title: 'Event 5', description: 'Event 5 Description'}
  ];
  const createAccountAction = () => {
    console.log('NAvigate to dashboad');
  };
  return (
      <View style={globalStyles.fl1}>
        <Text style={styles.titleText}>
          Chris, we’ve got everything to create your account!
        </Text>
        <Timeline
            circleSize={18.8}
            circleColor="rgb(0,160,107)"
            lineColor="rgb(0,131,87)"
            titleStyle={{paddingBottom: 40, top: -10, fontSize: 15}}
            lineWidth={4}
            options={{
              style: {paddingTop: 26, marginLeft: '-15%'},
            }}
            innerCircle={'icon'}
            data={data}
        />
        <View style={styles.creatButton}>
          <Button
              text="Create Account"
              textStyle={{fontWeight: 'bold'}}
              icon={<Icon name="arrow-right" size={20.6} color="#ffffff"/>}
              buttonStyle={[globalStyles.mt30, {width: '90%'}]}
              onPress={createAccountAction}
          />
        </View>
      </View>
  );
};

const styles = StyleSheet.create({
  titleText: {
    fontWeight: 'bold',
    fontSize: 20,
  },
  creatButton: {
    justifyContent: 'center',
    alignItems: 'center',
    // paddingTop:63
  },
});

export {StepSix};
