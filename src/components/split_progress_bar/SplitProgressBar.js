import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import PropTypes from 'prop-types';
import {GLOBAL_FONT_FAMILY} from '../../helpers/utils';

const styles = StyleSheet.create({
  // spb - Split Progress Bar
  spb: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    // marginTop: 20,
  },
  spbLeft: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  barView: {
    flex: 1,
    backgroundColor: 'rgb(1,154,232)',
    borderRadius: 10,
    height: 10,
  },
  splitView: {
    flex: 1,
    marginRight: 4,
    height: 10,
    borderRadius: 10,
    backgroundColor: 'rgb(196, 196, 196)',
    // borderColor: barcolor,
    // borderWidth: 1,
  },
  filledSplitView: {
    flex: 1,
    marginRight: 4,
    height: 10,
    borderRadius: 10,
  },
  spbRight: {
    justifyContent: 'center',
    alignItems: 'flex-end',
    // backgroundColor: "red"
    marginLeft: 15,
    width: 30,
  },
  spbRightText: {
    fontFamily: GLOBAL_FONT_FAMILY.Medium,
    fontSize: 17,
    lineHeight: 24,
    letterSpacing: -0.26,
  },
});

const SplitProgressBar = (props) => {
  const {stepCount, totalSteps, barcolor} = props;

  const splitView = () => {
    let tempAry = [];
    for (let i = 0; i < totalSteps; i++) {
      tempAry.push(
          <View
              key={i}
              style={stepCount > i ?
                  [styles.filledSplitView, {backgroundColor: barcolor}] :
                  [
                    styles.splitView,
                    {
                      borderColor: barcolor,
                      borderWidth: 1,
                      backgroundColor: 'transparent',
                    }]}
          />,
      );
    }
    return tempAry;
  };

  return (
      <View style={styles.spb}>
        <View style={styles.spbLeft}>
          {splitView()}
        </View>
        <View style={styles.spbRight}>
          <Text style={styles.spbRightText}>{stepCount}/{totalSteps}</Text>
        </View>
      </View>
  );
};

SplitProgressBar.propTypes = {
  stepCount: PropTypes.number.isRequired,
  totalSteps: PropTypes.number.isRequired,
};

export {SplitProgressBar};
