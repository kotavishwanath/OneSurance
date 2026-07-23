import {StyleSheet} from 'react-native';
import {getPlatformBasedColor, GLOBAL_FONT_FAMILY} from '../../helpers/utils';

export default styles = StyleSheet.create({
  // ATS - Agree Terms Screen
  atsView: {
    flex: 1,
  },
  atsViewContent: {
    // paddingVertical: 32,
    padding: 16,
  },
  atsViewTop: {
    flexGrow: 1,
    padding: 18,
  },
  atsViewTopHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  atsViewBottomHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 40,
  },
  atsViewTopHeaderImage: {
    width: 20,
    height: 28,
  },
  atsViewBottomHeaderImage: {
    width: 20,
    height: 23,
  },
  atsViewTopHeaderText: {
    fontFamily: GLOBAL_FONT_FAMILY.Medium,
    fontSize: 18,
    lineHeight: 24,
    letterSpacing: 0,
    color: '#222222',
    marginLeft: 8,
  },
  atsViewTopContentText: {
    fontSize: 15,
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    lineHeight: 20,
    letterSpacing: 0,
    color: '#333333',
    marginTop: 16,
  },
  atsViewTopLinkText: {
    fontSize: 15,
    fontFamily: GLOBAL_FONT_FAMILY.Medium,
    lineHeight: 20,
    letterSpacing: 0,
    color: getPlatformBasedColor(),
  },
  atsViewBottom: {
    height: 100,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    marginBottom: 63,
    marginLeft: 18,
  },
  atsBulletsView: {
    marginTop: 22,
    marginLeft: 20,
  },
  atsBullet: {
    backgroundColor: 'rgb(51,51,51)',
    width: 6,
    height: 6,
    borderRadius: 3,
    marginTop: 8,
  },
  atsBulletViewContentText: {
    fontSize: 15,
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    lineHeight: 20,
    letterSpacing: 0,
    color: '#333333',
    marginLeft: 17,
  },
  atsViewContentButton: {
    width: '100%',
    height: 48,
    borderRadius: 8,
    backgroundColor: 'rgb(1,154,232)',
    marginTop: 50,
  },
  atsViewContentButtonText: {
    fontSize: 17,
    fontFamily: GLOBAL_FONT_FAMILY.Medium,
    lineHeight: 22,
    fontWeight: '500',
    letterSpacing: -0.24,
    color: '#ffffff',
  },
  atsViewContentButtonIcon: {
    width: 20.6,
    height: 15.8,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'white',
    marginVertical: 30,
    borderRadius: 6,
  },
  headerView: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: getPlatformBasedColor(),
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
    padding: 16,
  },
  modalTitleText: {
    flex: 1,
    fontFamily: GLOBAL_FONT_FAMILY.Medium,
    fontSize: 18,
    lineHeight: 24,
    color: 'white',
  },
  termsContentView: {
    marginVertical: 15,
    marginHorizontal: 19,
  },
  contentText: {
    lineHeight: 19,
    fontFamily: GLOBAL_FONT_FAMILY.Medium,
    fontSize: 15,
    color: 'rgb(51, 51, 51)',
  },
  contentText1: {
    lineHeight: 19,
    fontFamily: GLOBAL_FONT_FAMILY.Medium,
    fontSize: 15,
    color: 'rgb(51, 51, 51)',
    marginTop: 10,
  },
  bottomGradient: {
    width: '100%',
    height: 100,
    position: 'absolute',
    bottom: 0,
  },
});
