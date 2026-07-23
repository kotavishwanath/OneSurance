import {StyleSheet} from 'react-native';
import {getPlatformBasedColor, GLOBAL_FONT_FAMILY} from '../../helpers/utils';

export const styles = StyleSheet.create({
  gpWrapper: {
    width: '100%',
  },
  gpInputWrapper: {
    position: 'relative',
  },
  gpSelectedWrapper: {
    backgroundColor: '#ffffff',
    borderRadius: 6,
    overflow: 'hidden',
  },
  gpInputIcon: {
    position: 'absolute',
    top: 16,
    right: 15,
    zIndex: 5,
  },
  gpAnchorText: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 15,
    lineHeight: 24,
    color: 'rgb(9, 51, 82)',
    marginTop: 15,
    marginLeft: 3,
  },
  gpModal: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 8,
    overflow: 'hidden',
    position: 'relative',
  },
  gpModalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: getPlatformBasedColor(),
    padding: 16,
  },
  gpModalHeaderText: {
    flex: 1,
    fontFamily: GLOBAL_FONT_FAMILY.Medium,
    fontSize: 18,
    lineHeight: 24,
    color: '#ffffff',
  },
  gpModalSubHeaderText: {
    fontFamily: GLOBAL_FONT_FAMILY.Medium,
    fontSize: 15,
    lineHeight: 24,
    backgroundColor: '#dadada',
    color: '#333333',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  gpModalItem: {
    flexDirection: 'row',
    padding: 18,
  },
  gpModalItemBorderBottom: {
    borderBottomWidth: 0.5,
    borderBottomColor: '#cccccc',
  },
  gpModalItemLeft: {
    width: 60,
  },
  gpModalItemRight: {
    flex: 1,
  },
  gpModalItemRightHeading: {
    fontFamily: GLOBAL_FONT_FAMILY.Medium,
    fontSize: 15,
    lineHeight: 24,
    color: '#333333',
  },
  gpModalItemRightText: {
    fontFamily: GLOBAL_FONT_FAMILY.Medium,
    fontSize: 14,
    lineHeight: 18,
    color: '#666666',
  },
  gpModalItemRightAnchorText: {
    fontFamily: GLOBAL_FONT_FAMILY.Medium,
    fontSize: 14,
    lineHeight: 18,
    color: '#333333',
    marginTop: 10,
  },
  findAddressButton: {
    width: '95%',
    height: 46,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 23,
    marginTop: 20,
  },
  findText: {
    fontFamily: GLOBAL_FONT_FAMILY.SemiBold,
    fontSize: 16,
    color: '#ffffff',
  },
  propertyText: {
    fontFamily: GLOBAL_FONT_FAMILY.Regular,
    fontSize: 15,
    lineHeight: 24,
  },
});
