import {StyleSheet} from 'react-native';

export const styles = StyleSheet.create({
  titleText: {
    fontSize: 20,
    fontWeight: 'bold',
    lineHeight: 25,
    letterSpacing: 0.38,
    color: '#000000',
  },
  // Progressbar with count view  - pbwc
  pbwcView: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  pbwcViewLeft: {
    flex: 1,
    marginTop: 2,
  },
  pbwcViewRight: {
    flexDirection: 'row',
    marginLeft: 10,
    width: 30,
  },
  stepCountText: {
    fontSize: 17,
    fontWeight: '500',
    color: 'gray',
  },
  totalStepCountText: {
    fontSize: 17,
    fontWeight: 'bold',
    color: 'rgba(0, 160, 107,1)',
  },
});
