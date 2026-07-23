import {StyleSheet} from 'react-native';
import {GLOBAL_FONT_FAMILY} from '../../../helpers/utils';

export default styles = StyleSheet.create({
  // aiso - Add Insurance Step One
  aiso: {
    marginTop: 25,
  },
  aisoHeading: {
    fontFamily: GLOBAL_FONT_FAMILY.HEADING.Medium,
    fontSize: 18,
    lineHeight: 22,
    color: '#222222',
  },
  aisoSubHeading: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 16,
    lineHeight: 20,
    color: 'rgb(34, 34, 34)',
    marginTop: 8,
    marginBottom: 15,
  },
  aisoTextInputWrapper: {
    flexDirection: 'row',
    width: '100%',
    height: 60,
    borderRadius: 8,
    // marginTop: 17,
    marginBottom: 30,
    overflow: 'hidden',
  },
  aisoTextInputWrapperLeft: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    width: 60,
    height: '100%',
    backgroundColor: '#3046be',
  },
  aisoTextInputWrapperLeftText: {
    fontFamily: GLOBAL_FONT_FAMILY.Bold,
    fontSize: 16,
    color: '#ffffff',
  },
  errorText: {
    fontFamily: GLOBAL_FONT_FAMILY.SemiBold,
    color: '#DB4747',
    fontSize: 14,
    marginLeft: 5,
  },
  aisoTextInputWrapperRight: {
    flex: 1,
    backgroundColor: '#fad26c',
  },
  aisoTextInputWrapperRightInput: {
    flex: 1,
    fontFamily: GLOBAL_FONT_FAMILY.NumberPlate,
    fontSize: 24,
    color: '#000000',
    paddingHorizontal: 15,
  },
  aisoTextInputWrapperRightButton: {
    width: '100%',
    alignSelf: 'center',
  },
});
