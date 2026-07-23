import React, {Component} from 'react';
import {ActivityIndicator, Image, StyleSheet, View} from 'react-native';

export default class ProgressiveImage extends Component {
  state = {
    loading: true,
  };

  render() {
    return (
        <View style={styles.container}>
          <Image
              onLoadEnd={this._onLoadEnd}
              {...this.props}
          />
          <ActivityIndicator
              style={styles.activityIndicator}
              animating={this.state.loading}
              color="#000000"
              size={24}
          />
        </View>
    );
  }

  _onLoadEnd = () => {
    this.setState({
      loading: false,
    });
  };
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  activityIndicator: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
  },
});
