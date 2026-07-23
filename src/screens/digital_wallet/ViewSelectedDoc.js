import * as React from 'react';
import {
  Animated,
  Dimensions,
  Image,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
const {width, height} = Dimensions.get('screen');
// https://www.youtube.com/watch?v=F8x-dyIsrJ8&ab_channel=CatalinMiron

const DATA = [...Array(30).keys()].map((_, i) => {
  const gender = i % 2 === 0 ? 'women' : 'men';
  return {
    key: `doc-${i}`,
    image: `https://randomuser.me/api/portraits/${gender}/${i % 60}.jpg`,
    name: `Document ${i + 1}`,
    jobTitle: 'Policy Holder',
    email: `user${i + 1}@example.com`,
  };
});

const SPACING = 20;
const AVATAR_SIZE = 70;
const ITEM_SIZE = AVATAR_SIZE + SPACING * 3;

const ViewSelectedDoc = () => {
  const scrollY = React.useRef(new Animated.Value(0)).current;

  return <View style={styles.containerView}>
    <StatusBar hidden/>
    <Image
        source={{uri: 'data:image/gif;base64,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'}}
        style={StyleSheet.absoluteFillObject}
        blurRadius={80}
    />
    <Animated.FlatList
        data={DATA}
        onScroll={Animated.event(
            [{nativeEvent: {contentOffset: {y: scrollY}}}],
            {useNativeDriver: true},
        )}
        keyExtractor={item => item.key}
        contentContainerStyle={{
          padding: SPACING,
          paddingTop: StatusBar.currentHeight || 42,
        }}
        renderItem={({item, index}) => {
          const inputRange = [
            -1,
            0,
            ITEM_SIZE * index,
            ITEM_SIZE * (index + 2),
          ];
          const opacityInputRange = [
            -1,
            0,
            ITEM_SIZE * index,
            ITEM_SIZE * (index + .8),
          ];

          const scale = scrollY.interpolate({
            inputRange,
            outputRange: [1, 1, 1, 0],
          });

          const opacity = scrollY.interpolate({
            inputRange: opacityInputRange,
            outputRange: [1, 1, 1, 0],
          });
          return <Animated.View
              style={[styles.itemView, {opacity, transform: [{scale}]}]}>
            <Image
                source={{uri: item.image}}
                style={styles.itemImage}
            />
            <View>
              <Text style={{fontSize: 22, fontWeight: '700'}}>{item.name}</Text>
              <Text style={{fontSize: 18, opacity: .7}}>{item.jobTitle}</Text>
              <Text style={{
                fontSize: 14,
                opacity: .8,
                color: '#0099cc',
              }}>{item.email}</Text>
            </View>
          </Animated.View>;
        }}
    />
  </View>;
};

const styles = StyleSheet.create({
  containerView: {
    flex: 1,
    backgroundColor: '#fff',
  },
  itemView: {
    flexDirection: 'row',
    padding: SPACING,
    marginBottom: SPACING,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderRadius: 12,

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  itemImage: {
    height: AVATAR_SIZE,
    width: AVATAR_SIZE,
    borderRadius: AVATAR_SIZE,
    marginRight: SPACING / 2,
  },

});

export {ViewSelectedDoc};
