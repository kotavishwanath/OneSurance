import React from 'react';
import {Text, View} from 'react-native';
import PropTypes from 'prop-types';
import {Progressbar} from '../index';
import {styles} from './ProgressBarWithTitleStyles';

const ProgressBarWithTitle = (props) => {
  const {title, stepCount, totalSteps, percentage, style} = props;
  return (
      <View style={style}>
        <Text style={styles.titleText}>{title}</Text>
        <View style={styles.pbwcView}>
          <View style={styles.pbwcViewLeft}>
            <Progressbar percentage={percentage}/>
          </View>
          <View style={styles.pbwcViewRight}>
            <Text style={styles.stepCountText}>{stepCount}/</Text>
            <Text style={styles.totalStepCountText}>{totalSteps}</Text>
          </View>
        </View>
      </View>
  );
};

ProgressBarWithTitle.propTypes = {
  title: PropTypes.string,
  stepCount: PropTypes.number,
  totalSteps: PropTypes.number,
  percentage: PropTypes.number,
  style: PropTypes.object,
};

export {ProgressBarWithTitle};
