import {StyleSheet} from 'react-native';
import {GLOBAL_FONT_FAMILY} from '../../helpers/utils';

export default styles = StyleSheet.create({
  // cg - Checkbox Group
  cg: {
    flexDirection: 'column',
  },
  cgTitle: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 15,
    lineHeight: 24,
    color: '#000000',
  },
  cgWrapper: {
    backgroundColor: '#ffffff',
    width: '100%',
    marginTop: 6,
    borderRadius: 6,
  },
  cgButton: {
    flexDirection: 'row',
    minHeight: 42,
    alignItems: 'center',
    padding: 15,
  },
  cgBottomBorder: {
    borderBottomWidth: 0.5,
    borderBottomColor: '#cccccc',
  },
  cgButtonText: {
    flex: 1,
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 15,
    lineHeight: 24,
    color: '#333333',
    marginRight: 5,
  },
});
