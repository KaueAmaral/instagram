import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Post({ username, avatar, image, likes, caption }) {

  return (
    <SafeAreaView style={styles.container}>


      <View style={styles.header}>
        <Image source={{ uri: avatar }} style={styles.avatar}/>
        <Text style={styles.username}>{username}</Text>
      </View>

      <Image source={{ uri: image }} style={styles.postImage}/>

      <View style={styles.actions}>
        <TouchableOpacity>
          <Text style={styles.actionIcon}>❤️</Text>
        </TouchableOpacity>

        <TouchableOpacity>
          <Text style={styles.actionIcon}>💬</Text>
        </TouchableOpacity>

        <TouchableOpacity>
          <Text style={styles.actionIcon}>📤</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.likes}>Curtido por {likes} pessoas</Text>

      <Text style={styles.caption}>
        <Text style={styles.username}>{username} </Text>
        {caption}
      </Text>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    marginBottom: 20,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
  },

  avatar: {
    width: 35,
    height: 35,
    borderRadius: 50,
    marginRight: 10,
  },

  username: {
    fontWeight: "bold",
  },

  postImage: {
    width: "100%",
    height: 400,
  },

  actions: {
    flexDirection: "row",
    padding: 10,
  },

  actionIcon: {
    fontSize: 22,
    marginRight: 15,
  },

  likes: {
    fontWeight: "bold",
    paddingHorizontal: 10,
  },

  caption: {
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
});
