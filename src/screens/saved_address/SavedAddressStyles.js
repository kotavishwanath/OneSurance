import {StyleSheet} from 'react-native';
import {GLOBAL_FONT_FAMILY} from '../../helpers/utils';

export const styles = StyleSheet.create({
  container: {
    padding: 18,
  },
  addressTile: {
    marginBottom: 8,
    borderRadius: 8,
    backgroundColor: '#ffffff',
  },
  defaultView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 13,
    alignItems: 'center',
    // backgroundColor:'red'
  },
  defaultText: {
    fontFamily: GLOBAL_FONT_FAMILY.SemiBold,
    fontSize: 10,
    letterSpacing: -0.02,
    marginLeft: 18,
    color: 'rgb(153, 153, 153)',
  },
  optionRightIcon: {
    marginRight: 18,
  },
  addressView: {
    marginTop: 14,
    marginBottom: 20,
    marginHorizontal: 18,
    // backgroundColor:'red'
  },
  nameView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  nameText: {
    fontFamily: GLOBAL_FONT_FAMILY.SemiBold,
    fontSize: 16,
    color: 'rgb(51, 51, 51)',
    lineHeight: 22,
    letterSpacing: -0.02,
  },
  addressLinesView: {
    flexDirection: 'row',
  },
  addressText: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 14,
    lineHeight: 18,
    letterSpacing: -0.02,
    color: 'rgb(102, 102, 102)',
    marginTop: 10,
  },
  editIcon: {
    marginTop: 18,
    color: 'rgb(1, 154, 232)',
  },
  sdActionsModal: {
    flex: 1,
    justifyContent: 'flex-end',
    margin: 0,
  },
  sdActionsModalInner: {
    width: '95%',
    alignSelf: 'center',
    backgroundColor: 'white',
    borderTopRightRadius: 10,
    borderTopLeftRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 20,
  },
  sdActionsModalDragLine: {
    width: 70,
    height: 4,
    alignSelf: 'center',
    borderRadius: 4,
    backgroundColor: 'rgb(210, 210, 210)',
    marginBottom: 15,
  },
  sdActionsModalItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 15,
  },
  sdActionsModalItemIcon: {
    fontSize: 20,
    color: 'rgb(51, 51, 51)',
  },
  sdActionsModalItemText: {
    flex: 1,
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 15,
    lineHeight: 19,
    letterSpacing: -0.23,
    color: 'rgb(51, 51, 51)',
    marginLeft: 18,
  },
});
