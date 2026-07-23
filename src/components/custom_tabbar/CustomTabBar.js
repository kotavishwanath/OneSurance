import React from 'react';
import {Pressable, Text, View} from 'react-native';
import {GLOBAL_FONT_FAMILY} from '../../helpers/utils';
import BottomTabNavigatorIcon
  from '../bottom_tab_navigator_icon/BottomTabNavigatorIcon';
import Ionicons from 'react-native-vector-icons/Ionicons';
import LinearGradient from 'react-native-linear-gradient';

function CustomTabBar(props) {
  const {state, descriptors, navigation} = props;
  return (
      <View
          style={{
            flexDirection: 'row',
            height: 60,
            backgroundColor: '#ffffff',
          }}
      >
        {
          state.routes.map((route, index) => {
            const {options} = descriptors[route.key];
            const label = options.tabBarLabel !== undefined ?
                options.tabBarLabel :
                options.title !== undefined ? options.title : route.name;
            const isFocused = state.index === index;

            const onPress = () => {
              const event = navigation.emit({
                type: 'tabPress',
                target: route.key,
              });

              if (!isFocused && !event.defaultPrevented) {
                navigation.navigate(route.name);
              }
            };

            const onLongPress = () => {
              navigation.emit({
                type: 'tabLongPress',
                target: route.key,
              });
            };

            if (route.name === 'Categories') {
              return (
                  <Pressable
                      key={route.key}
                      accessibilityRole="button"
                      accessibilityState={isFocused ? {selected: true} : {}}
                      accessibilityLabel={options.tabBarAccessibilityLabel}
                      testID={options.tabBarTestID}
                      onPress={onPress}
                      onLongPress={onLongPress}
                      style={{
                        flex: 1,
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        borderTopColor: 'white',
                        borderTopWidth: 3,
                      }}
                  >
                    <View
                        style={{
                          width: 30,
                          height: 30,
                          alignItems: 'center',
                          justifyContent: 'center',
                          // overflow: 'hidden',
                          position: 'relative',
                        }}
                    >
                      <LinearGradient
                          start={{x: 0, y: 0}}
                          end={{x: 0, y: 1}}
                          colors={['rgb(104, 58, 111)', 'rgb(9, 51, 82)']}
                          style={{
                            width: 42,
                            height: 42,
                            borderRadius: 21,
                            alignItems: 'center',
                            justifyContent: 'center',
                            backgroundColor: 'rgb(9, 51, 82)',
                            position: 'absolute',
                            top: -30,
                            padding: 0,
                            margin: 0,
                          }}
                      >
                        <Ionicons
                            name="ios-add-circle-outline"
                            size={30}
                            color={'#ffffff'}
                        />
                      </LinearGradient>
                    </View>
                    <Text
                        style={{
                          fontFamily: GLOBAL_FONT_FAMILY.Regular,
                          fontSize: 12,
                          letterSpacing: -0.24,
                          color: isFocused ?
                              'rgb( 1, 154, 232)' :
                              'rgb( 102, 102, 102)',
                          textAlign: 'center',
                        }}
                    >
                      {label}
                    </Text>
                  </Pressable>
              );
            }

            return (
                <Pressable
                    key={route.key}
                    accessibilityRole="button"
                    accessibilityState={isFocused ? {selected: true} : {}}
                    accessibilityLabel={options.tabBarAccessibilityLabel}
                    testID={options.tabBarTestID}
                    onPress={onPress}
                    onLongPress={onLongPress}
                    style={{
                      flex: 1,
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      borderTopColor: isFocused ? 'rgb(1, 154, 232)' : 'white',
                      borderTopWidth: 3,
                      // marginHorizontal: 7
                    }}
                >
                  <View
                      style={{
                        width: 30,
                        height: 30,
                        alignItems: 'center',
                        justifyContent: 'center',
                        overflow: 'hidden',
                      }}
                  >
                    <BottomTabNavigatorIcon
                        name={route.name}
                        focused={isFocused}
                        color={isFocused ?
                            'rgb( 1, 154, 232)' :
                            'rgb( 102, 102, 102)'}
                        size={23}
                    />
                  </View>
                  <Text
                      style={{
                        fontFamily: GLOBAL_FONT_FAMILY.Regular,
                        fontSize: 12,
                        letterSpacing: -0.24,
                        color: isFocused ?
                            'rgb( 1, 154, 232)' :
                            'rgb( 102, 102, 102)',
                        textAlign: 'center',
                      }}
                  >
                    {label}
                  </Text>
                </Pressable>
            );
          })
        }
      </View>
  );
}

export default CustomTabBar;
