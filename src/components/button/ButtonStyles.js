import {StyleSheet} from 'react-native';
import {GLOBAL_FONT_FAMILY} from '../../helpers/utils';

const styles = StyleSheet.create({
  defaultButtonStyle: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    paddingHorizontal: 20,
    borderRadius: 25,
  },
  defaultOutlineButtonStyle: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgb(87, 57, 106)',
    paddingHorizontal: 20,
    borderRadius: 25,
  },
  disabledButtonStyle: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgb(227,227,227)',//'#c8c8c8',
    borderRadius: 25,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  smallDefaultButtonStyle: {
    // minWidth: 222,
    height: 30,
  },
  mediumDefaultButtonStyle: {
    // minWidth: 222,
    height: 50,
  },
  defaultButtonTextStyle: {
    fontFamily: GLOBAL_FONT_FAMILY.Medium,
    color: '#ffffff',
  },
  defaultOutlineButtonTextStyle: {
    fontFamily: GLOBAL_FONT_FAMILY.Medium,
    // color: Platform.OS === 'ios' ? '#019ae8' : '#8660a5',
    color: 'rgb(9, 51, 82)',
  },
  disabledButtonTextStyle: {
    fontFamily: GLOBAL_FONT_FAMILY.Medium,
    color: 'rgb(153, 153, 153)',//'#000000',
  },
  smallDefaultButtonTextStyle: {
    // fontFamily: GLOBAL_FONT_FAMILY.Medium,
    fontSize: 14,
    lineHeight: 18,
    letterSpacing: -0.18,
  },
  mediumDefaultButtonTextStyle: {
    fontSize: 16,
    lineHeight: 24,
    letterSpacing: -0.24,
  },
  fluidButton: {
    width: '100%',
  },
});

export default styles;
