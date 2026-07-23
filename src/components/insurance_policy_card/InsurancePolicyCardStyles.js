import {StyleSheet} from 'react-native';
import {GLOBAL_FONT_FAMILY} from '../../helpers/utils';

export const styles = StyleSheet.create({
  // ipc - Insurance Policy Card
  ipcWrapper: {
    width: '100%',
    marginBottom: 10,
    borderWidth: 0,

  },
  ipcAlert: {
    width: '100%',
    alignSelf: 'center',
    alignItems: 'center',
    backgroundColor: 'rgb(226, 51, 51)',
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
    padding: 5,
    marginBottom: -1,
  },
  ipcAlertText: {
    color: '#ffffff',
    textAlign: 'center',
  },
  ipc: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    paddingTop: 10,
    paddingBottom: 20,
  },
  ipcLeft: {
    alignItems: 'center',
    paddingHorizontal: 5,
    marginLeft: 30,
    marginRight: 20,
  },
  ipcCenter: {
    flexDirection: 'column',
    // flex: 1,
    width: '55%',
    padding: 5,
    // backgroundColor:'green'
  },
  ipcRight: {
    // alignItems: 'flex-start',
    justifyContent: 'flex-start',
    // backgroundColor: 'red'
    marginRight: 30,
  },
  rightIcon: {
    height: 18,
    width: 18,
  },
  ipcSubCategoryText: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 10,
    lineHeight: 10,
    letterSpacing: -0.15,
    color: 'rgb(51, 51, 51)',
    marginBottom: 8,
  },
  ipcSubCategoryIcon: {height: 52, width: 52},
  ipcText: {
    fontFamily: GLOBAL_FONT_FAMILY.SemiBold,
    fontSize: 16,
    lineHeight: 16,
    letterSpacing: -0.24,
    color: 'rgb(51, 51, 51)',
    marginBottom: 6,
  },
  ipcSubText: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 14,
    lineHeight: 16,
    letterSpacing: -0.21,
    color: 'rgb(102, 102, 102)',
    marginBottom: 7,
  },
  ipcInsuranceNameText: {
    fontFamily: GLOBAL_FONT_FAMILY.Medium,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: -0.18,
    color: 'rgb(51, 51, 51)',
    marginBottom: 10,
  },
  ipcExpiryChip: {
    flexDirection: 'row',
    alignSelf: 'flex-start',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.54)',
    paddingVertical: 5,
    paddingHorizontal: 8,
    borderRadius: 3,
  },
  ipcExpiryRedChip: {
    flexDirection: 'row',
    alignSelf: 'flex-start',
    alignItems: 'center',
    backgroundColor: 'rgb(220, 83, 83)',
    paddingVertical: 5,
    paddingHorizontal: 8,
    borderRadius: 3,
  },
  calenderIcon: {
    height: 12,
    width: 14,
    marginRight: 5,
  },
  ipcExpiryChipText: {
    fontFamily: GLOBAL_FONT_FAMILY.SemiBold,
    fontSize: 10,
    // lineHeight: 20,
    letterSpacing: -0.15,
    color: 'rgb(51, 51, 51)',
  },
  ipcExpiryChipRedText: {
    fontFamily: GLOBAL_FONT_FAMILY.SemiBold,
    fontSize: 10,
    // lineHeight: 20,
    letterSpacing: -0.15,
    color: 'rgb(255, 255, 255)',
  },
  ipcProviderLogo: {
    width: 61.2,
    height: 20,
  },
  ipcExpiryText: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 12,
    lineHeight: 20,
    letterSpacing: -0.18,
    color: 'rgb(102, 102, 102)',
  },
  ipcExpiryTextRed: {
    color: 'rgb(255, 0, 0)',
  },
});
