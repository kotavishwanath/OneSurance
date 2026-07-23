import {StyleSheet} from 'react-native';

export const styles = StyleSheet.create({
  customHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff',
    height: 44,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#efeeee',
    marginTop: 44,
  },
  customHeaderHide: {
    position: 'absolute',
    top: -1000,
  },
  chLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  chLeftIcon: {
    width: 21.4,
    height: 16.7,
  },
  chCenter: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: '8%',
  },
  chRight: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 10,
  },
  chSearchWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f4f4f4',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 15,
  },
  chSearchInput: {
    fontSize: 14,
    padding: 0,
    margin: 0,
  },
  chSearchIcons: {
    fontSize: 22,
    color: '#525a63',
  },
  chIcons: {
    color: '#525a63',
  },
});
